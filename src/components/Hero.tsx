import Image from "next/image";

export function Hero() {
  return (
    <div
      id="hero"
      className="relative px-5 pt-16 pb-15 md:px-12 md:pt-[90px] md:pb-20 text-center overflow-hidden"
    >
      <div
        className="pointer-events-none absolute -top-[20%] left-1/2 -translate-x-1/2 z-0 h-[820px] w-[min(1300px,180%)]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(254,171,50,0.75) 0%, rgba(254,171,50,0.32) 50%, rgba(255,254,248,0) 78%)",
        }}
      />
      <div className="relative z-10 max-w-[820px] mx-auto flex flex-col items-center">
        <div className="relative h-[120px] w-[120px] md:h-[160px] md:w-[160px] rounded-[28px] overflow-hidden shadow-[0_20px_50px_rgba(26,26,26,0.15)]">
          <Image src="/assets/headshot.webp" alt="Onyi Nwankwo" fill className="object-cover" priority />
        </div>

        <div className="mt-6 px-[18px] py-2 bg-[#FFF8E8] border border-black/8 rounded-full text-xs font-semibold tracking-[0.12em] text-[#6B6B6B]">
          PRODUCT MARKETING MANAGER
        </div>

        <h1 className="font-display font-extrabold text-[34px] md:text-[clamp(34px,4.6vw,52px)] leading-[1.12] mt-6 tracking-tight">
          <span className="text-[#104210]">I turn customer insight</span> into positioning, messaging, and
          go-to-market strategies that drive product adoption.
        </h1>

        <p className="text-lg leading-relaxed text-[#6B6B6B] max-w-[600px] mt-6">
          Across every role I&apos;ve held, I&apos;ve followed the same approach: I start with customer research,
          synthesize insights, and translate them into positioning, messaging, and go-to-market strategies that
          drive growth.
        </p>

        <div className="flex gap-3.5 flex-wrap justify-center mt-9">
          <a
            href="#work"
            className="px-6.5 py-[15px] bg-black text-[#FFFEF8] rounded-full font-semibold text-[15px] no-underline inline-flex items-center gap-2"
          >
            See My Work <span>→</span>
          </a>
          <a
            href="#contact"
            className="px-6.5 py-[15px] bg-transparent text-black border-[1.5px] border-black/25 rounded-full font-semibold text-[15px] no-underline inline-flex items-center gap-2"
          >
            What do you need help with? <span>→</span>
          </a>
        </div>
      </div>
    </div>
  );
}
