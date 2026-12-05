"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";

type Product = {
  id: string;
  name: string;
  slug: string;
  type: "Biological" | "Chemical";
  category: string;
  subtitle: string;
  desc: string;
  image: string;
};

const productsList: Product[] = [
  {
    id: "1",
    name: "Beauver",
    slug: "beauver",
    type: "Biological",
    category: "Bio Insecticide",
    subtitle: "Bio Insecticide",
    desc: "Beneficial entomopathogenic fungi controlling sucking pests and caterpillars safely.",
    image: "/assets/3f9cf438-be27-4744-890a-f18f4338f356.webp",
  },
  {
    id: "2",
    name: "Bravo",
    slug: "bravo",
    type: "Chemical",
    category: "Pest Management",
    subtitle: "Control BPH & Whiteflies",
    desc: "Rapid knockdown formulation engineered for pest resistance breaking in paddy and cotton.",
    image: "/assets/04762940-c464-436a-b75c-147bd55c96f7.webp",
  },
  {
    id: "3",
    name: "Crobia",
    slug: "crobia",
    type: "Biological",
    category: "Soil Health",
    subtitle: "Biological Soil Amendment",
    desc: "Multi-strain bacterial inoculant improving nutrient uptake and organic matter decomposition.",
    image: "/assets/13c994c8-d703-4789-b76a-736d8ee22c21.webp",
  },
  {
    id: "4",
    name: "Beauver Granules",
    slug: "beauver",
    type: "Biological",
    category: "Bio Insecticide",
    subtitle: "Soil Grubs & Termite Control",
    desc: "Soil applied biological granules guarding the root zone against subterranean grubs.",
    image: "/assets/3f9cf438-be27-4744-890a-f18f4338f356.webp",
  },
  {
    id: "5",
    name: "Bravo Super",
    slug: "bravo",
    type: "Chemical",
    category: "Pest Management",
    subtitle: "Broad Spectrum Protectant",
    desc: "High-grade suspension concentrate for targeted foliage pest elimination.",
    image: "/assets/04762940-c464-436a-b75c-147bd55c96f7.webp",
  },
  {
    id: "6",
    name: "Crobia BioNPK",
    slug: "crobia",
    type: "Biological",
    category: "Bio-Fertilizer",
    subtitle: "Complete Microbial Nutrition",
    desc: "Consortium of nitrogen-fixing, phosphorus-solubilizing, and potash-mobilizing bacteria.",
    image: "/assets/13c994c8-d703-4789-b76a-736d8ee22c21.webp",
  },
  {
    id: "7",
    name: "Beauver Ultra",
    slug: "beauver",
    type: "Biological",
    category: "Bio Insecticide",
    subtitle: "High Spore Density",
    desc: "Concentrated liquid formulation designed for mechanized aerial or tractor spraying.",
    image: "/assets/3f9cf438-be27-4744-890a-f18f4338f356.webp",
  },
  {
    id: "8",
    name: "Bravo Shield",
    slug: "bravo",
    type: "Chemical",
    category: "Pest Management",
    subtitle: "Translaminar Defense",
    desc: "Protects leaf undersides and dense canopy interiors where pests shelter.",
    image: "/assets/04762940-c464-436a-b75c-147bd55c96f7.webp",
  },
  {
    id: "9",
    name: "Crobia Myco",
    slug: "crobia",
    type: "Biological",
    category: "Soil Health",
    subtitle: "Endomycorrhizal Fungi",
    desc: "Expands root absorption surface area by up to 700% for extreme drought resilience.",
    image: "/assets/13c994c8-d703-4789-b76a-736d8ee22c21.webp",
  },
  {
    id: "10",
    name: "Agrarian Starter",
    slug: "crobia",
    type: "Biological",
    category: "Plant Fertility",
    subtitle: "Seed Treatment Inoculant",
    desc: "Coating microbes that jumpstart germination and provide early seedling vigor.",
    image: "/assets/3f9cf438-be27-4744-890a-f18f4338f356.webp",
  },
];

