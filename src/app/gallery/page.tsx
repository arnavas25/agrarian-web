"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";

type GalleryItem = {
  id: string;
  title: string;
  location: string;
  category: "Fields" | "Farmers" | "Products" | "Events" | "Videos";
  image: string;
};

const galleryItems: GalleryItem[] = [
  {
    id: "1",
    title: "Zero Residue Paddy Fields",
    location: "Haryana, India",
    category: "Fields",
    image: "/assets/2c31534d-dd21-4d1c-9cec-5447eb00062c.webp",
  },
  {
    id: "2",
    title: "Farmers Adopting Biopesticides",
    location: "Punjab, India",
    category: "Farmers",
    image: "/assets/f781069e-8cb8-4649-8aee-60aae5126251.webp",
  },
  {
    id: "3",
    title: "Natural Crop Growth",
    location: "Bio-Fertilizer Field Trial",
    category: "Products",
    image: "/assets/9a630eae-792a-4025-b784-bdb3d19727a6.webp",
  },
  {
    id: "4",
    title: "Sustainable Wheat Cultivation",
    location: "Rajasthan, India",
    category: "Fields",
    image: "/assets/295e6eaa-544e-484d-8156-7afa1f8178b7.webp",
  },
  {
    id: "5",
    title: "Farmer Training Day",
    location: "Agrarian Field Outreach",
    category: "Events",
    image: "/assets/2d0409d4-2122-4b70-9b43-7b523a1532e7.webp",
  },
  {
    id: "6",
    title: "High-Yield Hybrid Seeds",
    location: "Maharashtra Trial Plot",
    category: "Products",
    image: "/assets/769c747b-9089-4022-8419-d0c33bb11dcd.webp",
  },
  {
    id: "7",
    title: "Soil Health Regeneration",
    location: "Active Bio Microbes Trial",
    category: "Fields",
    image: "/assets/8e5a215a-e019-4fc3-a2f6-3adff9fad4be.webp",
  },
  {
    id: "8",
    title: "Vegetable Garden Bio Trial",
    location: "Zero Residue Tomatoes",
    category: "Products",
    image: "/assets/a125763c-6891-422d-91fc-9773a0c96162.webp",
  },
  {
    id: "9",
    title: "Farm Workers Health & Safety",
    location: "Safe Organic Spraying",
    category: "Farmers",
    image: "/assets/0120f110-89a9-4280-81ba-dc981192c5db.webp",
  },
  {
    id: "10",
    title: "Drone Sprayer Demonstration",
    location: "Precision Bio Application",
    category: "Videos",
    image: "/assets/36bdd50f-11ef-4fd4-b23c-d8c7846fab3b.webp",
  },
  {
    id: "11",
    title: "Farmer Success Story",
    location: "Paddy 10 Acres Yield Leap",
    category: "Farmers",
    image: "/assets/c6eff2fb-4f69-4fe9-a947-85f21e5bc645.webp",
  },
  {
    id: "12",
    title: "Agrarian Regional Training Session",
    location: "Dealer & Farmer Workshop",
    category: "Events",
    image: "/assets/beed8c8b-68c1-4240-9d66-6521d6ab2676.webp",
  },
];

const categories = ["All", "Fields", "Farmers", "Products", "Events", "Videos"] as const;

