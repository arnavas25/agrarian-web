"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";

const testimonials = [
  {
    id: 1,
    quote:
      "Since switching to Agrarian's bio solutions, my soil is healthier, my yields are better, and I no longer worry about residue on my produce. It has truly changed how I farm.",
    author: "Ramesh Naik",
    location: "Raipur, Chhattisgarh · Paddy & Vegetables",
    crop: "Zero Residue Bio-Fertilizer",
  },
  {
    id: 2,
    quote:
      "Agrarian's products reduced pest problems without damaging my soil. My farming costs have gone down, and the crops look stronger and healthier than before.",
    author: "Rajesh Kumar",
    location: "Velora, Odisha · Cotton & Pulses",
    crop: "Beauver Bio-Insecticide",
  },
  {
    id: 3,
    quote:
      "Switching to bio-based farming helped improve both soil and water retention on my farm. I feel safer working in the fields, and buyers are happier with the produce quality.",
    author: "Prakash Behera",
    location: "Jaleswar, Odisha · Wheat & Mustard",
    crop: "Crobia Soil Amendment",
  },
];

export default function Home() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  return (
    <main className="w-full bg-[#F7F5F0] overflow-x-hidden">
      {/* 1. HERO SECTION (Exact Figma Layout & Typography) */}
      <section className="relative w-full min-h-[460px] xs:min-h-[500px] sm:min-h-[680px] lg:h-[864px] flex items-center bg-[#081500] overflow-hidden">
        {/* Background Image & Gradients */}
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src="/assets/f1e202d5-ae92-48d8-9105-98bf8cf26d5b.webp"
            alt="Agrarian Sustainable Agriculture Hero"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[55%_20%] sm:object-center"
          />
          {/* Mobile gradient: strong left-to-right fade so text on left is ultra-crisp while farmer on right shines */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/75 to-black/20 sm:from-black/85 sm:via-black/45 sm:to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071400]/90 via-transparent to-black/25 sm:from-[#071400]/70 sm:via-transparent sm:to-transparent" />
        </div>

        {/* Hero Content (Exact 3-line Bebas Neue typography from Figma) */}
        <div className="relative z-10 mx-auto max-w-[1440px] w-full px-5 sm:px-10 lg:px-12 xl:px-[120px] flex flex-col justify-center py-10 sm:py-0">
          <div className="max-w-[320px] xs:max-w-md sm:max-w-xl lg:max-w-3xl">
            <h1 className="font-bebas tracking-tight text-white leading-[0.95] text-[42px] xs:text-[48px] sm:text-6xl md:text-7xl lg:text-[88px] xl:text-[96px] flex flex-col uppercase">
              <span className="block text-white drop-shadow-md">
                Sustainable
              </span>
              <span className="block drop-shadow-md">
                <span className="text-white">crop </span>
                <span className="text-[#E0B015]">solutions</span>
              </span>
              <span className="block text-white drop-shadow-md">
                for a safer world
              </span>
            </h1>

            {/* White Pill Button - compact auto-width like in Figma Node 2457:51 */}
            <div className="mt-6 sm:mt-12 flex items-center">
              <Link
                href="/products"
                className="inline-flex items-center justify-center bg-white hover:bg-[#F5B800] text-[#0F2318] font-bold text-sm sm:text-base h-[46px] sm:h-[52px] px-8 sm:px-10 rounded-full transition-all duration-200 shadow-xl hover:scale-105 active:scale-95 text-center whitespace-nowrap"
              >
                Explore Our Products
              </Link>
            </div>
          </div>
        </div>

        {/* Social Bar (left side on desktop) */}
        <div className="hidden xl:flex flex-col items-center gap-4 absolute left-8 bottom-16 z-20">
          <Link
            href="https://instagram.com"
            target="_blank"
            className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-[#F5B800] transition-colors"
          >
            <Image
              src="/assets/f0137032-dd19-43f2-bff5-f9c2b84331b8.svg"
              alt="Instagram"
              width={18}
              height={18}
            />
          </Link>
          <Link
            href="https://facebook.com"
            target="_blank"
            className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-[#F5B800] transition-colors"
          >
            <Image
              src="/assets/897a9038-75ce-4ab3-b9b9-9d2a3384b2e7.svg"
              alt="Facebook"
              width={18}
              height={18}
            />
          </Link>
          <Link
            href="https://youtube.com"
            target="_blank"
            className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-[#F5B800] transition-colors"
          >
            <Image
              src="/assets/5dee86a7-ad37-47b5-a276-2e23dda63c9c.svg"
              alt="YouTube"
              width={18}
              height={18}
            />
          </Link>
        </div>
      </section>

      {/* 2. CATEGORY BAR / TICKER (Exact Figma Node 2643:473 & 2639:438) */}
      <section className="w-full max-w-full bg-[#F8F4ED] border-b border-[#DCDFE3] overflow-hidden">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-10 lg:px-12 xl:px-[120px] overflow-hidden">
          {/* Desktop 4-column layout */}
          <div className="hidden sm:grid grid-cols-4 divide-x divide-[#C1C6CD]/40 py-5">
            {[
              "Biopesticides",
              "Bio-Fertilizers",
              "Hybrid Seeds",
              "Natural Growth Promoters",
            ].map((cat, idx) => (
              <div
                key={idx}
                className="flex items-center justify-center text-center px-4"
              >
                <span className="font-bebas text-xl sm:text-2xl text-[#0F2318] tracking-wide whitespace-nowrap">
                  {cat}
                </span>
              </div>
            ))}
          </div>

          {/* Mobile Sleek Pill Strip (No awkward 3-line word wrapping!) */}
          <div className="sm:hidden flex items-center gap-2 overflow-x-auto py-3.5 scrollbar-none w-full max-w-full">
            {[
              "Biopesticides",
              "Bio-Fertilizers",
              "Hybrid Seeds",
              "Natural Growth Promoters",
            ].map((cat, idx) => (
              <span
                key={idx}
                className="shrink-0 font-bebas text-sm text-[#0F2318] bg-white px-4 py-2 rounded-full border border-[#DCDFE3] shadow-xs tracking-wide whitespace-nowrap"
              >
                {cat}
              </span>
            ))}
          </div>
        </div>

        {/* Marquee Ribbon Banner from Figma Node 2639:438 */}
        <div className="w-full max-w-full bg-[#163a24] text-[#F5B800] py-2.5 overflow-hidden border-t border-[#204d39]">
          <div className="flex items-center gap-8 whitespace-nowrap animate-marquee text-xs sm:text-sm font-semibold tracking-wider uppercase font-sans">
            {[1, 2].map((loop) => (
              <div key={loop} className="flex items-center gap-8 shrink-0">
                <span>Biopesticides</span>
                <span className="text-white/60">✦</span>
                <span>Bio-Fertilizers</span>
                <span className="text-white/60">✦</span>
                <span>Hybrid Seeds</span>
                <span className="text-white/60">✦</span>
                <span>Natural Growth Promoters</span>
                <span className="text-white/60">✦</span>
                <span>Soil Health</span>
                <span className="text-white/60">✦</span>
                <span>Plant Protection</span>
                <span className="text-white/60">✦</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SUSTAINABLE CROP SOLUTIONS & STATS (Figma Center Layout) */}
      <section className="w-full py-16 sm:py-20 lg:py-28 bg-[#F7F5F0]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-12 xl:px-[120px]">
          {/* Centered Heading */}
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="font-bebas text-3xl sm:text-5xl lg:text-6xl text-[#0F2318] leading-tight">
              Agrarian promotes <br />
              <span className="text-[#204d39]">sustainable crop</span> solutions
            </h2>
            <p className="mt-4 sm:mt-6 text-sm sm:text-lg text-[#4A525C] leading-relaxed max-w-3xl mx-auto font-sans">
              We are a leading provider of sustainable agricultural inputs,
              offering innovative biological and chemical solutions to enhance
              soil health, plant health, plant fertility and plant protection.
            </p>
          </div>

          {/* Centered Stats Row */}
          <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-12 max-w-4xl mx-auto text-center divide-y sm:divide-y-0 sm:divide-x divide-[#C1C6CD]/50">
            <div className="flex flex-col items-center pt-5 sm:pt-0">
              <span className="font-bebas text-4xl sm:text-6xl lg:text-7xl text-[#0F2318] leading-none">
                3,000+
              </span>
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#737F8F] mt-2 sm:mt-3 font-sans">
                Distribution Partners
              </span>
            </div>
            <div className="flex flex-col items-center pt-5 sm:pt-0">
              <span className="font-bebas text-4xl sm:text-6xl lg:text-7xl text-[#0F2318] leading-none">
                50,000+
              </span>
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#737F8F] mt-2 sm:mt-3 font-sans">
                Retail Touchpoints
              </span>
            </div>
            <div className="flex flex-col items-center pt-5 sm:pt-0">
              <span className="font-bebas text-4xl sm:text-6xl lg:text-7xl text-[#204d39] leading-none">
                50M+
              </span>
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#737F8F] mt-2 sm:mt-3 font-sans">
                Farmers Impacted
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. AGRARIAN SOLUTIONS (4 Pillars Grid) */}
      <section className="w-full py-16 sm:py-20 bg-[#0F2318] text-white">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-12 xl:px-[120px]">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-8 sm:mb-12">
            <div>
              <span className="font-bebas text-xs sm:text-base tracking-widest text-[#F5B800] uppercase block mb-2">
                Pillars of Agriculture
              </span>
              <h2 className="font-bebas text-3xl sm:text-5xl lg:text-6xl text-white">
                Agrarian Solutions
              </h2>
            </div>
            <Link
              href="/solutions"
              className="mt-3 sm:mt-0 text-xs sm:text-sm font-medium text-[#F5B800] hover:text-white flex items-center gap-2 group transition-colors font-sans"
            >
              Explore All Solutions{" "}
              <span className="group-hover:translate-x-1 transition-transform">
                →
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 lg:gap-8">
            {[
              {
                title: "Soil Health",
                desc: "Sustainable fertility for generations of farmers through natural microbial activation.",
                icon: (
                  <svg className="w-7 h-7 text-[#F5B800]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                ),
              },
              {
                title: "Plant Health",
                desc: "Strengthening natural defense systems against pathogens, abiotic stress and disease.",
                icon: (
                  <svg className="w-7 h-7 text-[#F5B800]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11 20A7 7 0 0 1 4 13C4 8 8 3 17 3c0 9-5 13-6 17z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11 20c0-4 3-7 6-8" />
                  </svg>
                ),
              },
              {
                title: "Plant Fertility",
                desc: "Enhancing metabolic activity, nutrient uptake efficiency, and robust root development.",
                icon: (
                  <svg className="w-7 h-7 text-[#F5B800]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                    <polyline points="17 6 23 6 23 12" />
                  </svg>
                ),
              },
              {
                title: "Plant Protection",
                desc: "Eco-friendly biological solutions for targeted pest and disease management with zero chemical residue.",
                icon: (
                  <svg className="w-7 h-7 text-[#F5B800]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="m9 12 2 2 4-4" />
                  </svg>
                ),
              },
            ].map((card, i) => (
              <div
                key={i}
                className="bg-[#163A24] border border-[#2D6A3F]/50 rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:border-[#F5B800]/50 transition-all duration-300 group hover:shadow-2xl hover:-translate-y-1"
              >
                <div>
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-[#0F2318] flex items-center justify-center mb-5 sm:mb-6 group-hover:scale-110 transition-transform">
                    {card.icon}
                  </div>
                  <h3 className="font-bebas text-2xl sm:text-3xl text-white tracking-wide">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 sm:mt-3 text-[#E8E0D0] text-sm sm:text-base leading-relaxed font-sans">
                    {card.desc}
                  </p>
                </div>

                <div className="mt-6 sm:mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-[#F5B800] uppercase font-bold tracking-wider font-sans">
                  <Link href="/solutions" className="hover:underline">Learn More</Link>
                  <span className="text-lg group-hover:translate-x-2 transition-transform">
                    →
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FEATURED PRODUCTS SECTION */}
      <section className="w-full py-16 sm:py-20 lg:py-28 bg-[#F8F4ED]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-12 xl:px-[120px]">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-8 sm:mb-12">
            <div>
              <span className="font-bebas text-xs sm:text-base tracking-widest text-[#204d39] uppercase block mb-2">
                Our Catalog
              </span>
              <h2 className="font-bebas text-3xl sm:text-5xl lg:text-6xl text-[#0F2318]">
                Agrarian Products
              </h2>
            </div>
            <Link
              href="/products"
              className="mt-3 sm:mt-0 text-xs sm:text-sm font-medium text-[#204d39] hover:text-[#0F2318] flex items-center gap-2 group transition-colors font-sans"
            >
              Explore All Products{" "}
              <span className="group-hover:translate-x-1 transition-transform">
                →
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {/* Card 1: Beauver */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#DCDFE3] flex flex-col justify-between hover:shadow-xl transition-all duration-300 group">
              <div>
                <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full bg-[#EBF5EE] text-[#204d39] uppercase tracking-wider mb-4 font-sans">
                  Biological
                </span>
                <div className="relative w-full h-48 sm:h-56 flex items-center justify-center my-3 sm:my-4 overflow-hidden">
                  <Image
                    src="/assets/3f9cf438-be27-4744-890a-f18f4338f356.webp"
                    alt="Beauver Bio Insecticide"
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="font-bebas text-2xl sm:text-3xl text-[#0F2318] mt-3 sm:mt-4">
                  Beauver
                </h3>
                <p className="text-sm font-medium text-[#737F8F] italic font-sans">
                  Bio Insecticide
                </p>
                <p className="text-xs text-[#4A525C] mt-2 leading-relaxed font-sans">
                  Broad spectrum natural biological control agent against whiteflies, aphids, and caterpillar pests.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-gray-100">
                <Link
                  href="/products/beauver"
                  className="w-full inline-flex items-center justify-center bg-[#204d39] hover:bg-[#163a24] text-white text-sm font-medium py-3 rounded-full transition-colors font-sans"
                >
                  Explore Product
                </Link>
              </div>
            </div>

            {/* Card 2: Bravo */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#DCDFE3] flex flex-col justify-between hover:shadow-xl transition-all duration-300 group">
              <div>
                <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full bg-[#FFF4E5] text-[#B76E00] uppercase tracking-wider mb-4 font-sans">
                  Chemical
                </span>
                <div className="relative w-full h-48 sm:h-56 flex items-center justify-center my-3 sm:my-4 overflow-hidden">
                  <Image
                    src="/assets/04762940-c464-436a-b75c-147bd55c96f7.webp"
                    alt="Bravo Crop Protection"
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="font-bebas text-2xl sm:text-3xl text-[#0F2318] mt-3 sm:mt-4">
                  Bravo
                </h3>
                <p className="text-sm font-medium text-[#737F8F] italic font-sans">
                  Control BPH & Whiteflies
                </p>
                <p className="text-xs text-[#4A525C] mt-2 leading-relaxed font-sans">
                  Scientifically developed crop protection formula targeted for aggressive pest attacks with minimal residual footprint.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-gray-100">
                <Link
                  href="/products/bravo"
                  className="w-full inline-flex items-center justify-center bg-[#204d39] hover:bg-[#163a24] text-white text-sm font-medium py-3 rounded-full transition-colors font-sans"
                >
                  Explore Product
                </Link>
              </div>
            </div>

            {/* Card 3: Crobia */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#DCDFE3] flex flex-col justify-between hover:shadow-xl transition-all duration-300 group">
              <div>
                <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full bg-[#EBF5EE] text-[#204d39] uppercase tracking-wider mb-4 font-sans">
                  Biological
                </span>
                <div className="relative w-full h-48 sm:h-56 flex items-center justify-center my-3 sm:my-4 overflow-hidden">
                  <Image
                    src="/assets/13c994c8-d703-4789-b76a-736d8ee22c21.webp"
                    alt="Crobia Soil Amendment"
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="font-bebas text-2xl sm:text-3xl text-[#0F2318] mt-3 sm:mt-4">
                  Crobia
                </h3>
                <p className="text-sm font-medium text-[#737F8F] italic font-sans">
                  Biological Soil Amendment
                </p>
                <p className="text-xs text-[#4A525C] mt-2 leading-relaxed font-sans">
                  Restores natural microbial microflora in depleted soil, accelerating nutrient absorption and root vitality.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-gray-100">
                <Link
                  href="/products/crobia"
                  className="w-full inline-flex items-center justify-center bg-[#204d39] hover:bg-[#163a24] text-white text-sm font-medium py-3 rounded-full transition-colors font-sans"
                >
                  Explore Product
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. AGRI FINANCE FOR DEALERS */}
      <section id="agri-finance" className="relative w-full py-16 sm:py-20 lg:py-28 bg-[#0A1910] text-white overflow-hidden">
        {/* Background photo & overlay */}
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src="/assets/0ab4a0c9-a71c-4f38-ac99-17dce9f7a904.webp"
            alt="Agriculture Finance"
            fill
            sizes="100vw"
            className="object-cover object-center opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A1910] via-[#0A1910]/90 to-[#0A1910]/70" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-12 xl:px-[120px]">
          <div className="max-w-3xl">
            <span className="font-bebas text-xs sm:text-base tracking-widest text-[#F5B800] uppercase block mb-2 sm:mb-3">
              Financial Empowerment
            </span>
            <h2 className="font-bebas text-3xl sm:text-5xl lg:text-6xl text-white">
              Agri Finance for Dealers
            </h2>
            <p className="mt-4 sm:mt-6 text-sm sm:text-lg text-[#E8E0D0] leading-relaxed font-sans">
              Agrarian dares to bring industry-unique financial support for the
              entire channel — extending organised credit to dealers who have
              historically relied on local money lenders.
            </p>
          </div>

          {/* Finance Features Grid */}
          <div className="mt-10 sm:mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-6">
            {[
              { stat: "50%", label: "Lower Interest Rate" },
              { stat: "48h", label: "Loan Disbursement" },
              { stat: "4h", label: "Approval in 4 Hours" },
              { stat: "0", label: "No Collateral Required" },
              { stat: "E-KYC", label: "Paperless Onboarding" },
              { stat: "2X", label: "Peak Season Credit Limit" },
            ].map((f, i) => (
              <div
                key={i}
                className="bg-[#163A24]/85 border border-[#2D6A3F]/50 rounded-xl p-4 sm:p-5 flex flex-col items-center text-center justify-center"
              >
                <span className="font-bebas text-2xl sm:text-4xl text-[#F5B800]">
                  {f.stat}
                </span>
                <span className="text-[11px] sm:text-xs text-[#E8E0D0] mt-1.5 sm:mt-2 font-medium font-sans">
                  {f.label}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-8 sm:mt-10">
            <Link
              href="/partner"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#F5B800] hover:bg-[#E0B015] text-[#0F2318] font-bold text-sm sm:text-base px-8 py-3.5 rounded-full transition-all duration-200 shadow-lg hover:scale-105 active:scale-95 font-sans text-center"
            >
              <span>Apply for Channel Financing</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 7. GROWERS STORIES (Authentic Figma Testimonials: Ramesh Naik, Rajesh Kumar, Prakash Behera) */}
      <section className="w-full py-16 sm:py-20 bg-[#F7F5F0]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-12 xl:px-[120px]">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-8 sm:mb-12">
            <div>
              <span className="font-bebas text-xs sm:text-base tracking-widest text-[#204d39] uppercase block mb-2">
                Farmer Voices
              </span>
              <h2 className="font-bebas text-3xl sm:text-5xl text-[#0F2318]">
                Growers Stories
              </h2>
            </div>
            {/* Tab indicators */}
            <div className="mt-4 sm:mt-0 flex flex-wrap items-center gap-2">
              {testimonials.map((t, idx) => (
                <button
                  key={t.id}
                  onClick={() => setActiveTestimonial(idx)}
                  className={`px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs font-semibold transition-all font-sans ${
                    activeTestimonial === idx
                      ? "bg-[#204d39] text-white shadow-md"
                      : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200"
                  }`}
                >
                  {t.author.split(" ")[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Testimonial Display Card */}
          <div className="max-w-4xl mx-auto bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-12 lg:p-16 border border-[#DCDFE3] shadow-md relative min-h-[260px] sm:min-h-[300px] flex flex-col justify-between">
            <span className="font-serif text-5xl sm:text-8xl text-[#F5B800] leading-none absolute top-3 sm:top-4 left-4 sm:left-6 select-none opacity-30">
              “
            </span>
            <div className="relative z-10">
              <blockquote className="text-base sm:text-2xl lg:text-3xl font-serif text-[#0F2318] italic leading-relaxed text-left">
                {testimonials[activeTestimonial].quote}
              </blockquote>

              <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h4 className="font-bebas text-2xl sm:text-3xl text-[#0F2318] tracking-wide">
                    {testimonials[activeTestimonial].author}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#737F8F] font-sans">
                    {testimonials[activeTestimonial].location}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="bg-[#EBF5EE] text-[#204d39] text-xs font-semibold px-3 py-1 rounded-full font-sans">
                    ✓ {testimonials[activeTestimonial].crop}
                  </span>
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
