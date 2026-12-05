import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";

type ProductDetails = {
  name: string;
  type: "Biological" | "Chemical";
  category: string;
  subtitle: string;
  description: string;
  dosage: string;
  crops: string;
  mainImage: string;
};

const productDataMap: Record<string, ProductDetails> = {
  beauver: {
    name: "Beauver",
    type: "Biological",
    category: "Bio Insecticide",
    subtitle: "Bio Insecticide",
    description:
      "Agrarian BioNPK is a natural biofertilizer containing beneficial microbial inoculants (nitrogen-fixing, phosphate-solubilizing, and potash-mobilizing bacteria). It converts unavailable nutrients into plant-available forms, improving overall soil fertility.",
    dosage: "25 ml/acre",
    crops:
      "Paddy, Wheat, Maize, Pulses, Oil seeds, Cotton, Tomato, Chilly, Capsicum, Chilies, Cabbage, Cauliflower, Cucurbits, Beans, Pea, Cardamom, Apple, Grapes, Citrus, Mango, Guava, Papaya, Pomegranate, Cumin, Ginger, Tea and Plantation crops",
    mainImage: "/assets/3f9cf438-be27-4744-890a-f18f4338f356.webp",
  },
  bravo: {
    name: "Bravo",
    type: "Chemical",
    category: "Pest Management",
    subtitle: "Control BPH & Whiteflies",
    description:
      "Agrarian Bravo is a modern scientific agrochemical protectant engineered specifically for acute pest attacks. Designed with rapid translaminar activity, it provides quick knockdown of Brown Plant Hopper (BPH), whiteflies, and other resistant sucking pests.",
    dosage: "1.5 to 2.0 ml per litre of water",
    crops:
      "Paddy, Cotton, Chilly, Sugarcane, Soybean, Groundnut, Brinjal, Okra, Tomato, Horticulture crops",
    mainImage: "/assets/04762940-c464-436a-b75c-147bd55c96f7.webp",
  },
  crobia: {
    name: "Crobia",
    type: "Biological",
    category: "Soil Health",
    subtitle: "Biological Soil Amendment",
    description:
      "Agrarian Crobia is a multi-strain microbial soil amendment containing beneficial biofertilizer cultures. It converts locked-up soil minerals into plant-accessible nutrients, restoring soil biology and microbial biodiversity.",
    dosage: "4 to 5 kg per acre mixed with organic manure",
    crops:
      "Paddy, Wheat, Sugarcane, Cotton, Potato, Onion, Garlic, Pulses, All Fruits & Vegetables, Floriculture",
    mainImage: "/assets/13c994c8-d703-4789-b76a-736d8ee22c21.webp",
  },
};

