import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";

export default function AboutPage() {
  return (
    <main className="w-full bg-[#F7F5F0] overflow-x-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative w-full h-[380px] sm:h-[480px] lg:h-[540px] flex items-end bg-[#0A1910] overflow-hidden">
        {/* Background photo & overlay */}
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src="/assets/00086ba3-375f-4410-82f8-cdb0dbf1e82a.webp"
            alt="About Agrarian Agriculture Field"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
        </div>

        {/* Hero Title */}
        <div className="relative z-10 mx-auto max-w-[1440px] w-full px-5 sm:px-10 lg:px-[120px] pb-10 sm:pb-16">
          <div className="flex items-baseline gap-2 sm:gap-3">
            <h1 className="font-bebas text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-white tracking-tight leading-none">
              ABOUT
            </h1>
            <span className="font-display italic text-3xl sm:text-5xl md:text-6xl lg:text-7xl text-[#F5B800]">
              Us
            </span>
          </div>
          <p className="mt-3 sm:mt-4 text-sm sm:text-lg text-white/80 max-w-xl font-light font-sans">
            Founded in Haryana with a vision for residue-free soil, clean food,
            and prosperity for Indian growers.
          </p>
        </div>
      </section>

      {/* 2. DESCRIPTION + IMAGE SECTION */}
      <section className="w-full py-14 sm:py-24 bg-[#F7F5F0]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-[120px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            {/* Left Column (55%): Text */}
            <div className="lg:col-span-7">
              <span className="font-bebas text-xs sm:text-base tracking-widest text-[#204d39] uppercase block mb-2 sm:mb-3">
                Who We Are
              </span>
              <p className="font-serif text-xl sm:text-3xl lg:text-4xl text-[#0F2318] leading-snug font-normal">
                Agrarian is an integrated agriculture solutions provider founded
                in 2018 in Haryana with a mission to promote{" "}
                <span className="text-[#204d39] font-medium underline decoration-[#F5B800] decoration-2 underline-offset-4">
                  Zero Residue Farming
                </span>{" "}
                and restore balance between productivity and sustainability.
              </p>
              <p className="mt-4 sm:mt-6 text-sm sm:text-lg text-[#4A525C] leading-relaxed font-sans">
                We work closely with farmers to reduce dependence on chemical
                inputs and adopt safe, eco-friendly alternatives that protect soil
                health, biodiversity, and the food chain. Through scientific
                rigor and field-proven biological inputs, we ensure farmers
                achieve maximum yield without compromising natural ecology.
              </p>

              <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-4 sm:gap-6">
                <div className="border-l-4 border-[#204d39] pl-3 sm:pl-4">
                  <span className="font-bebas text-2xl sm:text-4xl text-[#0F2318]">
                    2018
                  </span>
                  <p className="text-[11px] sm:text-xs text-[#737F8F] font-sans">Founded in Haryana</p>
                </div>
                <div className="border-l-4 border-[#F5B800] pl-3 sm:pl-4">
                  <span className="font-bebas text-2xl sm:text-4xl text-[#0F2318]">
                    100%
                  </span>
                  <p className="text-[11px] sm:text-xs text-[#737F8F] font-sans">Zero Residue Focus</p>
                </div>
                <div className="border-l-4 border-[#204d39] pl-3 sm:pl-4">
                  <span className="font-bebas text-2xl sm:text-4xl text-[#0F2318]">
                    Pan-India
                  </span>
                  <p className="text-[11px] sm:text-xs text-[#737F8F] font-sans">Farmer Network</p>
                </div>
              </div>
            </div>

            {/* Right Column (45%): High-Quality Farm Image */}
            <div className="lg:col-span-5">
              <div className="relative w-full h-[280px] sm:h-[460px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <Image
                  src="/assets/ff89fe62-d1c0-455a-82f5-82936560c6c5.webp"
                  alt="Agrarian Field Operations"
                  fill
                  className="object-cover object-center hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-4 sm:p-6 text-white">
                  <span className="text-[10px] sm:text-xs font-semibold text-[#F5B800] uppercase tracking-wider font-sans">
                    Field Demonstration
                  </span>
                  <p className="text-xs sm:text-sm font-medium mt-1 font-sans">
                    Promoting sustainable bio-solutions across Haryana & Punjab
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR CORE VALUES SECTION (Vector icons matching Figma, no emojis) */}
      <section className="relative w-full bg-[#0F2318] text-white py-20 lg:py-28 overflow-hidden">
        {/* Background farm photo overlay */}
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src="/assets/fe0679b7-e0e9-4fc1-87bc-9bd6b739d1ee.webp"
            alt="Farm Field Background"
            fill
            sizes="100vw"
            className="object-cover object-center opacity-15"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F2318] via-[#0F2318]/90 to-[#0F2318]/80" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-[120px]">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-start">
            {/* Left title column */}
            <div className="lg:max-w-md">
              <span className="font-bebas text-xs sm:text-base tracking-widest text-[#F5B800] uppercase block mb-2">
                Guiding Principles
              </span>
              <h2 className="font-bebas text-4xl sm:text-6xl lg:text-7xl text-white leading-none">
                OUR CORE VALUES
              </h2>
              <p className="mt-4 sm:mt-6 text-[#E8E0D0] text-sm sm:text-base leading-relaxed font-sans">
                Everything we research, manufacture, and distribute is governed
                by non-negotiable commitments to farmer prosperity, human health,
                and environmental regeneration.
              </p>
            </div>

            {/* Right: 4 Values Grid */}
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 w-full">
              {[
                {
                  title: "Safety & Health",
                  desc: "Eliminating toxic chemical residues from produce to ensure safe food for families and farm workers alike.",
                  icon: (
                    <svg className="w-6 h-6 text-[#F5B800]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="m9 12 2 2 4-4" />
                    </svg>
                  ),
                },
                {
                  title: "Sustainability",
                  desc: "Preserving soil biology, water purity, and beneficial insects for long-term ecological balance.",
                  icon: (
                    <svg className="w-6 h-6 text-[#F5B800]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M11 20A7 7 0 0 1 4 13C4 8 8 3 17 3c0 9-5 13-6 17z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M11 20c0-4 3-7 6-8" />
                    </svg>
                  ),
                },
                {
                  title: "Protecting the Planet",
                  desc: "Reducing the carbon and chemical footprint of modern intensive agriculture.",
                  icon: (
                    <svg className="w-6 h-6 text-[#F5B800]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                    </svg>
                  ),
                },
                {
                  title: "Ethical Practices",
                  desc: "Transparent product formulations, fair dealer partnerships, and honest farmer advisory services.",
                  icon: (
                    <svg className="w-6 h-6 text-[#F5B800]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M22 21v-2a4 4 0 0 0-3-3.87" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                  ),
                },
              ].map((val, idx) => (
                <div
                  key={idx}
                  className="bg-[#163A24]/85 border border-[#2D6A3F]/60 rounded-2xl p-6 sm:p-8 hover:border-[#F5B800]/50 transition-colors duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-[#0F2318] flex items-center justify-center mb-5">
                      {val.icon}
                    </div>
                    <h3 className="font-bebas text-2xl sm:text-3xl text-white tracking-wide">
                      {val.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#E8E0D0] leading-relaxed font-sans">
                      {val.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Our Core Strengths Ribbon Container matching Figma Node 2581:64 */}
          <div className="mt-12 sm:mt-16 bg-[#163a24] border border-[#2D6A3F]/60 rounded-2xl p-6 sm:p-10">
            <h3 className="font-bebas text-2xl sm:text-3xl text-[#F5B800] uppercase tracking-wide mb-6">
              Our Core Strengths
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 font-sans">
              {[
                { title: "Customer Focus", desc: "Farmer-first advisory & tailored soil care" },
                { title: "Agility & Efficiency", desc: "Fast seasonal response & rapid distribution" },
                { title: "Responsibility", desc: "Full stewardship of ecological balance" },
                { title: "Change Adoption", desc: "Leading the transition from chemicals to bio" },
              ].map((s, idx) => (
                <div key={idx} className="border-l-2 border-[#F5B800]/60 pl-4 py-1">
                  <p className="font-bold text-white text-base">{s.title}</p>
                  <p className="text-xs text-[#E8E0D0]/80 mt-1">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. OUR VISION SECTION (6 Cards Grid) */}
      <section id="vision" className="w-full py-16 sm:py-20 lg:py-28 bg-[#F8F4ED]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-[120px]">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
            <span className="font-bebas text-xs sm:text-base tracking-widest text-[#204d39] uppercase block mb-2">
              Strategic Roadmap
            </span>
            <h2 className="font-bebas text-3xl sm:text-5xl lg:text-6xl text-[#0F2318]">
              Our Vision
            </h2>
            <p className="mt-3 sm:mt-4 text-[#737F8F] text-sm sm:text-base font-sans">
              Setting new benchmarks for zero-residue agriculture in India and beyond.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                id: "01",
                title: "Zero Residue Farming",
                desc: "Promoting farming solutions that ensure zero chemical residue — protecting soil, water, air, and the entire food chain.",
              },
              {
                id: "02",
                title: "Integrated Bio Agriculture",
                desc: "Providing integrated bio-agriculture and farm management solutions that ensure purity and reliability for farmers.",
              },
              {
                id: "03",
                title: "World-Class Distribution",
                desc: "Building a world-class infrastructure and network for biotechnology products that are effective, non-poisonous, and eco-friendly.",
              },
              {
                id: "04",
                title: "Farmer ROI & Yield",
                desc: "Maximising farmers' return on investment by enabling stronger, healthier crops and delivering high-quality farm management solutions.",
              },
              {
                id: "05",
                title: "Genetics & Biotechnology",
                desc: "Advancing crop varieties through genetics, plant breeding, and biopesticide development for resilient, high-yielding agriculture.",
              },
              {
                id: "06",
                title: "Safe Food for All",
                desc: "Ensuring every farmer can produce quality, chemical-free food — contributing to a healthier and disease-free society.",
              },
            ].map((v) => (
              <div
                key={v.id}
                className="bg-white rounded-2xl p-8 border border-[#DCDFE3] flex flex-col justify-between hover:shadow-xl hover:border-[#204d39]/40 transition-all duration-300 group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-bebas text-3xl text-[#F5B800]">
                      {v.id}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-[#F7F5F0] flex items-center justify-center group-hover:bg-[#204d39] transition-colors">
                      <svg className="w-4 h-4 text-[#204d39] group-hover:text-white transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                        <polyline points="17 6 23 6 23 12" />
                      </svg>
                    </div>
                  </div>
                  <h3 className="font-bebas text-2xl sm:text-3xl text-[#0F2318] tracking-wide">
                    {v.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#4A525C] leading-relaxed font-sans">
                    {v.desc}
                  </p>
                </div>
              </div>
            ))}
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
