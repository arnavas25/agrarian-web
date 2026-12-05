"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import ProductCard from "@/components/ProductCard";

const testimonials = [
  {
    id: 1,
    quote:
      "Since switching to Agrarian's bio solutions, my soil is healthier, my yields are better, and I no longer worry about residue on my produce. It has truly changed how I farm.",
    author: "Jeevan Singh",
    location: "Mansa, Punjab · Paddy 10 Acres",
    image: "/assets/36bdd50f-11ef-4fd4-b23c-d8c7846fab3b.webp",
  },
  {
    id: 2,
    quote:
      "Agrarian's products reduced pest problems without damaging my soil. My farming costs have gone down, and the crops look stronger and healthier than before.",
    author: "Ramesh Naik",
    location: "Raipur, Chhattisgarh · Paddy & Vegetables",
    image: "/assets/8e5a215a-e019-4fc3-a2f6-3adff9fad4be.webp",
  },
  {
    id: 3,
    quote:
      "Switching to bio-based farming helped improve both soil and water retention on my farm. I feel safer working in the fields, and buyers are happier with the produce quality.",
    author: "Prakash Behera",
    location: "Jaleswar, Odisha · Wheat & Mustard",
    image: "/assets/e2b438b1-67be-4be0-a44a-02d217108ca3.webp",
  },
];

const solutionCards = [
  {
    title: "Soil Health",
    desc: "Sustainable fertility for generations of farmers.",
    image: "/assets/295e6eaa-544e-484d-8156-7afa1f8178b7.webp",
  },
  {
    title: "Plant Health",
    desc: "Strengthening natural defense systems",
    image: "/assets/9a630eae-792a-4025-b784-bdb3d19727a6.webp",
  },
  {
    title: "Plant Fertility",
    desc: "Enhancing metabolic activity and robust development.",
    image: "/assets/2d0409d4-2122-4b70-9b43-7b523a1532e7.webp",
  },
  {
    title: "Plant Protection",
    desc: "Eco-friendly biological solutions for pest and disease management.",
    image: "/assets/ff89fe62-d1c0-455a-82f5-82936560c6c5.webp",
  },
];

const financePerks = [
  "No Collateral Required",
  "Approval in 4 Hours",
  "Paperless / E-KYC",
  "Kisan Credit Card",
  "Crop Insurance",
  "Peak Season 2X Limit",
];

