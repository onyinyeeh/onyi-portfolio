export type Pillar = {
  number: string;
  color: string;
  title: string;
  body: string;
  icon: "search" | "chat" | "bolt";
};

export const pillars: Pillar[] = [
  {
    number: "01",
    color: "#104210",
    title: "I Start with the Customer",
    body: "Before I recommend positioning, write messaging, or plan a launch, I spend time understanding customers — their goals, frustrations, buying process, and the language they use to describe their needs. These insights help me make better marketing decisions.",
    icon: "search",
  },
  {
    number: "02",
    color: "#D34300",
    title: "I Turn Insight into Action",
    body: "Research doesn't create value on its own. I turn customer insights into positioning, messaging, launch narratives, sales enablement, and product recommendations that I and other teams can confidently act on.",
    icon: "chat",
  },
  {
    number: "03",
    color: "#7A871E",
    title: "I Get Into the Weeds and Execute",
    body: "Strategy is just the starting point. I work across product, sales, and marketing to turn positioning into launches, enablement, and customer education that support business goals.",
    icon: "bolt",
  },
];

export type WorkItem = {
  category: "PRODUCT LAUNCH" | "CUSTOMER RESEARCH" | "GO-TO-MARKET" | "AI-POWERED RESEARCH" | "FOUNDING MARKETER";
  title: string;
  company: string;
  blurb: string;
  metric?: string;
  metricLabel?: string;
  story: string;
  span: string;
};

const workTones: Record<WorkItem["category"], string> = {
  "PRODUCT LAUNCH": "#D34300",
  "CUSTOMER RESEARCH": "#7A871E",
  "GO-TO-MARKET": "#104210",
  "AI-POWERED RESEARCH": "#104210",
  "FOUNDING MARKETER": "#D34300",
};

export function workTone(category: WorkItem["category"]) {
  return workTones[category];
}

export const workItems: WorkItem[] = [
  {
    category: "PRODUCT LAUNCH",
    title: "One customer quote drove 54% pipeline growth.",
    company: "Evolve Credit",
    blurb:
      "Instead of leading a launch around product features, I built the narrative around a single phrase from a customer interview.",
    metric: "+54%",
    metricLabel: "pipeline in one quarter",
    span: "md:col-span-3",
    story:
      'We were preparing for a tier-one product launch spanning three different customer segments. Rather than leading with everything we\'d built, I wanted to start with the customer\'s perspective. I kept asking myself, "What\'s the common denominator across these features?" I went back to a customer conversation I\'d had months earlier, where one customer said he wanted to "ease the burden of day-to-day loan management." That became the launch narrative. Instead of leading with features, we focused on the outcome customers actually wanted. The launch increased our marketing-influenced pipeline by 54% in one quarter.',
  },
  {
    category: "CUSTOMER RESEARCH",
    title: "500 Waitlist Signups from a Pattern I Found on Reddit & Facebook Communities",
    company: "Yolo Health",
    blurb:
      "Before we launched, I immersed myself in GLP-1 communities on Reddit and Facebook to understand what people were struggling with. One recurring question shaped both our product positioning and launch strategy.",
    metric: "500",
    metricLabel: "waitlist signups in two weeks",
    span: "md:col-span-3",
    story:
      'As I read through hundreds of conversations, I noticed the same theme appearing again and again. People weren\'t just asking, "What should I eat?" They were asking what to eat if they were tired of oats, what to eat on busy days, what to eat to stay full, and dozens of variations of the same underlying question: "How do I actually eat while taking GLP-1 medication?"\n\nThat insight changed our approach. I created a meal-planning lead magnet that answered those questions and helped people solve an immediate problem before our product even launched. In just two weeks, our waitlist grew by 500 signups. More importantly, I recommended making AI-generated meal plans part of the product experience, giving us a meaningful differentiator while competitors offered similar guidance only through paid nutritionist consultations.',
  },
  {
    category: "GO-TO-MARKET",
    title: "From Zero to 50 Qualified Inbound Leads per Month",
    company: "Evolve Credit",
    blurb:
      "I built a content-led go-to-market strategy that turned educational content into a consistent source of qualified inbound leads.",
    metric: "50",
    metricLabel: "qualified inbound leads per month, from zero",
    span: "md:col-span-2",
    story:
      "When I joined Evolve Credit, demand was virtually non-existent. Rather than creating content for content's sake, I planned and executed a content-led go-to-market strategy where every piece of content had a clear purpose and was mapped to the pain points of a specific customer segment.\n\nLinkedIn content created awareness and drove registrations for our webinar series. Those webinars became our strongest source of qualified top-of-the-funnel leads, attracting prospects from our target market and even countries we hadn't expanded into yet. After each webinar, attendees joined our newsletter for ongoing education and were invited into our WhatsApp community, where we continued sharing industry insights, answering questions, and learning directly from customers.\n\nAs the community grew, it became more than a nurture channel. It became a continuous source of customer insight that informed future content, webinars, and even product decisions. Within three months, this approach grew inbound from zero to 50 qualified leads per month.",
  },
  {
    category: "AI-POWERED RESEARCH",
    title: "Scaling Customer Research with AI",
    company: "Quely",
    blurb:
      "I built AI workflows that continuously analyze Reddit conversations, helping me uncover customer pain points and turn them into newsletters, demos, sales insights, and product ideas.",
    span: "md:col-span-2",
    story:
      "When I joined Quely, I wanted customer research to become a continuous process rather than something we only did before a launch. I built an AI workflow that monitored engineering communities on Reddit, surfaced the most relevant customer conversations, and turned those insights into newsletters, LinkedIn posts, and comics, which I routed to interactive demos.\n\nI also built a market intelligence workflow that started with customer pain rather than competitors. It identified recurring problems in Reddit conversations, uncovered the tools customers were evaluating, researched those products, and generated analyst briefs highlighting competitive positioning, product gaps, and opportunities. One of those briefs even sparked an internal discussion around a feature that later entered product discovery.",
  },
  {
    category: "FOUNDING MARKETER",
    title: "More Than Marketing",
    company: "eBanqo",
    blurb:
      "I joined eBanqo as the first marketing hire, but my role quickly expanded beyond marketing. I partnered with sales, led enterprise implementations, built enablement, and stayed close to customers after launch, helping them get value from the product and collecting feedback that influenced the product roadmap.",
    span: "md:col-span-2",
    story:
      "eBanqo was my first role after university, and I joined as the company's first marketing hire. There was no existing marketing function, no manager, and no playbook. That meant learning quickly and stepping into whatever the business needed.\n\nI built the company's marketing function from the ground up, but my role extended far beyond marketing. I created sales enablement materials, joined enterprise sales conversations, developed custom pricing proposals, wrote implementation requirements, and coordinated with internal teams and enterprise customers to deliver successful implementations. Once projects went live, I stayed close to customers through regular business reviews, helping them get value from the product while surfacing feedback that informed future improvements.\n\nLooking back, this role shaped how I work today. It taught me to be resourceful, comfortable with ambiguity, and willing to take ownership far beyond my job description.",
  },
];

