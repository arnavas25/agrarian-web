"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import ProductCard from "@/components/ProductCard";

type Product = {
  id: string;
  name: string;
  slug: string;
  type: "Biological" | "Chemical";
  category: "Soil Health" | "Plant Health" | "Plant Fertility" | "Plant Protection";
  subtitle: string;
  image: string;
};

const allProducts: Product[] = [
  {
    id: "1",
    name: "Beauver",
    slug: "beauver",
    type: "Biological",
    category: "Plant Protection",
    subtitle: "Bio Insecticide",
    image: "/assets/3f9cf438-be27-4744-890a-f18f4338f356.webp",
  },
  {
    id: "2",
    name: "Bravo",
    slug: "bravo",
    type: "Chemical",
    category: "Plant Protection",
    subtitle: "Control BPH & Whiteflies",
    image: "/assets/04762940-c464-436a-b75c-147bd55c96f7.webp",
  },
  {
    id: "3",
    name: "Crobia",
    slug: "crobia",
    type: "Biological",
    category: "Soil Health",
    subtitle: "Biological Soil Amendment",
    image: "/assets/13c994c8-d703-4789-b76a-736d8ee22c21.webp",
  },
  {
    id: "4",
    name: "Beauver Max",
    slug: "beauver",
    type: "Biological",
    category: "Plant Health",
    subtitle: "Bio Insecticide Concentrated",
    image: "/assets/3f9cf438-be27-4744-890a-f18f4338f356.webp",
  },
  {
    id: "5",
    name: "Bravo Ultra",
    slug: "bravo",
    type: "Chemical",
    category: "Plant Protection",
    subtitle: "Broad Spectrum Protectant",
    image: "/assets/04762940-c464-436a-b75c-147bd55c96f7.webp",
  },
  {
    id: "6",
    name: "Crobia Granules",
    slug: "crobia",
    type: "Biological",
    category: "Plant Fertility",
    subtitle: "Slow-Release Soil Enrichment",
    image: "/assets/13c994c8-d703-4789-b76a-736d8ee22c21.webp",
  },
  {
    id: "7",
    name: "Beauver Shield",
    slug: "beauver",
    type: "Biological",
    category: "Plant Protection",
    subtitle: "Targeted Pest Defense",
    image: "/assets/3f9cf438-be27-4744-890a-f18f4338f356.webp",
  },
  {
    id: "8",
    name: "Bravo Systemic",
    slug: "bravo",
    type: "Chemical",
    category: "Plant Health",
    subtitle: "Targeted Crop Shield",
    image: "/assets/04762940-c464-436a-b75c-147bd55c96f7.webp",
  },
  {
    id: "9",
    name: "Crobia Liquid",
    slug: "crobia",
    type: "Biological",
    category: "Soil Health",
    subtitle: "Drip Irrigation Inoculant",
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
      {/* 1. HERO BANNER (Exact Figma Apple Branch Photo + EXPLORE OUR SOLUTIONS) */}
      <section className="relative w-full h-[360px] sm:h-[460px] lg:h-[520px] flex items-end bg-[#0A1910] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src="/assets/00086ba3-375f-4410-82f8-cdb0dbf1e82a.webp"
            alt="Explore Our Solutions"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/20" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/45" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1440px] w-full px-5 sm:px-10 lg:px-[120px] pb-10 sm:pb-14">
          <h1 className="font-bebas text-4xl sm:text-6xl lg:text-[72px] text-white tracking-tight leading-none uppercase">
            EXPLORE OUR <span className="text-[#FFC000]">SOLUTIONS</span>
          </h1>
        </div>
      </section>

      {/* 2. FILTER BAR (Exact Figma Left Category Pills + Right Dark Toggle) */}
      <section className="w-full py-8 sm:py-10 px-5 sm:px-10 lg:px-[120px] bg-[#F7F5F0]">
        <div className="mx-auto max-w-[1440px] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          {/* Category Pills */}
          <div className="flex items-center gap-2.5 overflow-x-auto pb-1 lg:pb-0 w-full lg:w-auto scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`whitespace-nowrap px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-medium border transition-colors touch-manipulation font-sans ${
                  selectedCategory === cat
                    ? "bg-[#FFC000] border-[#FFC000] text-[#0F2318] font-semibold shadow-sm"
                    : "bg-white border-[#9EA6B1]/60 text-[#0F2318] hover:border-[#204d39]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Right Dark Pill Toggle */}
          <div className="inline-flex items-center bg-[#0F2318] p-1 rounded-full shrink-0">
            {(["All", "Biological", "Chemical"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setSelectedType(t)}
                className={`px-4 sm:px-5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors touch-manipulation font-sans ${
                  selectedType === t
                    ? "bg-white text-[#0F2318] font-semibold"
                    : "text-white hover:text-[#FFC000]"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PRODUCTS GRID */}
      <section className="w-full pb-16 sm:pb-24 px-5 sm:px-10 lg:px-[120px]">
        <div className="mx-auto max-w-[1440px]">
          <p className="text-sm italic text-[#4A525C] mb-6 font-sans">
            {filteredProducts.length} Products
          </p>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-[#DCDFE3]">
              <h3 className="font-bebas text-2xl text-[#0F2318]">
                No products match your active filter
              </h3>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setSelectedType("All");
                }}
                className="mt-4 px-6 py-2.5 bg-[#0F2318] text-white rounded-full text-sm font-medium"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredProducts.map((p) => (
                <ProductCard
                  key={p.id}
                  name={p.name}
                  slug={p.slug}
                  type={p.type}
                  subtitle={p.subtitle}
                  image={p.image}
                />
              ))}
            </div>
          )}

          <div className="mt-12 text-center">
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 bg-[#0F2318] hover:bg-[#163A24] text-white text-sm sm:text-base font-medium px-10 py-3.5 rounded-full transition-colors shadow-md font-sans"
            >
              <span>Explore All</span>
              <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </main>
  );
}
