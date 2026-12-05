"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";

type ProductItem = {
  id: string;
  name: string;
  slug: string;
  type: "Biological" | "Chemical";
  category: "Soil Health" | "Plant Health" | "Plant Fertility" | "Plant Protection";
  subtitle: string;
  desc: string;
  image: string;
};

const allProducts: ProductItem[] = [
  {
    id: "1",
    name: "Beauver",
    slug: "beauver",
    type: "Biological",
    category: "Plant Protection",
    subtitle: "Bio Insecticide",
    desc: "Targeted fungal bio-agent that controls whiteflies, thrips, and aphids without harmful residue.",
    image: "/assets/3f9cf438-be27-4744-890a-f18f4338f356.webp",
  },
  {
    id: "2",
    name: "Bravo",
    slug: "bravo",
    type: "Chemical",
    category: "Plant Protection",
    subtitle: "Control BPH & Whiteflies",
    desc: "Precision crop protection with rapid knockdown against brown planthopper and sucking pests.",
    image: "/assets/04762940-c464-436a-b75c-147bd55c96f7.webp",
  },
  {
    id: "3",
    name: "Crobia",
    slug: "crobia",
    type: "Biological",
    category: "Soil Health",
    subtitle: "Biological Soil Amendment",
    desc: "Beneficial microbial cultures that revive soil biodiversity and unlock bound phosphorus.",
    image: "/assets/13c994c8-d703-4789-b76a-736d8ee22c21.webp",
  },
  {
    id: "4",
    name: "Beauver Max",
    slug: "beauver",
    type: "Biological",
    category: "Plant Health",
    subtitle: "Bio Insecticide Concentrated",
    desc: "Enhanced spore count formulation for rapid canopy pest mitigation and systemic plant immunity.",
    image: "/assets/3f9cf438-be27-4744-890a-f18f4338f356.webp",
  },
  {
    id: "5",
    name: "Bravo Ultra",
    slug: "bravo",
    type: "Chemical",
    category: "Plant Protection",
    subtitle: "Broad Spectrum Protectant",
    desc: "Targeted foliar protection formulated to safeguard paddy, cotton, and horticulture crops.",
    image: "/assets/04762940-c464-436a-b75c-147bd55c96f7.webp",
  },
  {
    id: "6",
    name: "Crobia Granules",
    slug: "crobia",
    type: "Biological",
    category: "Plant Fertility",
    subtitle: "Slow-Release Soil Enrichment",
    desc: "Granular bio-fertilizer carrier delivering active rhizobacteria straight to root zones.",
    image: "/assets/13c994c8-d703-4789-b76a-736d8ee22c21.webp",
  },
  {
    id: "7",
    name: "Beauver Shield",
    slug: "beauver",
    type: "Biological",
    category: "Plant Protection",
    subtitle: "Targeted Pest Defense",
    desc: "Formulated for organic and export-grade crops demanding absolute zero pesticide residue.",
    image: "/assets/3f9cf438-be27-4744-890a-f18f4338f356.webp",
  },
  {
    id: "8",
    name: "Bravo Systemic",
    slug: "bravo",
    type: "Chemical",
    category: "Plant Health",
    subtitle: "Targeted Crop Shield",
    desc: "Systemic translaminar action protecting delicate new vegetative flushes from severe infestation.",
    image: "/assets/04762940-c464-436a-b75c-147bd55c96f7.webp",
  },
  {
    id: "9",
    name: "Crobia Liquid",
    slug: "crobia",
    type: "Biological",
    category: "Soil Health",
    subtitle: "Drip Irrigation Inoculant",
    desc: "Liquid inoculant designed for fertigation systems, enhancing root mycorrhizal symbiosis.",
    image: "/assets/13c994c8-d703-4789-b76a-736d8ee22c21.webp",
  },
];

const categories = [
  "All",
  "Soil Health",
  "Plant Health",
  "Plant Fertility",
  "Plant Protection",
] as const;

