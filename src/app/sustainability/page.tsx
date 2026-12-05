import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";

export default function SustainabilityPage() {
  return (
    <main className="w-full bg-[#F7F5F0] overflow-x-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative w-full h-[380px] sm:h-[480px] lg:h-[540px] flex items-end bg-[#0A1910] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src="/assets/00086ba3-375f-4410-82f8-cdb0dbf1e82a.webp"
            alt="Sustainability Header Apple Branch"
            fill
            priority
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1200px] w-full px-5 sm:px-10 pb-10 sm:pb-16">
          <h1 className="font-bebas text-4xl sm:text-7xl md:text-8xl lg:text-9xl text-white tracking-tight leading-none">
            SUSTAINABILITY
          </h1>
          <p className="mt-3 sm:mt-4 text-sm sm:text-lg text-white/90 max-w-xl font-light font-sans">
            Zero residue farming technologies designed to regenerate soil, protect groundwater, and safeguard the food supply.
          </p>
        </div>
      </section>

      {/* 2. ZERO RESIDUE FARMING CARD (Two Columns - Max 1200px Floating Card) */}
      <section className="w-full py-12 sm:py-20 px-4 sm:px-10">
        <div className="mx-auto max-w-[1200px]">
          <div className="bg-white rounded-[20px] overflow-hidden border border-[#DCDFE3]/80 shadow-[0px_8px_40px_0px_rgba(0,0,0,0.07)] grid grid-cols-1 lg:grid-cols-12 min-h-[455px]">
            {/* Left Col (7 cols) */}
            <div className="lg:col-span-7 p-6 sm:p-10 lg:p-14 flex flex-col justify-center">
              <h2 className="font-bebas text-3xl sm:text-[40px] text-black tracking-wide leading-tight">
                <span className="text-[#70ad47]">Zero Residue</span> Farming
              </h2>
              <div className="mt-4 sm:mt-5 space-y-3 sm:space-y-3.5 text-sm sm:text-[16px] text-[#444] leading-relaxed font-sans">
                <p>
                  In a situation where global demand for food is increasingly at risk, the use of large amounts of synthetic and toxic materials in agriculture throws the equilibrium of nature out of balance — reducing the productivity of land over time.
                </p>
                <p>
                  Agrarian&apos;s Zero Residue Farming campaign represents a more sustainable, safer and gentler method. This philosophy is centred around creating organically derived biopesticides and bio-fertilizers that leave no residue in soil, air or water.
                </p>
                <p>
                  Meanwhile, bio-fertilizers containing bio-available NPK promote plant health and growth by increasing the supply of nutrients to the plant — without the long-term damage of synthetic alternatives.
                </p>
              </div>
            </div>

            {/* Right Col (5 cols): Sunset field photo */}
            <div className="lg:col-span-5 relative min-h-[260px] sm:min-h-[320px] lg:min-h-full">
              <Image
                src="/assets/e2b438b1-67be-4be0-a44a-02d217108ca3.webp"
                alt="Zero Residue Sunset Wheat Field"
                fill
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. BENEFITS OF ZERO RESIDUE FARMING (Max 1200px, 6 White Cards Grid) */}
      <section className="w-full pb-16 sm:pb-20 px-4 sm:px-10">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-8 sm:mb-10">
            <h2 className="font-bebas text-3xl sm:text-[40px] text-black tracking-wide">
              <span className="text-[#70ad47]">Benefits</span> Of Zero Residue Farming
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {[
              {
                icon: (
                  <svg className="w-6 h-6 text-[#204d39]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                ),
                title: "Resistance Management",
                desc: "Chemical pesticides use single-action molecules, causing resistance over time. Biotech uses multiple modes of action with zero residue.",
              },
              {
                icon: (
                  <svg className="w-6 h-6 text-[#204d39]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                ),
                title: "No Collateral Damage",
                desc: "Unlike conventional pesticides, biopesticides break down quickly without harming soil, groundwater, or beneficial organisms.",
              },
              {
                icon: (
                  <svg className="w-6 h-6 text-[#204d39]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M18 20V10M12 20V4M6 20v-6" />
                  </svg>
                ),
                title: "Maximum Residue Limit",
                desc: "Zero Residue Farming eliminates MRL concerns, helping farmers access premium domestic and export markets.",
              },
              {
                icon: (
                  <svg className="w-6 h-6 text-[#204d39]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                ),
                title: "Safe For Farm Workers",
                desc: "Biopesticides reduce health risks for farm workers, making farming safer and more productive.",
              },
              {
                icon: (
                  <svg className="w-6 h-6 text-[#204d39]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
                  </svg>
                ),
                title: "Zero Re-Entry Interval",
                desc: "Biopesticides leave no harmful residue, allowing safe field re-entry immediately after application.",
              },
              {
                icon: (
                  <svg className="w-6 h-6 text-[#204d39]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
                  </svg>
                ),
                title: "Soil & Water Health",
                desc: "Biopesticides and bio-fertilizers improve soil quality and protect water bodies without harmful contamination.",
              },
            ].map((b, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#9ea6b1] rounded-[14px] p-6 sm:px-[29px] sm:py-[33px] min-h-[170px] sm:min-h-[199px] flex flex-col gap-[11px] justify-start shadow-sm hover:shadow-md transition-all"
              >
                <div className="shrink-0 size-[36px] flex items-center justify-center">
                  {b.icon}
                </div>
                <h3 className="font-bold text-lg sm:text-[20px] text-black capitalize font-sans">
                  {b.title}
                </h3>
                <p className="text-sm sm:text-[16px] text-[#444] leading-relaxed font-sans font-normal">
                  {b.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FULL-WIDTH YELLOW BANNER (Exact Figma Quote) */}
      <section className="w-full bg-[#f5c518] py-10 sm:py-16 px-5 sm:px-6 text-center">
        <div className="mx-auto max-w-[1200px]">
          <blockquote className="font-bebas text-2xl sm:text-[36px] lg:text-[40px] text-black leading-tight tracking-wide">
            &ldquo;AGRARIAN PROMOTES SUSTAINABLE CROP SOLUTIONS ESSENTIAL TO A SAFER AND HEALTHIER LIFE FOR PEOPLE EVERYWHERE&rdquo;
          </blockquote>
        </div>
      </section>

      {/* 5. ZERO RESIDUE VS ORGANIC VS CHEMICAL TABLE */}
      <section className="w-full py-14 sm:py-24 px-4 sm:px-10">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-6 sm:mb-8">
            <h2 className="font-bebas text-3xl sm:text-[40px] text-black tracking-wide">
              <span className="text-[#70ad47]">Zero Residue</span> vs Organic vs Chemical
            </h2>
            <p className="mt-2 text-sm sm:text-[15px] text-[#444] max-w-[720px] font-sans">
              A clear comparison of farming methods across the parameters that matter most to farmers, consumers and the environment.
            </p>
            <p className="mt-1 text-xs text-[#204d39] font-semibold sm:hidden">
              ← Scroll horizontally to view full table →
            </p>
          </div>

          <div className="overflow-x-auto rounded-[14px] border border-[#DCDFE3] shadow-[0px_4px_24px_0px_rgba(0,0,0,0.07)] bg-white scrollbar-thin">
            <table className="w-full text-left text-sm border-collapse min-w-[780px]">
              <thead>
                <tr className="border-b border-[#DCDFE3]">
                  <th className="p-4 sm:p-5 bg-[#f7f5f0] text-[#1a1a1a] font-semibold text-[13px] uppercase tracking-wider w-[18%]">
                    Parameters
                  </th>
                  <th className="p-4 sm:p-5 bg-[#1a3a2a] text-[#f5c518] font-bold text-[13px] uppercase tracking-wider w-[32%]">
                    ✓ Zero Residue (Agrarian)
                  </th>
                  <th className="p-4 sm:p-5 bg-[#204d39]/80 text-white font-semibold text-[13px] uppercase tracking-wider w-[25%]">
                    Organic
                  </th>
                  <th className="p-4 sm:p-5 bg-[#4A525C] text-white font-semibold text-[13px] uppercase tracking-wider w-[25%]">
                    Chemical Inputs
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCDFE3]/60">
                {[
                  {
                    param: "Availability",
                    agrarian: "Agrarian's network ensures uninterrupted supply of high-quality products across the country",
                    organic: "Mostly local; cannot be scaled to meet sudden demand or replace pesticides entirely",
                    chemical: "Affected by market forces, hoarding and manipulation by local dealers",
                  },
                  {
                    param: "Consistency",
                    agrarian: "Highly standardised production process — quality is the priority",
                    organic: "Inconsistent performance makes this unreliable",
                    chemical: "Relatively consistent, but novel chemistry is rarely used due to high cost",
                  },
                  {
                    param: "Cost Effectiveness",
                    agrarian: "Prices comparable or lower than chemical products; longer protection reduces labour costs",
                    organic: "Pure organic inputs are prohibitively expensive and not always available locally",
                    chemical: "Reasonably priced, but novel chemistry is among the most expensive",
                  },
                  {
                    param: "Yields",
                    agrarian: "Promotes growth while protecting crops, ensuring high yields season after season",
                    organic: "May not withstand severe pest or disease attacks, resulting in lower yields",
                    chemical: "Declining crop yield and quality due to increasing pest resistance",
                  },
                  {
                    param: "Biological Impact",
                    agrarian: "✓ Maintains biodiversity; no adverse impact on the entire food chain",
                    organic: "Does not impact biodiversity, but may not be effective against stronger pest varieties",
                    chemical: "✗ Indiscriminate — affects animals and beneficial microorganisms; adverse food chain impact",
                  },
                  {
                    param: "Human Health",
                    agrarian: "✓ No adverse effect on human health and safety",
                    organic: "✓ No adverse effect on human health and safety",
                    chemical: "✗ Toxins cause cardio-respiratory, neurological, digestive and reproductive ailments",
                  },
                  {
                    param: "Soil Health",
                    agrarian: "✓ Maintains pH levels and improves soil quality",
                    organic: "~ Single nutrient deficiencies may exist",
                    chemical: "✗ Destroys soil nutrients over time; land may become barren and unfit for cultivation",
                  },
                  {
                    param: "Effect on Water",
                    agrarian: "✓ Zero effect on natural composition of water bodies",
                    organic: "✓ Zero effect on natural composition of water bodies",
                    chemical: "✗ Leftover chemicals seep into surface and ground water, causing health hazards",
                  },
                  {
                    param: "Sustainability",
                    agrarian: "✓ Best and most viable long-term option — profitable while being good for soil",
                    organic: "Yields much lower than conventional farming; higher cost for consumers",
                    chemical: "✗ Yields deteriorate progressively; not suited for long-term sustainability",
                  },
                ].map((row, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-[#F7F5F0]/50"}>
                    <td className="p-4 sm:p-5 font-semibold text-[#1a1a1a] text-[13px] align-top bg-[#f7f5f0]/60">
                      {row.param}
                    </td>
                    <td className="p-4 sm:p-5 text-[#0F2318] text-[13px] font-medium align-top bg-[#EBF5EE]/50 border-x border-[#DCDFE3]/40">
                      {row.agrarian}
                    </td>
                    <td className="p-4 sm:p-5 text-[#444] text-[13px] align-top">
                      {row.organic}
                    </td>
                    <td className="p-4 sm:p-5 text-[#444] text-[13px] align-top">
                      {row.chemical}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 6. PROMOTING SUSTAINABLE CROP SOLUTIONS (Figma Node 2856:2317 - Floating VISION Card) */}
      <section className="w-full py-10 lg:py-16 px-4 sm:px-10">
        <div className="mx-auto max-w-[1200px] bg-[#1a3a2a] rounded-[20px] overflow-hidden relative pb-10 sm:pb-[64px] pt-10 sm:pt-[88px] px-5 sm:px-10 lg:px-[64px] shadow-2xl">
          {/* Subtle Background Texture at 10% opacity matching Figma */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <Image
              src="/assets/44644c0a-05c2-4e35-99c4-986264bc15ac.webp"
              alt="Texture Overlay"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative z-10 flex flex-col gap-8 lg:gap-12 w-full">
            {/* Header block */}
            <div className="max-w-[697px]">
              <h2 className="font-bebas text-3xl sm:text-[40px] leading-[1.1] text-white">
                <span>{`Promoting Sustainable `}</span>
                <span className="text-[#f5c518]">Crop Solutions</span>
              </h2>
              <p className="mt-3 text-sm sm:text-[16px] text-white/70 leading-relaxed font-sans">
                Agrarian is committed to promote Zero Residue Farming — providing integrated bio-agriculture and farm management solutions that ensure purity and reliability for farmers across India and beyond.
              </p>
            </div>

            {/* 6 Cards Grid: 3 cols x 2 rows with exact Figma styles */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 w-full">
              {[
                {
                  icon: (
                    <svg className="w-5 h-5 text-[#f5c518]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M11 20A7 7 0 0 1 4 13C4 8 8 3 17 3c0 9-5 13-6 17z" />
                      <path d="M11 20c0-4 3-7 6-8" />
                    </svg>
                  ),
                  title: "Zero Residue Farming",
                  desc: "Promoting farming solutions that ensure zero chemical residue — protecting soil, water, air and the entire food chain for future generations.",
                },
                {
                  icon: (
                    <svg className="w-5 h-5 text-[#f5c518]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M10 2v7.31L4.1 19.46A2 2 0 0 0 5.8 22h12.4a2 2 0 0 0 1.7-2.54L14 9.31V2" />
                      <path d="M8.5 2h7" />
                      <path d="M7 16h10" />
                    </svg>
                  ),
                  title: "Integrated Bio Agriculture",
                  desc: "Providing integrated bio-agriculture and farm management solutions that ensure purity and reliability for farmers through cutting-edge biotechnology.",
                },
                {
                  icon: (
                    <svg className="w-5 h-5 text-[#f5c518]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="2" y1="12" x2="22" y2="12" />
                      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                    </svg>
                  ),
                  title: "World-Class Distribution",
                  desc: "Building world-class distribution infrastructure and network for biotechnology products that are effective, non-poisonous, eco-friendly and cost-effective.",
                },
                {
                  icon: (
                    <svg className="w-5 h-5 text-[#f5c518]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                      <polyline points="17 6 23 6 23 12" />
                    </svg>
                  ),
                  title: "Farmer ROI & Yield",
                  desc: "Maximising farmers' return on investment by enabling stronger, healthier crops and delivering high-quality farm management solutions across India.",
                },
                {
                  icon: (
                    <svg className="w-5 h-5 text-[#f5c518]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2 15c6.667-6 13.333 0 20-6" />
                      <path d="M9 22c1.798-1.998 2.518-3.995 2.807-5.993" />
                      <path d="M15 2c-1.798 1.998-2.518 3.995-2.807 5.993" />
                      <path d="M17 6l-2.5-2.5" />
                      <path d="M14 8l-1-1" />
                      <path d="M7 18l2.5 2.5" />
                      <path d="M3.5 14.5l3 3" />
                      <path d="M2 9c6.667 6 13.333 0 20 6" />
                    </svg>
                  ),
                  title: "Genetics & Biotechnology",
                  desc: "Advancing crop varieties through genetics, plant breeding and biopesticide development for resilient, high-yielding agriculture that sustains communities.",
                },
                {
                  icon: (
                    <svg className="w-5 h-5 text-[#f5c518]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                  ),
                  title: "Safe Food For All",
                  desc: "Ensuring every farmer can produce quality, chemical-free food — contributing to a healthier and disease-free society for people everywhere.",
                },
              ].map((card, i) => (
                <div
                  key={i}
                  className="bg-white/[0.07] border border-white/[0.12] rounded-[12px] p-5 sm:p-[28px] flex flex-col gap-3 justify-start hover:bg-white/[0.10] transition-colors"
                >
                  {/* Yellow rounded icon container matching Figma node 2856:2329 */}
                  <div className="bg-[#f5c518]/20 rounded-[10px] size-[40px] sm:size-[44px] shrink-0 flex items-center justify-center">
                    {card.icon}
                  </div>

                  {/* Title in gold/yellow bold font */}
                  <h3 className="text-[15px] sm:text-[16px] text-[#f5c518] font-bold capitalize font-sans leading-snug">
                    {card.title}
                  </h3>

                  {/* Description in white/65% */}
                  <p className="text-xs sm:text-[14px] text-white/65 leading-relaxed font-sans font-normal">
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. READY TO GO WITH NATURE? CTA BANNER */}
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
              className="w-full sm:w-auto bg-[#f5b800] hover:bg-[#e0a800] text-[#0f2318] font-medium text-[14px] px-[36px] py-[16px] rounded-[40px] flex items-center justify-center gap-[15px] transition-all shadow-md active:scale-95"
            >
              <span>{`Contact Us Today `}</span>
              <span>→</span>
            </Link>
            <Link
              href="/products"
              className="w-full sm:w-auto border border-white/35 hover:border-white text-white/70 hover:text-white font-medium text-[14px] px-[37px] py-[15px] rounded-[40px] transition-all text-center"
            >
              Explore Products
            </Link>
          </div>
        </div>
      </section>

      {/* 8. FOOTER */}
      <Footer />
    </main>
  );
}
