import { getFeaturedWriting } from "@/lib/feed";
import { writingTones } from "@/lib/data";

export async function FeaturedWriting() {
  const posts = await getFeaturedWriting();

  return (
    <div id="writing" className="px-5 py-18 md:px-12 md:py-[110px] bg-[#FFF8E8]">
      <div className="max-w-[1180px] mx-auto">
        <div className="text-center max-w-[640px] mx-auto mb-14">
          <div className="text-xs font-bold tracking-[0.14em] text-[#6B6B6B] mb-3">FEATURED WRITING</div>
          <h2 className="font-display font-extrabold text-[30px] md:text-[clamp(30px,3.6vw,42px)] tracking-tight m-0 mb-3.5">
            The Early Stage Marketer
          </h2>
          <p className="text-[#6B6B6B] text-base leading-relaxed m-0">
            A newsletter for product marketers who want to think sharper, write clearer, and build systems that
            compound. Here&apos;s a taste of what&apos;s inside.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {posts.map((wr, i) => {
            const tone = writingTones[i % writingTones.length];
            return (
              <a
                key={wr.link + i}
                href={wr.link}
                target="_blank"
                rel="noopener"
                className="no-underline text-inherit bg-white rounded-[22px] p-3.5 shadow-[0_6px_18px_rgba(26,26,26,0.05)] flex flex-col transition-all duration-250 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(26,26,26,0.12)]"
              >
                <div
                  className="relative rounded-[14px] overflow-hidden h-[180px] min-h-[180px] flex-none flex items-center justify-center"
                  style={{
                    background: wr.image ? "#FFF8E8" : tone.bg,
                    padding: wr.image ? 0 : "22px",
                  }}
                >
                  {wr.image ? (
                    // eslint-disable-next-line @next/next/no-img-element -- arbitrary CDN host from the RSS feed, not known ahead of time
                    <img src={wr.image} alt={wr.title} className="absolute inset-0 h-full w-full object-cover" />
                  ) : (
                    <span
                      className="font-display text-xl font-extrabold leading-tight text-center text-pretty"
                      style={{ color: tone.text }}
                    >
                      {wr.title}
                    </span>
                  )}
                </div>
                <div className="px-4 pt-4.5 pb-4 flex flex-col flex-1">
                  {wr.date && (
                    <span className="text-[11.5px] font-bold tracking-[0.09em] text-[#6B6B6B]">{wr.date}</span>
                  )}
                  <h3 className="font-display text-xl font-bold mt-2.5 mb-2.5 leading-tight text-pretty">{wr.title}</h3>
                  <p className="text-[#6B6B6B] text-[14.5px] leading-relaxed mb-4.5 mt-0 flex-1 text-pretty">
                    {wr.excerpt}
                  </p>
                  <div className="text-sm font-semibold text-[#D34300] flex items-center gap-1.5">
                    Read on Substack <span>→</span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>

        <div className="text-center mt-10">
          <a
            href="https://theearlystagemarketer.substack.com"
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 px-7 py-[15px] bg-black text-[#FFFEF8] rounded-full font-semibold text-[15px] no-underline"
          >
            View all articles on Substack <span>→</span>
          </a>
        </div>
      </div>
    </div>
  );
}
