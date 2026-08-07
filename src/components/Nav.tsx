import Link from "next/link";

const linkClass = "text-black no-underline text-[14.5px] font-medium hover:opacity-70 transition-opacity";

export function Nav() {
  return (
    <div className="sticky top-0 z-50 flex items-center justify-between px-5 py-4 md:px-12 md:py-5 bg-[#FFFEF8]/90 backdrop-blur-sm border-b border-black/8">
      <Link
        href="/"
        className="font-display font-extrabold text-xl text-black no-underline"
      >
        Onyi N.
      </Link>

      {/* Mobile nav */}
      <div className="flex md:hidden items-center gap-4.5">
        <Link href="/about" className={linkClass}>About</Link>
        <Link href="/#work" className={linkClass}>Work</Link>
        <Link
          href="/#contact"
          className="px-4 py-2 bg-black text-[#FFFEF8] rounded-full text-[13.5px] font-semibold no-underline"
        >
          Contact
        </Link>
      </div>

      {/* Desktop nav */}
      <div className="hidden md:flex items-center gap-7">
        <Link href="/about" className={linkClass}>About</Link>
        <Link href="/#work" className={linkClass}>Work</Link>
        <Link href="/#testimonials" className={linkClass}>Testimonials</Link>
        <Link
          href="/#contact"
          className="px-[18px] py-[9px] bg-black text-[#FFFEF8] rounded-full text-sm font-semibold no-underline"
        >
          Contact
        </Link>
      </div>
    </div>
  );
}