export function generateStaticParams() {
  return [{ slug: "beauver" }, { slug: "bravo" }, { slug: "crobia" }];
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const productKey = slug.toLowerCase();
  const product = productDataMap[productKey] || productDataMap["beauver"];

  if (!product) {
    notFound();
  }

  return (
    <main className="w-full bg-[#F7F5F0] overflow-x-hidden">
      {/* 1. PRODUCT SHOWCASE (Exact Figma Light Background Two-Column Layout) */}
      <section className="relative w-full py-12 sm:py-20 px-4 sm:px-10">
        <div className="mx-auto max-w-[1200px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            {/* Left Column (5 cols): Large Product Package Image */}
            <div className="lg:col-span-5 flex justify-center items-center">
              <div className="relative w-full max-w-[340px] sm:max-w-[400px] h-[260px] sm:h-[400px] lg:h-[480px]">
                <Image
                  src={product.mainImage}
                  alt={product.name}
                  fill
                  priority
                  className="object-contain hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>

            {/* Right Column (7 cols): Clean White Card (Exact Figma Node 2856:2676) */}
            <div className="lg:col-span-7 flex justify-center lg:justify-start">
              <div className="bg-white rounded-[20px] sm:rounded-[24px] p-6 sm:p-10 lg:p-12 border border-[#DCDFE3] shadow-sm w-full max-w-2xl">
                {/* Type Badge with Vector Icon matching Figma */}
                <div className="mb-3 sm:mb-4">
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full uppercase tracking-wider font-sans ${
                      product.type === "Biological"
                        ? "bg-[#EBF5EE] text-[#204d39]"
                        : "bg-[#FFF4E5] text-[#B76E00]"
                    }`}
                  >
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M11 20A7 7 0 0 1 4 13C4 8 8 3 17 3c0 9-5 13-6 17z" />
                      <path d="M11 20c0-4 3-7 6-8" />
                    </svg>
                    <span>{product.type}</span>
                  </span>
                </div>

                {/* Title & Subtitle */}
                <h1 className="font-bebas text-4xl sm:text-6xl lg:text-7xl text-[#0F2318] tracking-wide leading-none">
                  {product.name}
                </h1>
                <p className="font-display italic text-base sm:text-xl text-[#737F8F] mt-1.5 sm:mt-2 font-sans">
                  {product.subtitle}
                </p>

                {/* Description */}
                <p className="mt-4 sm:mt-6 text-sm sm:text-base text-[#444] leading-relaxed font-sans">
                  {product.description}
                </p>

                {/* Dosage & Application */}
                <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-gray-100">
                  <h3 className="text-xs uppercase font-bold text-gray-500 tracking-wider font-sans">
                    Dosage & Application
                  </h3>
                  <p className="mt-1.5 sm:mt-2 text-sm sm:text-base font-semibold text-[#204d39] font-sans">
                    {product.dosage}
                  </p>
                </div>

                {/* Recommended Crops */}
                <div className="mt-5 sm:mt-6 pt-5 sm:pt-6 border-t border-gray-100">
                  <h3 className="text-xs uppercase font-bold text-gray-500 tracking-wider font-sans">
                    Recommended Crops
                  </h3>
                  <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-[#444] leading-relaxed font-sans">
                    {product.crops}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. KEY BENEFITS (Exact Figma Dark Green Section - Neue Montreal Medium 36px font) */}
      <section className="w-full py-16 sm:py-20 bg-[#0F2318] text-white px-4 sm:px-10">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-8 sm:mb-12">
            <h2 className="font-bebas text-3xl sm:text-[40px] text-white tracking-wide">
              KEY <span className="text-[#70ad47]">BENEFITS</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              "Targeted pest control",
              "Natural protection",
              "Rapid integration",
              "Enhanced plant safety",
            ].map((title, i) => (
              <div
                key={i}
                className="bg-white/[0.04] border border-white/[0.08] rounded-[12px] p-6 sm:p-8 flex flex-col justify-between min-h-[160px] sm:min-h-[260px] hover:bg-white/[0.07] transition-all group"
              >
                <div className="size-[40px] sm:size-[44px] rounded-[10px] bg-[#f5c518]/20 flex items-center justify-center">
                  <svg className="w-5 h-5 text-[#f5c518]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                    <polyline points="17 6 23 6 23 12" />
                  </svg>
                </div>
                <h3 className="font-sans font-medium text-xl sm:text-2xl lg:text-[32px] text-white/85 tracking-tight leading-snug mt-4 sm:mt-0">
                  {title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. RELATED PRODUCTS (Exact Figma 3-Card Grid with Gold Buttons) */}
      <section className="w-full py-16 sm:py-24 bg-[#F7F5F0] px-4 sm:px-10">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-8 sm:mb-10">
            <h2 className="font-bebas text-3xl sm:text-[40px] text-black tracking-wide">
              RELATED <span className="text-[#70ad47]">PRODUCTS</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-7">
            {[
              {
                name: "Beauver",
                type: "Biological",
                sub: "Bio Insecticide",
                slug: "beauver",
                img: "/assets/3f9cf438-be27-4744-890a-f18f4338f356.webp",
              },
              {
                name: "Bravo",
                type: "Chemical",
                sub: "Control BPH & Whiteflies",
                slug: "bravo",
                img: "/assets/04762940-c464-436a-b75c-147bd55c96f7.webp",
              },
              {
                name: "Crobia",
                type: "Biological",
                sub: "Biological Soil Amendment",
                slug: "crobia",
                img: "/assets/13c994c8-d703-4789-b76a-736d8ee22c21.webp",
              },
            ].map((p, idx) => (
              <div
                key={idx}
                className="bg-white rounded-[20px] p-7 border border-[#DCDFE3] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="mb-4">
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-[16px] font-sans ${
                        p.type === "Biological"
                          ? "bg-[#EBF5EE] text-[#204d39]"
                          : "bg-[#FFF4E5] text-[#B76E00]"
                      }`}
                    >
                      {p.type}
                    </span>
                  </div>

                  <div className="relative w-full h-52 flex items-center justify-center my-4 overflow-hidden">
                    <Image
                      src={p.img}
                      alt={p.name}
                      fill
                      className="object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <h3 className="font-bebas text-3xl text-black mt-3">
                    {p.name}
                  </h3>
                  <p className="text-xs font-medium text-[#737F8F] italic font-sans">{p.sub}</p>
                </div>

                <div className="mt-6">
                  <Link
                    href={`/products/${p.slug}`}
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#f5b800] hover:bg-[#e0a800] text-[#0f2318] font-bold text-sm py-3.5 rounded-[12px] transition-colors shadow-sm font-sans"
                  >
                    <span>Explore</span>
                    <span>↗</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link
              href="/products"
              className="inline-flex items-center justify-center bg-[#0F2318] hover:bg-[#163a24] text-white text-sm font-medium px-9 py-3.5 rounded-[40px] transition-all shadow font-sans"
            >
              Explore All →
            </Link>
          </div>
        </div>
      </section>

      {/* 4. READY TO GO WITH NATURE? CTA BANNER */}
      <section className="relative w-full overflow-hidden bg-[#0A1910] py-16 sm:py-28">
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src="/assets/328c5353-2481-4519-8019-ecd26b3bd9f4.webp"
            alt="Field Background"
            fill
            className="object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-6 text-center flex flex-col items-center">
          <h2 className="font-bebas text-4xl sm:text-6xl md:text-[64px] text-white tracking-wide leading-tight">
            <span>{`Ready to `}</span>
            <span className="text-[#f5b800]">Go With Nature?</span>
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-[16px] text-white/80 max-w-[520px] font-sans leading-relaxed">
            Join thousands of farmers across India who have already made the switch to zero residue, sustainable farming solutions.
          </p>
          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 w-full sm:w-auto">
            <Link
              href="/partner"
              className="w-full sm:w-auto bg-[#f5b800] hover:bg-[#e0a800] text-[#0f2318] font-medium text-[14px] px-[36px] py-[16px] rounded-[40px] flex items-center justify-center gap-[15px] transition-all shadow-md active:scale-95 font-sans"
            >
              <span>{`Contact Us Today `}</span>
              <span>→</span>
            </Link>
            <Link
              href="/products"
              className="w-full sm:w-auto border border-white/35 hover:border-white text-white/70 hover:text-white font-medium text-[14px] px-[37px] py-[15px] rounded-[40px] transition-all font-sans text-center"
            >
              Explore Products
            </Link>
          </div>
        </div>
      </section>

      {/* 5. FOOTER */}
      <Footer />
    </main>
  );
}