export default function Home() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const currentStory = testimonials[activeTestimonial];

  return (
    <main className="w-full bg-[#F7F5F0] overflow-x-hidden">
      {/* 1. HERO SECTION (Exact Figma Layout & Typography) */}
      <section className="relative w-full min-h-[460px] xs:min-h-[500px] sm:min-h-[680px] lg:h-[820px] flex items-center bg-[#081500] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src="/assets/f1e202d5-ae92-48d8-9105-98bf8cf26d5b.webp"
            alt="Agrarian Sustainable Agriculture Hero"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[55%_20%] sm:object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/65 to-black/15 sm:from-black/80 sm:via-black/40 sm:to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071400]/85 via-transparent to-black/20 sm:from-[#071400]/65 sm:via-transparent sm:to-transparent" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 mx-auto max-w-[1440px] w-full px-5 sm:px-10 lg:px-12 xl:px-[120px] flex flex-col justify-center py-10 sm:py-0">
          <div className="max-w-[320px] xs:max-w-md sm:max-w-xl lg:max-w-3xl">
            <h1 className="font-bebas tracking-tight text-white leading-[0.95] text-[42px] xs:text-[48px] sm:text-6xl md:text-7xl lg:text-[88px] xl:text-[96px] flex flex-col uppercase">
              <span className="block text-white drop-shadow-md">Sustainable</span>
              <span className="block drop-shadow-md">
                <span className="text-white">crop </span>
                <span className="text-[#E0B015]">solutions</span>
              </span>
              <span className="block text-white drop-shadow-md">
                for a safer world
              </span>
            </h1>

            <div className="mt-6 sm:mt-10 flex items-center">
              <Link
                href="/products"
                className="inline-flex items-center justify-center bg-white hover:bg-[#FFC000] text-[#0F2318] font-bold text-sm sm:text-base h-[46px] sm:h-[52px] px-8 sm:px-10 rounded-full transition-colors shadow-xl whitespace-nowrap font-sans"
              >
                Explore Our Products
              </Link>
            </div>
          </div>
        </div>

        {/* Social Bar (left side on desktop) */}
        <div className="hidden xl:flex flex-col items-center gap-3 absolute left-6 bottom-16 z-20">
          <Link
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="w-9 h-9 rounded-full border border-white/25 bg-black/25 flex items-center justify-center hover:border-[#F5B800] transition-colors"
          >
            <Image
              src="/assets/f0137032-dd19-43f2-bff5-f9c2b84331b8.svg"
              alt="Instagram"
              width={16}
              height={16}
            />
          </Link>
          <Link
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="w-9 h-9 rounded-full border border-white/25 bg-black/25 flex items-center justify-center hover:border-[#F5B800] transition-colors"
          >
            <Image
              src="/assets/897a9038-75ce-4ab3-b9b9-9d2a3384b2e7.svg"
              alt="Facebook"
              width={16}
              height={16}
            />
          </Link>
          <Link
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            className="w-9 h-9 rounded-full border border-white/25 bg-black/25 flex items-center justify-center hover:border-[#F5B800] transition-colors"
          >
            <Image
              src="/assets/5dee86a7-ad37-47b5-a276-2e23dda63c9c.svg"
              alt="YouTube"
              width={16}
              height={16}
            />
          </Link>
        </div>
      </section>

      {/* 2. GOLD CATEGORY BAR (Exact Figma Yellow Ribbon Node 2643:473) */}
      <section className="w-full bg-[#FFC000] border-y border-[#E0B015]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-10 lg:px-12 xl:px-[120px]">
          <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-[#0F2318]/15 py-3.5 sm:py-4">
            {[
              "BIOPESTICIDES",
              "BIO-FERTILIZERS",
              "HYBRID SEEDS",
              "NATURAL GROWTH PROMOTERS",
            ].map((cat, idx) => (
              <div
                key={idx}
                className="flex items-center justify-center text-center px-2 sm:px-4 py-1"
              >
                <span className="font-bebas text-sm sm:text-xl text-[#0F2318] tracking-wide">
                  {cat}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SUSTAINABLE CROP SOLUTIONS INTRO (Cream Section) */}
      <section className="w-full py-16 sm:py-24 bg-[#F7F5F0]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-12 xl:px-[120px] text-center">
          <h2 className="font-bebas text-3xl sm:text-5xl lg:text-6xl text-[#0F2318] leading-tight uppercase">
            AGRARIAN PROMOTES <br />
            <span className="text-[#70AD47]">SUSTAINABLE CROP</span> SOLUTIONS
          </h2>
          <p className="mt-4 sm:mt-6 text-sm sm:text-lg text-[#4A525C] leading-relaxed max-w-3xl mx-auto font-sans">
            We are leading provider of sustainable agricultural inputs, offering
            innovative biological and chemical solutions to enhance soil health,
            plant health, plant fertility and plant protection
          </p>
        </div>
      </section>

      {/* 3B. STATS DARK GREEN BANNER (Exact Figma Full-Width Dark Band) */}
      <section className="w-full bg-[#0F2318] py-10 sm:py-14">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-12 xl:px-[120px]">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-10 items-center">
            {[
              { num: "3,000+", labelTop: "Distribution", labelBottom: "Partners" },
              { num: "50,000+", labelTop: "Retail", labelBottom: "Touchpoints" },
              { num: "50M+", labelTop: "Farmers", labelBottom: "Impacted" },
            ].map((stat, idx) => (
              <div
                key={idx}
                className="flex items-center justify-center gap-3 sm:gap-4"
              >
                <span className="font-bebas text-4xl sm:text-5xl lg:text-6xl text-[#FFC000] leading-none">
                  {stat.num}
                </span>
                <div className="flex flex-col text-left text-xs sm:text-sm text-[#E8E0D0] leading-tight font-sans">
                  <span>{stat.labelTop}</span>
                  <span>{stat.labelBottom}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. AGRARIAN SOLUTIONS (Cream Section with 4 Photo Cards matching Figma) */}
      <section className="w-full py-16 sm:py-24 bg-[#F7F5F0]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-12 xl:px-[120px]">
          <h2 className="font-bebas text-3xl sm:text-5xl text-[#0F2318] uppercase mb-8 sm:mb-10">
            AGRARIAN <span className="text-[#70AD47]">SOLUTIONS</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {solutionCards.map((card, i) => (
              <Link
                key={i}
                href="/solutions"
                className="bg-white border border-[#DCDFE3] rounded-2xl overflow-hidden flex flex-col justify-between hover:shadow-xl hover:border-[#204d39]/40 transition-all duration-300 group"
              >
                <div>
                  <div className="relative w-full h-44 sm:h-48 overflow-hidden bg-gray-100">
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5 sm:p-6 pb-2">
                    <h3 className="text-xl sm:text-2xl font-semibold text-[#0F2318] font-sans">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#4A525C] leading-relaxed font-sans">
                      {card.desc}
                    </p>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 pt-3 flex justify-end">
                  <span className="w-9 h-9 rounded-full bg-[#0F2318] group-hover:bg-[#204d39] text-white flex items-center justify-center text-sm transition-colors">
                    ↗
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. AGRARIAN PRODUCTS (3 Cards + Centered Explore All Pill matching Figma) */}
      <section className="w-full py-14 sm:py-20 bg-[#F7F5F0] border-t border-[#DCDFE3]/60">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-12 xl:px-[120px]">
          <h2 className="font-bebas text-3xl sm:text-5xl text-[#0F2318] uppercase mb-8 sm:mb-10">
            AGRARIAN <span className="text-[#70AD47]">PRODUCTS</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            <ProductCard
              name="Beauver"
              slug="beauver"
              type="Biological"
              subtitle="Bio Insecticide"
              image="/assets/3f9cf438-be27-4744-890a-f18f4338f356.webp"
            />
            <ProductCard
              name="Bravo"
              slug="bravo"
              type="Chemical"
              subtitle="Control BPH & Whiteflies"
              image="/assets/04762940-c464-436a-b75c-147bd55c96f7.webp"
            />
            <ProductCard
              name="Crobia"
              slug="crobia"
              type="Biological"
              subtitle="Biological Soil Amendment"
              image="/assets/13c994c8-d703-4789-b76a-736d8ee22c21.webp"
            />
          </div>

          <div className="mt-10 sm:mt-12 text-center">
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

      {/* 6. AGRI FINANCE FOR DEALERS (Dark Soil BG, 2x3 Feature Pills, 2 Gold KPIs matching Figma) */}
      <section id="agri-finance" className="relative w-full py-16 sm:py-24 bg-[#0A1910] text-white overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src="/assets/0ab4a0c9-a71c-4f38-ac99-17dce9f7a904.webp"
            alt="Agriculture Finance"
            fill
            sizes="100vw"
            className="object-cover object-center opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A1910] via-[#0A1910]/90 to-[#0A1910]/65" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-12 xl:px-[120px]">
          <div className="max-w-2xl">
            <h2 className="font-bebas text-3xl sm:text-5xl text-white uppercase">
              AGRI <span className="text-[#FFC000]">FINANCE</span> FOR DEALERS
            </h2>
            <p className="mt-3 sm:mt-4 text-sm sm:text-base text-[#E8E0D0] leading-relaxed font-sans">
              Agrarian dares to bring industry-unique financial support for the
              entire channel — extending organised credit to dealers who have
              historically relied on local money lenders.
            </p>
          </div>

          {/* 2x3 Pill List matching Figma */}
          <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 max-w-2xl">
            {financePerks.map((perk, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 border border-white/20 bg-white/5 rounded-lg px-4 py-3 text-xs sm:text-sm text-white font-sans"
              >
                <span className="text-[#FFC000] font-bold">✦</span>
                <span>{perk}</span>
              </div>
            ))}
          </div>

          {/* 2 Large Gold KPIs at Bottom matching Figma */}
          <div className="mt-10 sm:mt-12 flex flex-wrap items-center gap-8 sm:gap-16">
            <div className="flex items-center gap-3">
              <span className="font-bebas text-4xl sm:text-6xl text-[#FFC000] leading-none">
                50%
              </span>
              <div className="flex flex-col text-xs uppercase tracking-wider text-[#E8E0D0] font-sans">
                <span>Lower</span>
                <span>Interest Rate</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="font-bebas text-4xl sm:text-6xl text-[#FFC000] leading-none">
                48H
              </span>
              <div className="flex flex-col text-xs uppercase tracking-wider text-[#E8E0D0] font-sans">
                <span>Loan</span>
                <span>Disbursement</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. GROWERS STORIES (Dark Green Split Card: Photo Left, Quote Right matching Figma) */}
      <section className="w-full py-16 sm:py-24 bg-[#F7F5F0]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-12 xl:px-[120px]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10 gap-4">
            <h2 className="font-bebas text-3xl sm:text-5xl text-[#0F2318] uppercase">
              GROWERS <span className="text-[#70AD47]">STORIES</span>
            </h2>

            <div className="flex items-center gap-2">
              {testimonials.map((t, idx) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTestimonial(idx)}
                  aria-label={`Story by ${t.author}`}
                  className={`h-2 rounded-full transition-all touch-manipulation ${
                    activeTestimonial === idx
                      ? "w-8 bg-[#204d39]"
                      : "w-2.5 bg-[#C1C6CD] hover:bg-[#737F8F]"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="bg-[#0F2318] rounded-2xl overflow-hidden shadow-xl grid grid-cols-1 lg:grid-cols-12">
            {/* Left Photo */}
            <div className="lg:col-span-5 relative min-h-[240px] sm:min-h-[320px] bg-[#163A24]">
              <Image
                src={currentStory.image}
                alt={currentStory.author}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-center"
              />
            </div>

            {/* Right Quote */}
            <div className="lg:col-span-7 p-6 sm:p-10 lg:p-14 flex flex-col justify-between text-white">
              <div>
                <span className="font-serif text-4xl sm:text-5xl text-[#70AD47] leading-none block mb-3">
                  “
                </span>
                <blockquote className="text-base sm:text-xl lg:text-2xl text-[#E8E0D0] leading-relaxed font-sans">
                  {currentStory.quote}
                </blockquote>
              </div>

              <div className="mt-8 pt-5 border-t border-white/10 flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold text-white font-sans">
                    {currentStory.author}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#9EA6B1] font-sans mt-0.5">
                    {currentStory.location}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {testimonials.map((t, idx) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setActiveTestimonial(idx)}
                      className={`h-1.5 rounded-full transition-all touch-manipulation ${
                        activeTestimonial === idx
                          ? "w-7 bg-[#FFC000]"
                          : "w-3 bg-white/25 hover:bg-white/50"
                      }`}
                      aria-label={`View story ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CTA SECTION */}
      <CTASection />

      {/* 9. FOOTER */}
      <Footer />
    </main>
  );
}