export type GalleryTone = "yellow" | "forest" | "olive" | "rust" | "ink" | "cream";

export const galleryTones: Record<GalleryTone, { cardBg: string; title: string; body: string; eyebrow: string; link: string }> = {
  yellow: { cardBg: "#FEAB32", title: "#000000", body: "rgba(0,0,0,0.72)", eyebrow: "rgba(0,0,0,0.6)", link: "#000000" },
  forest: { cardBg: "#104210", title: "#FFFEF8", body: "rgba(255,254,248,0.82)", eyebrow: "rgba(255,254,248,0.6)", link: "#FEAB32" },
  olive: { cardBg: "#7A871E", title: "#FFFEF8", body: "rgba(255,254,248,0.85)", eyebrow: "rgba(255,254,248,0.62)", link: "#FFFEF8" },
  rust: { cardBg: "#D34300", title: "#FFFEF8", body: "rgba(255,254,248,0.85)", eyebrow: "rgba(255,254,248,0.62)", link: "#FFFEF8" },
  ink: { cardBg: "#26241C", title: "#FFFEF8", body: "rgba(255,254,248,0.8)", eyebrow: "rgba(255,254,248,0.58)", link: "#FEAB32" },
  cream: { cardBg: "#FFF8E8", title: "#000000", body: "#6B6B6B", eyebrow: "#D34300", link: "#D34300" },
};

export type GalleryStep = { n: string; dot: string; label: string };

export type GalleryItem = {
  eyebrow: string;
  title: string;
  body: string;
  tone: GalleryTone;
  chromeLabel: string;
  mediaBg: string;
  href?: string;
} & (
  | { kind: "image"; image: string; fit: "contain" | "cover"; placeholder: string }
  | { kind: "diagram"; steps: GalleryStep[] }
  | { kind: "fan"; fanSource: string; fanOutputs: string[] }
);

