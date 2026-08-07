import { pillars } from "@/lib/data";

function PillarIcon({ icon }: { icon: "search" | "chat" | "bolt" }) {
  const paths: Record<typeof icon, string[]> = {
    search: ["M11 19a8 8 0 100-16 8 8 0 000 16z", "M21 21l-4.35-4.35"],
    chat: [
      "M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z",
    ],
    bolt: ["M13 2L3 14h9l-1 8 10-12h-9l1-8z"],
  };
  return (
    <svg viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="white" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      {paths[icon].map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}

export function Approach() {
  return (
    <div id="story" className="px-5 py-18 md:px-12 md:py-[110px]">
      <div className="max-w-[1180px] mx-auto">
        <div className="text-center max-w-[640px] mx-auto mb-14">
          <div className="text-xs font-bold tracking-[0.14em] text-[#6B6B6B] mb-3">CAREER STORY</div>
          <h2 className="font-display font-extrabold text-[30px] md:text-[clamp(30px,3.6vw,42px)] tracking-tight m-0 mb-3.5">
            My Approach to Product Marketing
          </h2>
          <p className="text-[#6B6B6B] text-base leading-relaxed m-0">
            Every successful launch, campaign, and product initiative I&apos;ve worked on follows the same
            three-step process: understand customers, uncover what matters, and turn those insights into decisions
            the business can act on.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-6">
          {pillars.map((p) => (
            <div
              key={p.number}
              className="flex-1 bg-white border border-black/7 rounded-[22px] p-7 md:p-8 shadow-[0_8px_24px_rgba(26,26,26,0.06)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_16px_32px_rgba(26,26,26,0.1)]"
            >
              <div className="flex justify-between items-start">
                <div
                  className="h-[52px] w-[52px] rounded-2xl flex items-center justify-center"
                  style={{ background: p.color }}
                >
                  <PillarIcon icon={p.icon} />
                </div>
                <div className="font-display text-[38px] font-extrabold text-black/8">{p.number}</div>
              </div>
              <h3 className="font-display text-[22px] font-bold mt-5.5 mb-1.5 leading-tight">{p.title}</h3>
              <p className="text-[#6B6B6B] text-[15px] leading-relaxed mt-2 mb-0">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
