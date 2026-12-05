import Link from "next/link";
import Image from "next/image";

export default function CTASection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#0A1910] py-16 sm:py-24 lg:py-28">
      {/* Background image & exact Figma 60% dark scrim */}
      <div className="absolute inset-0 pointer-events-none">
        <Image
          src="/assets/328c5353-2481-4519-8019-ecd26b3bd9f4.webp"
          alt="Agriculture Field Background"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-[120px] text-center flex flex-col items-center">
        <h2 className="font-bebas text-4xl sm:text-6xl md:text-[64px] tracking-tight text-white max-w-4xl leading-none uppercase">
          READY TO <span className="text-[#F5B800]">GO WITH NATURE?</span>
        </h2>

        <p className="mt-4 sm:mt-5 text-sm sm:text-base md:text-lg text-white/85 max-w-xl font-normal leading-relaxed font-sans">
          Join thousands of farmers across India who have already made the switch
          to zero residue, sustainable farming solutions.
        </p>

        <div className="mt-7 sm:mt-9 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 w-full sm:w-auto">
          <Link
            href="/partner"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#F5B800] hover:bg-[#E0B015] text-[#0F2318] font-semibold text-sm sm:text-base px-8 py-3.5 rounded-full transition-colors shadow-lg font-sans"
          >
            <span>Contact Us Today</span>
            <span>→</span>
          </Link>
          <Link
            href="/products"
            className="w-full sm:w-auto inline-flex items-center justify-center border border-white/40 hover:border-white text-white/90 hover:text-white font-medium text-sm sm:text-base px-8 py-3.5 rounded-full transition-colors font-sans"
          >
            Explore Products
          </Link>
        </div>
      </div>
    </section>
  );
}
