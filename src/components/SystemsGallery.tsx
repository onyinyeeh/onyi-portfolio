import Image from "next/image";
import type { ElementType } from "react";
import { galleryItems, galleryTones } from "@/lib/data";

export function SystemsGallery() {
  return (
    <div id="ai" className="px-5 py-18 md:px-12 md:py-[110px] overflow-hidden">
      <div className="max-w-[1180px] mx-auto">
        <div className="text-center max-w-[640px] mx-auto mb-14">
          <div className="text-xs font-bold tracking-[0.14em] text-[#6B6B6B] mb-3">HOW I WORK</div>
          <h2 className="font-display font-extrabold text-[30px] md:text-[clamp(30px,3.6vw,42px)] tracking-tight m-0 mb-3.5">
            I Build Systems That Make Work Easier
          </h2>
          <p className="text-[#6B6B6B] text-base leading-relaxed m-0">
            I enjoy spotting repetitive work, finding patterns, and building systems that save time, surface better
            insights, or help people make better decisions. Here are a few things I&apos;ve built.
          </p>
          <p className="text-xs font-semibold tracking-[0.1em] text-[#6B6B6B] mt-5 mb-0">SCROLL FOR MORE →</p>
        </div>

        <div className="rail flex gap-5.5 items-stretch overflow-x-auto snap-x snap-mandatory px-1 pt-1.5 pb-5.5 -mx-1">
          {galleryItems.map((g) => {
            const t = galleryTones[g.tone];
            const Wrapper: ElementType = g.href ? "a" : "div";
            const wrapperProps: Record<string, unknown> = g.href
              ? { href: g.href, target: "_blank", rel: "noopener" }
              : {};
            return (
              <Wrapper
                key={g.title}
                {...wrapperProps}
                className={`group flex-none w-[84vw] md:w-[360px] snap-start no-underline flex flex-col gap-5 rounded-[24px] border p-3.5 shadow-[0_6px_20px_rgba(26,26,26,0.05)] transition-all duration-250 hover:-translate-y-1.5 hover:shadow-[0_22px_44px_rgba(26,26,26,0.12)] hover:border-[#feab32a6] ${g.href ? "cursor-pointer" : "cursor-default pointer-events-none"}`}
                style={{ background: t.cardBg, borderColor: "rgba(26,26,26,0.07)" }}
              >
                <div className="rounded-2xl overflow-hidden bg-white flex flex-col">
                  <div className="flex items-center gap-1.5 px-3.5 py-2.5" style={{ background: g.mediaBg }}>
                    <span className="h-2.5 w-2.5 rounded-full bg-white/32" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/22" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/16" />
                    <span className="ml-2 text-[10.5px] tracking-[0.08em] font-semibold text-white/55">
                      {g.chromeLabel}
                    </span>
                  </div>

                  {g.kind === "diagram" && (
                    <div className="flex-1 w-full min-h-[190px] flex flex-col justify-center gap-2.5 px-5 py-5.5">
                      {g.steps.map((s) => (
                        <div key={s.n} className="flex items-center gap-3">
                          <span
                            className="h-6.5 w-6.5 flex-none rounded-full text-[#FFFEF8] text-[11px] font-bold flex items-center justify-center"
                            style={{ background: s.dot }}
                          >
                            {s.n}
                          </span>
                          <div className="flex-1 bg-white border border-black/9 rounded-[11px] px-3.5 py-2.5 text-[12.5px] font-semibold text-black">
                            {s.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {g.kind === "fan" && (
                    <div className="flex-1 w-full min-h-[190px] flex flex-col items-center justify-center gap-3.5 px-5 py-5.5">
                      <div className="bg-[#104210] text-[#FFFEF8] rounded-[11px] px-4.5 py-2.5 text-[12.5px] font-bold">
                        {g.fanSource}
                      </div>
                      <div className="w-px h-4.5 bg-black/20" />
                      <div className="flex flex-wrap gap-2 justify-center">
                        {g.fanOutputs.map((o) => (
                          <span
                            key={o}
                            className="bg-white border border-black/9 rounded-full px-3.5 py-2 text-xs font-semibold text-black"
                          >
                            {o}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {g.kind === "image" && (
                    <div className="relative flex-1 w-full min-h-[190px]">
                      <Image
                        src={g.image}
                        alt={g.placeholder}
                        fill
                        className={g.fit === "contain" ? "object-contain" : "object-cover"}
                        sizes="(max-width: 768px) 84vw, 360px"
                      />
                    </div>
                  )}
                </div>

                <div className="flex-1 px-1 pb-1 flex flex-col">
                  <span className="text-[10.5px] font-bold tracking-[0.13em]" style={{ color: t.eyebrow }}>
                    {g.eyebrow}
                  </span>
                  <h3
                    className="font-display text-xl font-bold mt-3 mb-2.5 leading-tight tracking-tight text-pretty"
                    style={{ color: t.title }}
                  >
                    {g.title}
                  </h3>
                  <p className="text-[14.5px] leading-relaxed m-0 flex-1 text-pretty" style={{ color: t.body }}>
                    {g.body}
                  </p>
                  {g.href && (
                    <div
                      className="flex items-center gap-1.5 mt-4.5 text-[13.5px] font-semibold"
                      style={{ color: t.link }}
                    >
                      See what I built <span>→</span>
                    </div>
                  )}
                </div>
              </Wrapper>
            );
          })}
        </div>
      </div>
    </div>
  );
}
