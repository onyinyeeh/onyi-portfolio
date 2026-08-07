export function ContactFooter() {
  return (
    <div id="contact" className="px-5 py-16 md:px-12 md:py-[90px] bg-[#26241C] text-[#FFFEF8] text-center">
      <h2 className="font-display font-extrabold text-[clamp(28px,4vw,40px)] tracking-tight m-0 mb-4">
        Interested in Working Together?
      </h2>
      <p className="text-white/70 text-[16.5px] leading-relaxed max-w-[620px] mx-auto mb-10 text-pretty">
        Whether you&apos;re hiring your first product marketer, need help bringing a product to market, or want to
        strengthen your positioning and messaging, I&apos;d love to hear about what you&apos;re building.
      </p>

      <div className="flex flex-col md:flex-row gap-5 max-w-[880px] mx-auto mb-10">
        <div className="flex-1 bg-white/6 border border-white/15 rounded-[20px] p-6 md:p-7 text-left flex flex-col">
          <span className="text-[11px] font-bold tracking-[0.13em] text-[#FEAB32]">FULL-TIME ROLE</span>
          <h3 className="font-display text-xl font-bold mt-3 mb-2.5 leading-tight">Product Marketing Manager</h3>
          <p className="text-white/72 text-[14.5px] leading-relaxed m-0 text-pretty">
            I&apos;m looking for opportunities where I can partner with product, sales, and customer teams to turn
            customer insight into better messaging, launches, and growth.
          </p>
        </div>
        <div className="flex-1 bg-white/6 border border-white/15 rounded-[20px] p-6 md:p-7 text-left flex flex-col">
          <span className="text-[11px] font-bold tracking-[0.13em] text-[#FEAB32]">CONSULTING</span>
          <h3 className="font-display text-xl font-bold mt-3 mb-2.5 leading-tight">Fractional Product Marketing</h3>
          <p className="text-white/72 text-[14.5px] leading-relaxed m-0 text-pretty">
            Need help with positioning, messaging, customer research, launch strategy, or go-to-market planning? I
            occasionally work with early-stage teams on focused product marketing projects.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3.5 justify-center">
        <a
          href="mailto:onyinyechinwankwo3@gmail.com"
          className="inline-flex items-center gap-2 px-6.5 py-3.5 bg-[#FEAB32] text-black rounded-full font-semibold text-[15px] no-underline"
        >
          Email
        </a>
        <a
          href="https://www.linkedin.com/in/onyinye-nwankwo/"
          target="_blank"
          rel="noopener"
          className="inline-flex items-center gap-2 px-6.5 py-3.5 bg-transparent text-[#FFFEF8] border-[1.5px] border-white/28 rounded-full font-semibold text-[15px] no-underline"
        >
          LinkedIn
        </a>
      </div>

      <p className="text-white/40 text-xs mt-12">© 2026 Onyi N.</p>
    </div>
  );
}