export default function GalleryPage() {
  const [activeTab, setActiveTab] = useState<string>("All");

  const filteredItems = galleryItems.filter(
    (item) => activeTab === "All" || item.category === activeTab
  );

  return (
    <main className="w-full bg-[#F7F5F0] overflow-x-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative w-full h-[380px] sm:h-[480px] lg:h-[540px] flex items-end bg-[#0A1910] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src="/assets/00086ba3-375f-4410-82f8-cdb0dbf1e82a.webp"
            alt="Gallery Header Apple Branch"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1200px] w-full px-5 sm:px-10 pb-10 sm:pb-16">
          <h1 className="font-bebas text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-white tracking-tight leading-none">
            OUR <span className="text-[#F5B800]">GALLERY</span>
          </h1>
          <p className="mt-3 sm:mt-4 text-sm sm:text-lg text-white/90 max-w-xl font-light font-sans">
            Capturing transformative moments from agricultural fields, farmer training workshops, and bio-trial demonstrations across India.
          </p>
        </div>
      </section>

      {/* 2. FILTER TABS BAR */}
      <section className="sticky top-[64px] sm:top-[80px] z-30 w-full bg-white/95 border-b border-[#DCDFE3] py-3 sm:py-4 px-4 sm:px-10 shadow-sm">
        <div className="mx-auto max-w-[1200px] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-none w-full sm:w-auto">
            {categories.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`whitespace-nowrap px-4 sm:px-5 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all font-sans ${
                  activeTab === tab
                    ? "bg-[#204d39] text-white shadow"
                    : "bg-[#F7F5F0] text-[#4A525C] hover:bg-[#EFF1F3] hover:text-[#0F2318]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <span className="text-xs font-semibold px-3 py-1 bg-[#F8F4ED] text-[#204d39] rounded-full border border-[#DCDFE3] whitespace-nowrap hidden sm:inline-block font-sans">
            {filteredItems.length} Photographs
          </span>
        </div>
      </section>

      {/* 3. GALLERY PHOTO GRID (Exact Figma Hover Gradient & Badges) */}
      <section className="w-full py-12 sm:py-20 px-4 sm:px-10">
        <div className="mx-auto max-w-[1200px]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="relative bg-white rounded-[14px] overflow-hidden border border-[#DCDFE3] shadow-sm hover:shadow-xl transition-all duration-300 group h-[260px] sm:h-[300px]"
              >
                {/* Background Image */}
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Top Badge matching Figma Node I2856:1948;2812:458 */}
                <div className="absolute top-3.5 left-3.5 z-20">
                  <span className="bg-[#f5c518] text-[#1a3a2a] text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-[16px] shadow-sm font-sans">
                    {item.category}
                  </span>
                </div>

                {/* Bottom Overlay Gradient with Bebas Title & Gold Location */}
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(26,58,42,0.95)] via-[rgba(26,58,42,0.5)] to-transparent flex flex-col justify-end p-4 sm:p-5 text-white z-10 transition-opacity">
                  <h3 className="font-bebas text-xl sm:text-3xl text-white tracking-wide leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-[11px] sm:text-[12px] text-[#f5c518] font-semibold tracking-wider uppercase mt-1 font-sans flex items-center gap-1.5">
                    <svg className="w-3.5 h-3.5 text-[#f5c518]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    {item.location}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FIELD VIDEOS SECTION (Exact Figma Node 2856:1957) */}
      <section className="w-full pb-16 sm:pb-24 px-4 sm:px-10">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-6 sm:mb-8">
            <h2 className="font-bebas text-3xl sm:text-[40px] text-black tracking-wide leading-none">
              <span>{`Field `}</span>
              <span className="text-[#70ad47]">Videos</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
            {/* Featured Video Card (7 cols on lg) */}
            <div className="lg:col-span-7 relative h-[260px] sm:h-[420px] rounded-[16px] overflow-hidden shadow-lg group">
              <Image
                src="/assets/36bdd50f-11ef-4fd4-b23c-d8c7846fab3b.webp"
                alt="Beauver Bio-Insecticide Field Trial"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(26,58,42,0.92)] via-black/40 to-transparent" />

              {/* Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="size-[50px] sm:size-[60px] rounded-full bg-[#f5c518] text-[#1a3a2a] flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                  <svg className="w-5 sm:w-6 h-5 sm:h-6 ml-1 fill-current" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>

              {/* Title & Duration */}
              <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 text-white">
                <span className="text-[11px] sm:text-[12px] text-[#f5c518] font-bold tracking-wider uppercase font-sans">
                  Featured Trial · 14:32 min
                </span>
                <h3 className="font-bebas text-2xl sm:text-4xl text-white mt-1 leading-tight">
                  Beauver Bio-Insecticide Field Trial
                </h3>
              </div>
            </div>

            {/* Video 2 & 3 Column (5 cols on lg) */}
            <div className="lg:col-span-5 flex flex-col gap-5 sm:gap-6">
              {/* Card 2 */}
              <div className="relative h-[180px] sm:h-[195px] rounded-[16px] overflow-hidden shadow-md group">
                <Image
                  src="/assets/c6eff2fb-4f69-4fe9-a947-85f21e5bc645.webp"
                  alt="Farmer Success Story"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(26,58,42,0.92)] via-black/40 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="size-[42px] sm:size-[46px] rounded-full bg-[#f5c518] text-[#1a3a2a] flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                    <svg className="w-4 sm:w-5 h-4 sm:h-5 ml-0.5 fill-current" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
                <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4 text-white">
                  <span className="text-[10px] sm:text-[11px] text-[#f5c518] font-bold tracking-wider uppercase font-sans">
                    8:15 min
                  </span>
                  <h4 className="font-bebas text-lg sm:text-2xl text-white leading-tight">
                    Farmer Success Story - 10 Acres Paddy
                  </h4>
                </div>
              </div>

              {/* Card 3 */}
              <div className="relative h-[180px] sm:h-[195px] rounded-[16px] overflow-hidden shadow-md group">
                <Image
                  src="/assets/beed8c8b-68c1-4240-9d66-6521d6ab2676.webp"
                  alt="Dealer & Farmer Training Workshop"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(26,58,42,0.92)] via-black/40 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="size-[42px] sm:size-[46px] rounded-full bg-[#f5c518] text-[#1a3a2a] flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                    <svg className="w-4 sm:w-5 h-4 sm:h-5 ml-0.5 fill-current" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
                <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4 text-white">
                  <span className="text-[10px] sm:text-[11px] text-[#f5c518] font-bold tracking-wider uppercase font-sans">
                    12:40 min
                  </span>
                  <h4 className="font-bebas text-lg sm:text-2xl text-white leading-tight">
                    Dealer & Farmer Training Workshop
                  </h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. READY TO GO WITH NATURE? CTA BANNER */}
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

      {/* 6. FOOTER */}
      <Footer />
    </main>
  );
}
