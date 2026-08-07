import type { Metadata } from "next";
import Image from "next/image";
import { Nav } from "@/components/Nav";
import { ContactFooter } from "@/components/ContactFooter";
import { essayParagraphs } from "@/lib/data";

export const metadata: Metadata = {
  title: "About — Onyi N.",
  description: "I want to do meaningful work.",
};

export default function About() {
  return (
    <div className="font-sans bg-[#FFFEF8] text-black overflow-x-clip">
      <Nav />

      <div className="px-5 pt-12 pb-18 md:px-12 md:pt-[72px] md:pb-[110px]">
        <div className="max-w-[1120px] mx-auto">
          <h1 className="font-display font-extrabold text-[36px] md:text-[clamp(40px,5.4vw,64px)] leading-[1.08] tracking-[-0.02em] m-0 mb-11 max-w-[14ch] text-pretty">
            I want to do meaningful work.
          </h1>

          <div className="flex flex-col md:flex-row gap-9 md:gap-16 items-start">
            <div className="flex-none w-full md:w-[320px] md:sticky md:top-24 flex flex-col gap-4.5">
              <div className="relative w-full aspect-[3/4] rounded-[18px] overflow-hidden">
                <Image
                  src="/assets/onyi-portrait.png"
                  alt="Onyi Nwankwo"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 320px"
                />
              </div>
            </div>

            <div className="flex-1 min-w-0 max-w-[680px] flex flex-col gap-6">
              {essayParagraphs.map((p, i) => {
                if (p.kind === "quote") {
                  return (
                    <p
                      key={i}
                      className="font-display font-medium text-[21px] md:text-[26px] leading-[1.35] text-black my-1.5 px-5.5 py-5 md:px-7 md:py-6 bg-[#FEAB32] rounded-[18px] text-pretty"
                    >
                      {p.text}
                    </p>
                  );
                }
                if (p.kind === "founder") {
                  return (
                    <p key={i} className="text-[17px] leading-[1.8] text-[#3D3D3D] m-0">
                      So it&apos;s not surprising that one of the best feedback I&apos;ve received in my career is
                      from the{" "}
                      <a
                        href="https://www.linkedin.com/in/charlesifedi"
                        target="_blank"
                        rel="noopener"
                        className="text-[#D34300] font-semibold underline decoration-[1.5px] underline-offset-[3px]"
                      >
                        founder
                      </a>{" "}
                      who said:
                    </p>
                  );
                }
                if (p.kind === "lead") {
                  return (
                    <p key={i} className="text-[19px] leading-[1.72] text-black font-medium m-0 text-pretty">
                      {p.text}
                    </p>
                  );
                }
                if (p.kind === "emphasis") {
                  return (
                    <p key={i} className="text-[18px] leading-[1.72] text-black font-medium m-0 text-pretty">
                      {p.text}
                    </p>
                  );
                }
                return (
                  <p key={i} className="text-[17px] leading-[1.8] text-[#3D3D3D] m-0 text-pretty">
                    {p.text}
                  </p>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <ContactFooter />
    </div>
  );
}
