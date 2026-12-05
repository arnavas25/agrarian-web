"use client";

import { useState } from "react";
import Link from "next/link";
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

const productsList: Product[] = [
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
    name: "Beauver Granules",
    slug: "beauver",
    type: "Biological",
    category: "Plant Protection",
    subtitle: "Soil Grubs & Termite Control",
    image: "/assets/3f9cf438-be27-4744-890a-f18f4338f356.webp",
  },
  {
    id: "5",
    name: "Bravo Super",
    slug: "bravo",
    type: "Chemical",
    category: "Plant Protection",
    subtitle: "Broad Spectrum Protectant",
    image: "/assets/04762940-c464-436a-b75c-147bd55c96f7.webp",
  },
  {
    id: "6",
    name: "Crobia BioNPK",
    slug: "crobia",
    type: "Biological",
    category: "Plant Fertility",
    subtitle: "Complete Microbial Nutrition",
    image: "/assets/13c994c8-d703-4789-b76a-736d8ee22c21.webp",
  },
  {
    id: "7",
    name: "Beauver Ultra",
    slug: "beauver",
    type: "Biological",
    category: "Plant Health",
    subtitle: "High Spore Density",
    image: "/assets/3f9cf438-be27-4744-890a-f18f4338f356.webp",
  },
  {
    id: "8",
    name: "Bravo Shield",
    slug: "bravo",
    type: "Chemical",
    category: "Plant Health",
    subtitle: "Translaminar Defense",
    image: "/assets/04762940-c464-436a-b75c-147bd55c96f7.webp",
  },
  {
    id: "9",
    name: "Crobia Myco",
    slug: "crobia",
    type: "Biological",
    category: "Soil Health",
    subtitle: "Endomycorrhizal Fungi",
    image: "/assets/13c994c8-d703-4789-b76a-736d8ee22c21.webp",
  },
  {
    id: "10",
    name: "Agrarian Starter",
    slug: "crobia",
    type: "Biological",
    category: "Plant Fertility",
    subtitle: "Seed Treatment Inoculant",
    image: "/assets/3f9cf438-be27-4744-890a-f18f4338f356.webp",
  },
];

const categories = [
  "All",
  "Soil Health",
  "Plant Health",
  "Plant Fertility",
  "Plant Protection",
] as const;

export default function ProductsCatalogPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [filterType, setFilterType] = useState<"All" | "Biological" | "Chemical">("All");

  const filtered = productsList.filter((p) => {
    const matchesCat =
      selectedCategory === "All" || p.category === selectedCategory;
    const matchesType = filterType === "All" || p.type === filterType;
    return matchesCat && matchesType;
  });

  return (
    <main className="w-full bg-[#F7F5F0] overflow-x-hidden">
      {/* 1. FILTER CONTROLS BAR (Clean Top Start matching Figma Node 2856:2383) */}
      <section className="w-full pt-8 sm:pt-12 pb-6 sm:pb-8 px-5 sm:px-10 lg:px-[120px] bg-[#F7F5F0]">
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
            {(["All", "Biological", "Chemical"] as const).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setFilterType(type)}
                className={`px-4 sm:px-5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors touch-manipulation font-sans ${
                  filterType === type
                    ? "bg-white text-[#0F2318] font-semibold"
                    : "text-white hover:text-[#FFC000]"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. PRODUCT CATALOG GRID */}
      <section className="w-full pb-16 sm:pb-24 px-5 sm:px-10 lg:px-[120px]">
        <div className="mx-auto max-w-[1440px]">
          <p className="text-sm italic text-[#4A525C] mb-6 font-sans">
            {filtered.length} Products
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filtered.map((item) => (
              <ProductCard
                key={item.id}
                name={item.name}
                slug={item.slug}
                type={item.type}
                subtitle={item.subtitle}
                image={item.image}
              />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/solutions"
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
