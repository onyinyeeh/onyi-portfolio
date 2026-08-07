import Image from "next/image";
import { testimonialColors, testimonials } from "@/lib/data";

export function Testimonials() {
  return (
    <div id="testimonials" className="px-5 py-18 md:px-12 md:py-[110px]">
      <div className="max-w-[1180px] mx-auto">
        <div className="text-center max-w-[640px] mx-auto mb-9">
          <div className="text-xs font-bold tracking-[0.14em] text-[#6B6B6B] mb-3">TESTIMONIALS</div>
          <h2 className="font-display font-extrabold text-[30px] md:text-[clamp(30px,3.6vw,42px)] tracking-tight m-0 mb-3.5">
            What Colleagues Say
          </h2>
          <p className="text-[#6B6B6B] text-base leading-relaxed m-0">
            I&apos;ve worked alongside product, sales, design, and leadership teams throughout my career. Here&apos;s
            what they say about working with me.
          </p>
        </div>

        <div className="max-w-[900px] mx-auto flex flex-col">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`py-6 md:py-6.5 border-t border-black/12 flex flex-col md:flex-row gap-4 md:gap-10`}
            >
              <div className="flex-none md:w-[176px] flex flex-row md:flex-col items-center md:items-start gap-3">
                <div
                  className="relative h-14 w-14 flex-none rounded-full overflow-hidden border-2"
                  style={{ borderColor: testimonialColors[i % testimonialColors.length] }}
                >
                  <Image src={t.photo} alt={t.name} fill className="object-cover" sizes="56px" />
                </div>
                <div className="min-w-0">
                  <p className="font-bold text-[14.5px] m-0 leading-tight">
                    <a
                      href={t.url}
                      target="_blank"
                      rel="noopener"
                      className="text-black no-underline border-b border-black/25"
                    >
                      {t.name}
                    </a>
                  </p>
                  <p className="text-[#6B6B6B] text-[12.5px] font-medium mt-1 mb-0 leading-snug">{t.role}</p>
                </div>
              </div>
              <p
                className={`flex-1 font-display font-medium leading-snug tracking-[-0.005em] m-0 text-pretty ${
                  t.feature ? "text-[16.5px] md:text-xl" : "text-base md:text-[18px]"
                }`}
              >
                {t.quote}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