export const galleryItems: GalleryItem[] = [
  {
    kind: "image",
    eyebrow: "AI AGENT LIBRARY",
    title: "A Library of AI Teammates",
    body: "Over time, I've built a growing library of AI agents for customer research, competitive intelligence, content creation, sales enablement, and personal productivity. Every agent solves a real problem I kept encountering.",
    tone: "yellow",
    chromeLabel: "AGENT LIBRARY",
    mediaBg: "#26241C",
    image: "/assets/ai-agent-library.png",
    fit: "contain",
    placeholder: "Notion workspace — AI agent cards",
    href: "https://onyinyeswipefile.notion.site/Onyi-Nwankwo-s-AI-Agent-Library-2607f1e0255b80b4af44ee33baca3c7e?source=copy_link",
  },
  {
    kind: "diagram",
    eyebrow: "PRODUCT MARKETING",
    title: "Market Intelligence",
    body: "I built an AI system that monitors Reddit, identifies customer pain points, researches competitors customers mention, and produces market intelligence briefs for product and marketing teams.",
    tone: "forest",
    chromeLabel: "CODEX WORKFLOW",
    mediaBg: "#104210",
    href: "https://github.com/onyinyeeh",
    steps: [
      { n: "1", dot: "#D34300", label: "Monitor target subreddits" },
      { n: "2", dot: "#104210", label: "Cluster recurring customer pain points" },
      { n: "3", dot: "#7A871E", label: "Research the tools customers mention" },
      { n: "4", dot: "#FEAB32", label: "Generate market intelligence brief" },
    ],
  },
  {
    kind: "image",
    eyebrow: "ANALYTICS",
    title: "LinkedIn Performance Dashboard",
    body: "Instead of guessing which content worked, I built a dashboard that pulls LinkedIn performance data, ranks top-performing posts, and identifies patterns I can reuse.",
    tone: "cream",
    chromeLabel: "DASHBOARD",
    mediaBg: "#26241C",
    image: "/assets/linkedin-dashboard.png",
    fit: "cover",
    placeholder: "Dashboard — charts and ranked posts",
    href: "https://github.com/onyinyeeh",
  },
  {
    kind: "fan",
    eyebrow: "AUTOMATION",
    title: "AI Content Studio",
    body: "One customer insight can become a newsletter, LinkedIn post, comic, demo, video script, and sales asset. I built workflows that transform one piece of research into multiple marketing assets.",
    tone: "olive",
    chromeLabel: "CODEX PIPELINE",
    mediaBg: "#7A871E",
    href: "https://github.com/onyinyeeh",
    fanSource: "One customer insight",
    fanOutputs: ["Newsletter", "LinkedIn post", "Comic", "Interactive demo", "Video script", "Sales asset"],
  },
  {
    kind: "image",
    eyebrow: "EXPERIMENTS",
    title: "Weekend Builds",
    body: "Outside work, I build small apps whenever I notice a problem worth solving — from study tools for my younger brother to games for family gatherings and event tools I can launch in a day.",
    tone: "rust",
    chromeLabel: "SIDE PROJECTS",
    mediaBg: "#D34300",
    image: "/assets/build-study.png",
    fit: "cover",
    placeholder: "Study app screenshot",
  },
  {
    kind: "image",
    eyebrow: "THIS WEBSITE",
    title: "This Portfolio Was Built with AI",
    body: "This portfolio wasn't generated with AI — it was designed collaboratively. I used AI to explore layouts, refine copy, iterate on interactions, and shape the narrative until it reflected how I actually think and work.",
    tone: "ink",
    chromeLabel: "DESIGN PROCESS",
    mediaBg: "#26241C",
    image: "/assets/portfolio-hero.png",
    fit: "cover",
    placeholder: "Wireframes evolving into the final site",
  },
];

export type WritingPost = {
  title: string;
  link: string;
  excerpt: string;
  image?: string;
  date: string;
};

export const fallbackWriting: WritingPost[] = [
  {
    title: "The Positioning Trap",
    link: "https://theearlystagemarketer.substack.com",
    date: "",
    excerpt:
      "Most B2B products are undifferentiated not because the product is weak, but because the positioning was never strategically chosen. Here's how to find your edge.",
  },
  {
    title: "I Joined a Facebook Group to Understand Fraud",
    link: "https://theearlystagemarketer.substack.com",
    date: "",
    excerpt:
      "The best customer research doesn't happen in surveys. It happens in the places where people are already talking — without a researcher watching.",
  },
  {
    title: "From 0 to 50 Leads",
    link: "https://theearlystagemarketer.substack.com",
    date: "",
    excerpt:
      "You don't need a marketing department to build demand. You need a point of view, a channel, and the discipline to show up consistently.",
  },
];