export default function SolutionsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedType, setSelectedType] = useState<string>("All");

  const filteredProducts = allProducts.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const matchesType =
      selectedType === "All" || product.type === selectedType;
    return matchesCategory && matchesType;
  });

  return (
    <main className="w-full bg-[#F7F5F0] overflow-x-hidden">
      {/* 1. HERO HEADER */}
      <section className="w-full bg-[#0F2318] text-white pt-12 sm:pt-16 pb-14 sm:pb-20 px-5 sm:px-12 lg:px-[120px]">
        <div className="mx-auto max-w-[1440px]">
          <span className="font-bebas text-xs sm:text-base tracking-widest text-[#F5B800] uppercase block mb-2 sm:mb-3">
            Scientific Agriculture Portfolio
          </span>
          <h1 className="font-bebas text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-white tracking-tight leading-none">
            Our Solutions
          </h1>
          <p className="mt-3 sm:mt-4 text-sm sm:text-lg text-[#E8E0D0] max-w-2xl leading-relaxed">
            Discover our comprehensive suite of biological inputs and precision
            chemical protectants engineered to support Zero Residue Farming at
            scale.
          </p>
        </div>
      </section>

      {/* 2. FILTER & CATALOG CONTROLS */}
      <section className="sticky top-[64px] sm:top-[80px] z-30 w-full bg-white/95 border-b border-[#DCDFE3] py-3 sm:py-4 px-4 sm:px-12 lg:px-[120px] shadow-sm">
        <div className="mx-auto max-w-[1440px] flex flex-col md:flex-row items-start md:items-center justify-between gap-3 sm:gap-4">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 w-full md:w-auto scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`whitespace-nowrap px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                  selectedCategory === cat
                    ? "bg-[#204d39] text-white shadow-sm"
                    : "bg-[#F7F5F0] text-[#4A525C] hover:bg-[#EFF1F3] hover:text-[#0F2318]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Type Filter & Count */}
          <div className="flex items-center justify-between w-full md:w-auto gap-4">
            <div className="flex items-center gap-2">
              <span className="text-xs text-[#737F8F] font-semibold uppercase">
                Type:
              </span>
              {(["All", "Biological", "Chemical"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setSelectedType(t)}
                  className={`text-xs px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-md font-medium transition-colors ${
                    selectedType === t
                      ? "bg-[#0F2318] text-[#F5B800]"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            <span className="text-xs font-semibold px-3 py-1 bg-[#F8F4ED] text-[#204d39] rounded-full border border-[#DCDFE3] whitespace-nowrap">
              {filteredProducts.length} Products
            </span>
          </div>
        </div>
      </section>

      {/* 3. PRODUCT CATALOG GRID */}
      <section className="w-full py-12 sm:py-20 px-4 sm:px-12 lg:px-[120px]">
        <div className="mx-auto max-w-[1440px]">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-16 sm:py-20 bg-white rounded-2xl sm:rounded-3xl border border-[#DCDFE3]">
              <p className="text-base sm:text-lg text-[#737F8F]">
                No products found matching the selected filters.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setSelectedType("All");
                }}
                className="mt-4 px-6 py-2.5 bg-[#204d39] text-white rounded-full text-xs sm:text-sm font-medium"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredProducts.map((p) => (
                <div
                  key={p.id}
                  className="bg-white rounded-2xl p-5 sm:p-8 border border-[#DCDFE3] flex flex-col justify-between hover:shadow-xl hover:border-[#204d39]/40 transition-all duration-300 group"
                >
                  <div>
                    {/* Header Badges */}
                    <div className="flex items-center justify-between mb-4">
                      <span
                        className={`text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider ${
                          p.type === "Biological"
                            ? "bg-[#EBF5EE] text-[#204d39]"
                            : "bg-[#FFF4E5] text-[#B76E00]"
                        }`}
                      >
                        {p.type}
                      </span>
                      <span className="text-xs text-[#737F8F] font-medium">
                        {p.category}
                      </span>
                    </div>

                    {/* Image */}
                    <div className="relative w-full h-56 flex items-center justify-center my-4 overflow-hidden">
                      <Image
                        src={p.image}
                        alt={p.name}
                        fill
                        className="object-contain group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>

                    {/* Content */}
                    <h3 className="font-bebas text-3xl text-[#0F2318] mt-4">
                      {p.name}
                    </h3>
                    <p className="text-sm font-medium text-[#737F8F]">
                      {p.subtitle}
                    </p>
                    <p className="text-xs text-[#4A525C] mt-2 leading-relaxed">
                      {p.desc}
                    </p>
                  </div>

                  {/* Footer / CTA */}
                  <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
                    <Link
                      href={`/products/${p.slug}`}
                      className="w-full inline-flex items-center justify-center bg-[#204d39] hover:bg-[#163a24] text-white text-sm font-medium py-3 rounded-full transition-colors group-hover:bg-[#0F2318]"
                    >
                      <span>Explore</span>
                      <span className="ml-2 group-hover:translate-x-1 transition-transform">
                        →
                      </span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. SUSTAINABILITY SECTION */}
      <section
        id="sustainability"
        className="w-full py-16 sm:py-20 bg-[#0F2318] text-white scroll-mt-20"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-12 lg:px-[120px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <span className="font-bebas text-xs sm:text-base tracking-widest text-[#F5B800] uppercase block mb-2 sm:mb-3">
                Our Ecological Commitment
              </span>
              <h2 className="font-bebas text-3xl sm:text-5xl lg:text-6xl text-white leading-tight">
                Sustainability is at the core of every Agrarian solution
              </h2>
              <p className="mt-4 sm:mt-6 text-sm sm:text-base text-[#E8E0D0] leading-relaxed font-sans">
                By integrating biological crop nutrients and targeted bio-actives,
                we reduce overall chemical load by up to 60%, safeguarding
                vital groundwater tables and preserving pollinator colonies.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {[
                { title: "Zero Residue", desc: "Safe for food and exports" },
                { title: "Soil Microbial Boost", desc: "Active mycorrhizal life" },
                { title: "Non-Toxic Runoff", desc: "Protects local water bodies" },
                { title: "Carbon Sequestering", desc: "Enhanced root soil biomass" },
              ].map((s, idx) => (
                <div
                  key={idx}
                  className="bg-[#163A24] border border-[#2D6A3F]/50 rounded-xl p-4 sm:p-5"
                >
                  <h4 className="font-bebas text-lg sm:text-xl text-[#F5B800]">
                    {s.title}
                  </h4>
                  <p className="text-xs text-[#E8E0D0] mt-1 font-sans">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. CTA SECTION */}
      <CTASection />

      {/* 6. FOOTER */}
      <Footer />
    </main>
  );
}