export default function ProductsCatalogPage() {
  const [filterType, setFilterType] = useState<"All" | "Biological" | "Chemical">("All");

  const filtered = productsList.filter(
    (p) => filterType === "All" || p.type === filterType
  );

  return (
    <main className="w-full bg-[#F7F5F0] overflow-x-hidden">
      {/* 1. CATALOG HEADER */}
      <section className="w-full bg-[#0F2318] text-white pt-12 sm:pt-16 pb-14 sm:pb-20 px-5 sm:px-12 lg:px-[120px]">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6">
            <div>
              <span className="font-bebas text-xs sm:text-base tracking-widest text-[#F5B800] uppercase block mb-2 sm:mb-3">
                Full Product Range
              </span>
              <h1 className="font-bebas text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-white tracking-tight leading-none">
                Explore All
              </h1>
              <p className="mt-3 sm:mt-4 text-sm sm:text-lg text-[#E8E0D0] max-w-xl">
                Certified biological inputs and scientific agrochemicals engineered
                to protect yields and restore soil biodiversity.
              </p>
            </div>

            <div className="flex items-center gap-3 sm:gap-4 bg-[#163A24] border border-[#2D6A3F]/50 px-5 sm:px-6 py-2.5 sm:py-3 rounded-2xl">
              <span className="font-bebas text-3xl sm:text-4xl text-[#F5B800]">
                {filtered.length}
              </span>
              <span className="text-[11px] sm:text-xs uppercase tracking-wider font-semibold text-[#E8E0D0]">
                Products <br />
                Available
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FILTER CONTROLS BAR */}
      <section className="sticky top-[64px] sm:top-[80px] z-30 w-full bg-white/95 border-b border-[#DCDFE3] py-3 sm:py-4 px-4 sm:px-12 lg:px-[120px]">
        <div className="mx-auto max-w-[1440px] flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto scrollbar-none">
            <span className="text-xs font-semibold uppercase text-[#737F8F] shrink-0">
              Filter:
            </span>
            {(["All", "Biological", "Chemical"] as const).map((type) => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`px-4 sm:px-5 py-1.5 sm:py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap ${
                  filterType === type
                    ? "bg-[#204d39] text-white shadow-sm"
                    : "bg-[#F7F5F0] text-[#4A525C] hover:bg-[#EFF1F3]"
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <span className="text-xs text-[#737F8F] hidden sm:block">
            Showing all certified formulas
          </span>
        </div>
      </section>

      {/* 3. PRODUCT CARDS GRID */}
      <section className="w-full py-12 sm:py-20 px-4 sm:px-12 lg:px-[120px]">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-5 sm:p-8 border border-[#DCDFE3] flex flex-col justify-between hover:shadow-xl hover:border-[#204d39]/40 transition-all duration-300 group"
              >
                <div>
                  {/* Badges */}
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className={`text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider ${
                        item.type === "Biological"
                          ? "bg-[#EBF5EE] text-[#204d39]"
                          : "bg-[#FFF4E5] text-[#B76E00]"
                      }`}
                    >
                      {item.type}
                    </span>
                    <span className="text-xs text-[#737F8F] font-medium">
                      {item.category}
                    </span>
                  </div>

                  {/* Image */}
                  <div className="relative w-full h-56 flex items-center justify-center my-4 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  {/* Info */}
                  <h3 className="font-bebas text-3xl text-[#0F2318] mt-4">
                    {item.name}
                  </h3>
                  <p className="text-sm font-medium text-[#737F8F]">
                    {item.subtitle}
                  </p>
                  <p className="text-xs text-[#4A525C] mt-2 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                {/* Explore button */}
                <div className="mt-6 pt-4 border-t border-gray-100">
                  <Link
                    href={`/products/${item.slug}`}
                    className="w-full inline-flex items-center justify-center bg-[#204d39] hover:bg-[#163a24] text-white text-sm font-medium py-3 rounded-full transition-colors group-hover:bg-[#0F2318]"
                  >
                    <span>Explore Product</span>
                    <span className="ml-2 group-hover:translate-x-1 transition-transform">
                      →
                    </span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CTA */}
      <CTASection />

      {/* 5. FOOTER */}
      <Footer />
    </main>
  );
}
