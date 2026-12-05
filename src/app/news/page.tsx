"use client";

import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";

export default function NewsPage() {
  const articles = [
    {
      id: "1",
      tag: "Biopesticides",
      date: "Feb 2025",
      title: "How Biopesticides Are Reshaping Pest Management",
      desc: "Chemical pesticides affect the entire ecosystem — soil, water, air, plants and animals. Biopesticides target specific pests and then disintegrate, leaving zero residue and protecting the food chain.",
      image: "/assets/9a630eae-792a-4025-b784-bdb3d19727a6.webp",
    },
    {
      id: "2",
      tag: "Bio-Fertilizers",
      date: "Jan 2025",
      title: "Bio-Available NPK: Why It Outperforms Synthetic Fertilizers",
      desc: "Agrarian's bio-fertilizers enriched with bio-available NPK not only nourish plants but also actively improve soil texture, reducing dependence on expensive synthetic alternatives while maximising ROI.",
      image: "/assets/295e6eaa-544e-484d-8156-7afa1f8178b7.webp",
    },
    {
      id: "3",
      tag: "Agri Finance",
      date: "Dec 2024",
      title: "Dealer Financing: How Agrarian Is Changing Agricultural Credit",
      desc: "Agrarian's Dealer Stock Purchase Financing offers short-term revolving working capital with no collateral, 50% lower interest rates and loan disbursement within 48 hours, a first in the Indian agricultural ecosystem.",
      image: "/assets/2d0409d4-2122-4b70-9b43-7b523a1532e7.webp",
    },
    {
      id: "4",
      tag: "Hybrid Seeds",
      date: "Nov 2024",
      title: "Hybrid Seeds And Their Role In India's Food Revolution",
      desc: "Hybrid seed varieties are packed with nutrition and provide tremendous advantage to growers — enabling higher yields, better disease resistance and regional adaptability that traditional seeds cannot match.",
      image: "/assets/769c747b-9089-4022-8419-d0c33bb11dcd.webp",
    },
    {
      id: "5",
      tag: "Soil Health",
      date: "Oct 2024",
      title: "Keeping Our Soil Fertile For Future Generations",
      desc: "Agrarian's efforts continue to maintain sustainable soil fertility across generations of farmers. Bio-products help preserve pH levels, improve soil structure and eliminate harmful chemical accumulation over time.",
      image: "/assets/2c31534d-dd21-4d1c-9cec-5447eb00062c.webp",
    },
    {
      id: "6",
      tag: "Natural Growth Promoters",
      date: "Sep 2024",
      title: "Natural Bioactivators: The Science Of Smarter Crop Growth",
      desc: "Bioactivators aid beneficial microorganisms in distributing nutrients within the soil. These products allow for reduced fertilizer rates while maintaining high yields and improving soil health structurally.",
      image: "/assets/8e5a215a-e019-4fc3-a2f6-3adff9fad4be.webp",
    },
  ];

  return (
    <main className="w-full bg-[#F7F5F0] overflow-x-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative w-full h-[380px] sm:h-[480px] lg:h-[540px] flex items-end bg-[#0A1910] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src="/assets/00086ba3-375f-4410-82f8-cdb0dbf1e82a.webp"
            alt="News & Insights Apple Branch Header"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1200px] w-full px-5 sm:px-10 pb-10 sm:pb-16">
          <h1 className="font-bebas text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-white tracking-tight leading-none">
            <span className="text-[#F5B800]">NEWS</span> & INSIGHTS
          </h1>
          <p className="mt-3 sm:mt-4 text-sm sm:text-lg text-white/90 max-w-xl font-light font-sans">
            Latest scientific research, farmer case studies, and policy updates in sustainable agriculture and zero-residue crop nutrition.
          </p>
        </div>
      </section>

      {/* 2. FEATURED ARTICLE (Exact Figma Node 2856:2041 - Article FEATURED) */}
      <section className="w-full py-12 sm:py-20 px-4 sm:px-10">
        <div className="mx-auto max-w-[1200px]">
          <div className="bg-white rounded-[20px] overflow-hidden border border-[#DCDFE3] shadow-md grid grid-cols-1 lg:grid-cols-12 group hover:shadow-xl transition-all duration-300">
            {/* Left Photo (5 cols) */}
            <div className="lg:col-span-5 relative min-h-[240px] sm:min-h-[360px] lg:min-h-full overflow-hidden bg-gray-100">
              <Image
                src="/assets/36bdd50f-11ef-4fd4-b23c-d8c7846fab3b.webp"
                alt="Why Zero Residue Farming is the Future of Agriculture"
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 sm:top-5 left-4 sm:left-5">
                <span className="bg-[#f5c518] text-[#1a3a2a] text-[10px] font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-[16px] shadow-sm font-sans">
                  Featured
                </span>
              </div>
            </div>

            {/* Right Content (7 cols) */}
            <div className="lg:col-span-7 p-6 sm:p-10 lg:p-14 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 sm:gap-3 text-xs font-semibold uppercase tracking-wider mb-3 sm:mb-4 font-sans">
                  <span className="text-[#2c5f3e] font-bold">Zero Residue Farming</span>
                  <span className="text-gray-400">•</span>
                  <span className="text-gray-500">March 2025</span>
                </div>

                <h2 className="font-bebas text-2xl sm:text-4xl lg:text-[42px] text-black leading-tight tracking-wide">
                  WHY <span className="text-[#70ad47]">ZERO RESIDUE</span> FARMING IS THE FUTURE OF AGRICULTURE
                </h2>

                <p className="mt-4 sm:mt-5 text-sm sm:text-base text-[#444] leading-relaxed font-sans">
                  In a situation where global demand for food is at risk, the indiscriminate use of synthetic and toxic materials in agriculture throws the equilibrium of nature out of balance. Agrarian campaigns Zero Residue Farming as a more sustainable, safer and gentler method of farming — creating organically derived biopesticides and bio-fertilizers that leave no residue in soil, air or water.
                </p>
              </div>

              <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-gray-100">
                <Link
                  href="/sustainability"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#f5b800] hover:bg-[#e0a800] text-[#0f2318] font-bold text-sm px-7 py-3.5 rounded-full transition-all shadow-md active:scale-95 font-sans"
                >
                  <span>Read Full Article</span>
                  <span>↗</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. LATEST ARTICLES (Exact Figma Node 2856:2062) */}
      <section className="w-full pb-16 sm:pb-20 px-4 sm:px-10">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-8 sm:mb-10">
            <h2 className="font-bebas text-3xl sm:text-[40px] text-black tracking-wide">
              <span className="text-[#70ad47]">LATEST</span> ARTICLES
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">
            {articles.map((article) => (
              <article
                key={article.id}
                className="bg-white rounded-[14px] overflow-hidden border border-[#DCDFE3] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="relative w-full h-52 sm:h-56 overflow-hidden bg-gray-100">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3.5 left-3.5">
                      <span className="bg-[#f5c518] text-[#1a3a2a] text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-[16px] shadow-sm font-sans">
                        {article.tag}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <span className="text-xs font-semibold text-gray-500 block mb-2 font-sans">
                      {article.date}
                    </span>
                    <h3 className="font-bebas text-2xl text-black group-hover:text-[#204d39] transition-colors leading-snug">
                      {article.title}
                    </h3>
                    <p className="mt-3 text-sm text-[#444] leading-relaxed line-clamp-3 font-sans">
                      {article.desc}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-[#1a1a1a] group-hover:text-[#204d39] uppercase tracking-wider font-sans">
                  <span>Read More</span>
                  <span className="text-base group-hover:translate-x-1 transition-transform">↗</span>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 text-center">
            <button
              onClick={() => alert("All recent articles are loaded.")}
              className="inline-flex items-center justify-center bg-[#0F2318] hover:bg-[#163a24] text-white text-sm font-medium px-8 py-3.5 rounded-[40px] transition-all shadow-md active:scale-95 font-sans"
            >
              Load More Articles ↓
            </button>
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
