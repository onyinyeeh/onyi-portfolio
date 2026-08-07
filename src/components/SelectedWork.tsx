"use client";

import { useEffect, useState } from "react";
import { workItems, workTone, type WorkItem } from "@/lib/data";

export function SelectedWork() {
  const [activeWork, setActiveWork] = useState<WorkItem | null>(null);

  useEffect(() => {
    if (!activeWork) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveWork(null);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [activeWork]);

  return (
    <div id="work" className="px-5 py-18 md:px-12 md:py-[110px] bg-[#FFF8E8]">
      <div className="max-w-[1180px] mx-auto">
        <div className="text-center max-w-[640px] mx-auto mb-14">
          <div className="text-xs font-bold tracking-[0.14em] text-[#6B6B6B] mb-3">SELECTED WORK</div>
          <h2 className="font-display font-extrabold text-[30px] md:text-[clamp(30px,3.6vw,42px)] tracking-tight m-0">
            A few examples of how I turn customer insight into business outcomes.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5.5 items-stretch">
          {workItems.map((w) => {
            const tone = workTone(w.category);
            return (
              <button
                key={w.title}
                onClick={() => setActiveWork(w)}
                className={`${w.span} text-left cursor-pointer bg-white rounded-[20px] p-7.5 flex flex-col shadow-[0_6px_18px_rgba(26,26,26,0.05)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(26,26,26,0.1)]`}
                style={{ border: `1.5px solid ${tone}` }}
              >
                <span className="text-[11px] font-bold tracking-[0.08em]" style={{ color: tone }}>
                  {w.category}
                </span>
                <h3 className="font-display text-xl font-bold mt-4.5 mb-1.5 leading-tight text-pretty">{w.title}</h3>
                <p className="text-[#6B6B6B] text-[13px] font-semibold tracking-[0.03em] mb-4 mt-0">{w.company}</p>
                <div className="h-px bg-black/8 mb-4" />
                <p className="text-[#6B6B6B] text-[14.5px] leading-relaxed flex-1 m-0 text-pretty">{w.blurb}</p>
                <div
                  className="flex items-center gap-1.5 mt-5 pt-4.5 border-t border-black/8 text-[13.5px] font-semibold"
                  style={{ color: tone }}
                >
                  Read the story <span>→</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {activeWork && (
        <div
          onClick={() => setActiveWork(null)}
          className="fixed inset-0 z-120 bg-[#14120c]/55 backdrop-blur-md flex items-center justify-center p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FFFEF8] rounded-[28px] max-w-[620px] w-full max-h-[86vh] overflow-y-auto relative shadow-[0_40px_90px_rgba(20,18,12,0.35)]"
          >
            <div className="relative px-8 pt-11 pb-9 md:px-11 overflow-hidden">
              <div
                className="pointer-events-none absolute -top-[140px] -right-20 h-[340px] w-[420px]"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(254,171,50,0.55) 0%, rgba(254,171,50,0.18) 50%, rgba(255,254,248,0) 78%)",
                }}
              />
              <button
                onClick={() => setActiveWork(null)}
                aria-label="Close"
                className="absolute top-5.5 right-5.5 h-8.5 w-8.5 rounded-full bg-black/6 border-none text-lg leading-none cursor-pointer text-black z-10"
              >
                ×
              </button>
              <div className="relative z-[1]">
                <span className="inline-block px-3.5 py-1.5 rounded-full bg-[#104210] text-[#FFFEF8] text-[11px] font-bold tracking-[0.1em] whitespace-nowrap">
                  {activeWork.category}
                </span>
                <h3 className="font-display text-[30px] font-extrabold leading-tight tracking-tight mt-5 mb-2.5">
                  {activeWork.title}
                </h3>
                <p className="text-sm font-semibold tracking-[0.04em] text-[#6B6B6B] m-0">{activeWork.company}</p>
              </div>
            </div>
            <div className="px-8 pb-11 md:px-11 flex flex-col gap-6.5">
              <p className="text-[17px] leading-relaxed text-black m-0 font-medium text-pretty">{activeWork.blurb}</p>
              <p className="text-[15.5px] leading-relaxed text-[#6B6B6B] m-0 whitespace-pre-line text-pretty">
                {activeWork.story}
              </p>
              {activeWork.metric && (
                <div className="flex items-center gap-5 px-6.5 py-6 bg-[#FFF8E8] border border-[#feab3266] rounded-[20px]">
                  <div className="font-display text-[44px] font-extrabold text-[#104210] leading-none">
                    {activeWork.metric}
                  </div>
                  <div className="text-sm leading-tight text-[#6B6B6B] font-medium">{activeWork.metricLabel}</div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