export const writingTones = [
  { bg: "#104210", text: "#FFFEF8" },
  { bg: "#FEAB32", text: "#000000" },
  { bg: "#7A871E", text: "#FFFEF8" },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  initials: string;
  photo: string;
  url: string;
  feature?: boolean;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Overall, I highly recommend Onyinye for any role in product and digital marketing. Her intelligence, dedication, hardworking nature, experience, and eagerness to learn make her a valuable asset to any team…",
    name: "Itohan Iyalla",
    role: "Head of Growth • Direct Manager",
    initials: "II",
    feature: true,
    photo: "/assets/av-itohan.png",
    url: "https://www.linkedin.com/in/itohan-iyalla/",
  },
  {
    quote:
      "What truly sets her apart is her commitment to understanding the customer's voice. We had regular meetings where she actively solicited feedback from the sales team. She doesn't just listen — she incorporated our insights into her marketing initiatives, ensuring they resonated with our target audience.",
    name: "Eunice Ufaruna",
    role: "Senior Tech Sales Leader",
    initials: "EU",
    photo: "/assets/av-eunice.png",
    url: "https://www.linkedin.com/in/eunice-ufaruna/",
  },
  {
    quote:
      "One standout quality of Onyinye is her exceptional ability to work alongside the product team… she champions the customer's perspective in every discussion, ensuring that we create products that our customers love.",
    name: "Idowu Fagbolagun",
    role: "Senior Product Designer",
    initials: "IF",
    photo: "/assets/av-idowu.png",
    url: "https://www.linkedin.com/in/fagbolagunidowu/",
  },
  {
    quote: "Her insights from customer interactions were instrumental in prioritizing our product roadmap.",
    name: "Ralph Owah",
    role: "Product Manager",
    initials: "RO",
    photo: "/assets/av-ralph.png",
    url: "https://www.linkedin.com/in/ralph-owah-cro/",
  },
];

export const testimonialColors = ["#104210", "#D34300", "#7A871E", "#26241C"];

export const essayParagraphs: { kind: "lead" | "body" | "founder" | "quote" | "emphasis"; text?: string }[] = [
  {
    kind: "lead",
    text: "I started my career as the first marketing hire at an early-stage startup. Looking back, I don't think I appreciated just how unusual that experience was. There was no playbook, no marketing team, and very little hand-holding. Most days, I was figuring things out as I went, making mistakes, questioning myself, learning quickly, and trying again.",
  },
  {
    kind: "body",
    text: "It wasn't always comfortable, but it taught me something that has stayed with me ever since: the work is almost always better when you're willing to apply yourself fully.",
  },
  { kind: "founder" },
  {
    kind: "quote",
    text: "“Onyinye, you always fully apply yourself in everything.”",
  },
  {
    kind: "body",
    text: "I've not forgotten those words because they capture the kind of person I'm trying to be daily. Sure, it's easy to look busy, it's easy to do just enough to get by. But it's much harder to genuinely care about the craft, to ask one more question, look a little deeper, and keep refining something until it works. Whether I'm interviewing customers, writing, building an AI workflow, or preparing for a product launch, I want to know I gave it my absolute best.",
  },
  {
    kind: "body",
    text: "I believe that work should matter and that marketing should be accountable for revenue. But I don't think that starts with clever campaigns or persuasive copy. It starts with understanding people.",
  },
  {
    kind: "body",
    text: "The more I've worked, the more convinced I've become that the best marketing happens when you build something people genuinely want and communicate its value in a way that mirrors their words, struggles, and motivations. You can't do this if you don't invest time and resources to understand those you're selling to. That's why I enjoy customer conversations so much. I'm endlessly curious about how people think, how they make decisions, and what closes the sale.",
  },
  {
    kind: "body",
    text: "Years ago, someone asked me where I saw myself in five years. I remember telling them that I didn't know where I'd be or even what I'd be doing. The only thing I knew for certain was that I wanted to do meaningful work; work that solved interesting problems and made a difference.",
  },
  {
    kind: "body",
    text: "Years later, that answer hasn't changed. I still want to do work that feels a little bigger than I think I can handle; work that makes my heart beat with a little trepidation but excites me anyway because I know it will stretch me in ways I can't yet imagine, and I'll come out the other side a different person.",
  },
  {
    kind: "emphasis",
    text: "And I want to do this work with kind and dedicated people. People that are curious, care about the craft, ask questions, challenge assumptions, and are never quite satisfied with what worked in the past. They want to get a little better every day, not for any performative reason, but because they genuinely care about doing great work.",
  },
  {
    kind: "body",
    text: "One contradiction about me. I am an introvert who loves organizing events… I've organized a sold-out lunch for female marketers in my city, hosted a paid meetup for marketers in my city and other virtual events. For a long time, I couldn't explain the contradiction. Eventually, I realised it isn't the events themselves that I enjoy. It's watching people leave with a new idea, a new friend, or something that makes their own journey a little easier than mine was.",
  },
];
