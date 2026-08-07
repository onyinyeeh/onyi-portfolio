import { fallbackWriting, type WritingPost } from "@/lib/data";

const FEED_URL = "https://theearlystagemarketer.substack.com/feed";

function decodeEntities(str: string) {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#0*39;|&apos;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCharCode(parseInt(code, 16)));
}

function tagText(item: string, tag: string) {
  const re = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, "i");
  const m = re.exec(item);
  if (!m) return "";
  return m[1].replace(/^<!\[CDATA\[([\s\S]*)\]\]>$/, "$1").trim();
}

function parseFeed(xml: string): WritingPost[] {
  const items = xml.match(/<item[\s\S]*?<\/item>/gi) ?? [];
  return items.slice(0, 3).map((item) => {
    const title = decodeEntities(tagText(item, "title")).replace(/\s+/g, " ");
    const link = tagText(item, "link");
    const html = tagText(item, "content:encoded") || tagText(item, "description");
    const plain = decodeEntities(html.replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();
    const words = plain.split(" ").filter(Boolean);
    const excerpt = words.slice(0, 25).join(" ") + (words.length > 25 ? "…" : "");

    let image = "";
    const enclosureMatch = /<enclosure[^>]+url=["']([^"']+)["'][^>]*type=["']image[^"']*["']/i.exec(item)
      || /<enclosure[^>]+type=["']image[^"']*["'][^>]*url=["']([^"']+)["']/i.exec(item);
    if (enclosureMatch) image = enclosureMatch[1];
    if (!image) {
      const media = /<media:content[^>]+url=["']([^"']+)["']/i.exec(item) || /<media:thumbnail[^>]+url=["']([^"']+)["']/i.exec(item);
      if (media) image = media[1];
    }
    if (!image) {
      const img = /<img[^>]+src=["']([^"']+)["']/i.exec(html);
      if (img) image = img[1];
    }

    const pubDate = tagText(item, "pubDate");
    const d = pubDate ? new Date(pubDate) : null;
    const date = d && !isNaN(d.getTime())
      ? d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })
      : "";

    return { title, link, excerpt, image: image || undefined, date };
  }).filter((p) => p.title && p.link);
}

export async function getFeaturedWriting(): Promise<WritingPost[]> {
  try {
    const res = await fetch(FEED_URL, {
      next: { revalidate: 3600 },
      headers: { "User-Agent": "Mozilla/5.0 (compatible; PortfolioSiteBot/1.0)" },
    });
    if (!res.ok) return fallbackWriting;
    const xml = await res.text();
    const items = parseFeed(xml);
    return items.length ? items : fallbackWriting;
  } catch {
    return fallbackWriting;
  }
}
