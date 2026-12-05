import Link from "next/link";
import Image from "next/image";

export type ProductCardProps = {
  name: string;
  slug: string;
  type: "Biological" | "Chemical";
  subtitle: string;
  image: string;
};

export default function ProductCard({
  name,
  slug,
  type,
  subtitle,
  image,
}: ProductCardProps) {
  const isBio = type === "Biological";

  return (
    <div className="bg-[#F7F5F0] border border-[#9EA6B1]/80 rounded-[16px] p-6 sm:p-7 flex flex-col justify-between hover:shadow-xl hover:border-[#204d39]/50 transition-all duration-300 group">
      <div>
        {/* Biological / Chemical Badge matching Figma */}
        <span
          className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-normal px-3 py-1 rounded-full font-sans ${
            isBio
              ? "bg-[#70AD47]/20 text-[#34710B]"
              : "bg-[#0091FF]/20 text-[#0073CA]"
          }`}
        >
          {isBio ? (
            <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M11 20A7 7 0 0 1 4 13C4 8 8 3 17 3c0 9-5 13-6 17z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M11 20c0-4 3-7 6-8" />
            </svg>
          ) : (
            <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 3h6M10 3v5l-4.5 7.5A2 2 0 0 0 7.2 18.5h9.6a2 2 0 0 0 1.7-3L14 8V3" />
            </svg>
          )}
          <span>{type}</span>
        </span>

        {/* Product Image */}
        <div className="relative w-full h-[180px] sm:h-[200px] flex items-center justify-center my-6 sm:my-7">
          <Image
            src={image}
            alt={`${name} ${subtitle}`}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-contain group-hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Title & Subtitle */}
        <h3 className="text-2xl sm:text-[28px] font-semibold text-[#0C0D0F] leading-tight font-sans">
          {name}
        </h3>
        <p className="text-sm sm:text-lg text-[#4A525C] mt-1 font-sans">
          {subtitle}
        </p>
      </div>

      {/* Yellow Explore Button matching Figma */}
      <div className="mt-6">
        <Link
          href={`/products/${slug}`}
          className="w-full inline-flex items-center justify-center gap-2 bg-[#FFC000] hover:bg-[#E0B015] text-[#030304] text-base sm:text-lg font-medium h-[48px] sm:h-[54px] rounded-[12px] transition-colors font-sans"
        >
          <span>Explore</span>
          <span>↗</span>
        </Link>
      </div>
    </div>
  );
}
