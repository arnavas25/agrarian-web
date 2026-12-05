import Link from "next/link";
import Image from "next/image";

export default function CTASection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#0F2318] py-16 sm:py-24 lg:py-32">
      {/* Background image & gradient overlay */}
      <div className="absolute inset-0 pointer-events-none">
        <Image
          src="/assets/6d05a77f-29d7-4f4e-9827-e51751642b62.webp"
          alt="Agriculture Field Background"
          fill
          sizes="100vw"
          className="object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F2318] via-[#0F2318]/80 to-[#0F2318]/90" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-[120px] text-center flex flex-col items-center">
        <span className="font-bebas text-base sm:text-lg md:text-xl tracking-widest text-[#F5B800] uppercase mb-3">
          Agrarian · Zero Residue
        </span>

        <h2 className="font-bebas text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-white max-w-4xl leading-none">
          Ready to Go With Nature?
        </h2>

        <p className="mt-4 sm:mt-6 text-sm sm:text-base md:text-lg text-[#E8E0D0] max-w-2xl font-light leading-relaxed">
          Join thousands of farmers across India who have already made the switch
          to zero residue, sustainable farming solutions.
        </p>

        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full sm:w-auto">
          <Link
            href="/products"
            className="w-full sm:w-auto inline-flex items-center justify-center bg-[#F5B800] hover:bg-[#E0B015] text-[#0F2318] font-bold text-sm sm:text-base px-8 py-3.5 rounded-full transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95"
          >
            Explore Products
          </Link>
          <Link
            href="/partner"
            className="w-full sm:w-auto inline-flex items-center justify-center border border-[#E8E0D0]/40 hover:border-[#F5B800] text-[#E8E0D0] hover:text-[#F5B800] font-medium text-sm sm:text-base px-8 py-3.5 rounded-full transition-all duration-200"
          >
            Contact Us Today →
          </Link>
        </div>
      </div>
    </section>
  );
}
