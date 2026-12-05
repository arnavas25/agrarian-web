import Image from "next/image";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";

const visionCards = [
  {
    title: "Zero Residue Farming",
    desc: "Promoting farming solutions that ensure zero chemical residue — protecting soil, water, air, and the entire food chain.",
  },
  {
    title: "Integrated Bio Agriculture",
    desc: "Providing integrated bio-agriculture and farm management solutions that ensure purity and reliability for farmers.",
  },
  {
    title: "World-Class Distribution",
    desc: "Building a world-class infrastructure and network for biotechnology products that are effective, non-poisonous, and eco-friendly.",
  },
  {
    title: "Farmer ROI & Yield",
    desc: "Maximising farmers' return on investment by enabling stronger, healthier crops and delivering high-quality farm management solutions.",
  },
  {
    title: "Genetics & Biotechnology",
    desc: "Advancing crop varieties through genetics, plant breeding, and biopesticide development for resilient, high-yielding agriculture.",
  },
  {
    title: "Safe Food for All",
    desc: "Ensuring every farmer can produce quality, chemical-free food — contributing to a healthier and disease-free society.",
  },
];

const coreValues = [
  "Safety & Health",
  "Sustainability",
  "Protecting the Planet",
  "Ethical Practices",
];

export default function AboutPage() {
  return (
    <main className="w-full bg-[#F7F5F0] overflow-x-hidden">
      {/* 1. HERO SECTION (Exact Figma: ABOUT Us left-aligned on apple banner) */}
      <section className="relative w-full h-[360px] sm:h-[460px] lg:h-[520px] flex items-end bg-[#0A1910] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src="/assets/00086ba3-375f-4410-82f8-cdb0dbf1e82a.webp"
            alt="About Agrarian Agriculture Field"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/20" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/45" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1440px] w-full px-5 sm:px-10 lg:px-[120px] pb-10 sm:pb-14">
          <h1 className="font-bebas text-5xl sm:text-7xl lg:text-[72px] text-white tracking-tight leading-none uppercase">
            ABOUT <span className="text-[#70AD47]">Us</span>
          </h1>
        </div>
      </section>

      {/* 2. EDITORIAL INTRO + PHOTO (Exact Figma 2-col layout) */}
      <section className="w-full py-14 sm:py-24 bg-[#F7F5F0]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-[120px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-7">
              <p className="text-lg sm:text-2xl lg:text-[26px] text-[#204D39] leading-relaxed font-normal font-sans">
                Agrarian is an integrated agriculture solutions provider founded
                in 2018 in Haryana with a mission to promote Zero Residue Farming
                and restore balance between productivity and sustainability. We
                work closely with farmers to reduce dependence on chemical inputs
                and adopt safe, eco-friendly alternatives that protect soil
                health, biodiversity, and the food chain.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative w-full h-[260px] sm:h-[340px] rounded-xl overflow-hidden shadow-md bg-[#E6E6E6]">
                <Image
                  src="/assets/ff89fe62-d1c0-455a-82f5-82936560c6c5.webp"
                  alt="Agrarian Sustainable Field Operations"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR CORE VALUE (Split Dark Panel + Field Photo + Overlapping White Card matching Figma) */}
      <section className="relative w-full min-h-[540px] sm:min-h-[680px] flex items-center overflow-hidden bg-[#0F2318]">
        {/* Left Dark Green Block & Right Wide Field Photo */}
        <div className="absolute inset-0 grid grid-cols-1 lg:grid-cols-12 pointer-events-none">
          <div className="hidden lg:block lg:col-span-3 bg-[#0F2318]" />
          <div className="col-span-1 lg:col-span-9 relative h-full">
            <Image
              src="/assets/fe0679b7-e0e9-4fc1-87bc-9bd6b739d1ee.webp"
              alt="Farm Field Tea & Crop Rows"
              fill
              sizes="(max-width: 1024px) 100vw, 75vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/20" />
          </div>
        </div>

        {/* Overlapping White Card */}
        <div className="relative z-10 mx-auto max-w-[1440px] w-full px-5 sm:px-10 lg:px-[120px] py-14 sm:py-20">
          <div className="bg-white rounded-[4px] shadow-2xl p-8 sm:p-14 max-w-[540px]">
            <h2 className="font-bebas text-3xl sm:text-5xl text-[#0F2318] uppercase leading-none mb-8">
              OUR CORE <span className="text-[#70AD47]">VALUE</span>
            </h2>

            <ul className="space-y-4 sm:space-y-5 font-sans">
              {coreValues.map((val, idx) => (
                <li
                  key={idx}
                  className="flex items-center gap-3.5 text-base sm:text-xl text-[#1B1E22] font-medium"
                >
                  <span className="text-[#70AD47] font-bold text-lg">✓</span>
                  <span>{val}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. OUR VISION SECTION (Cream BG + 6 White Cards matching Figma) */}
      <section id="vision" className="w-full py-16 sm:py-24 bg-[#F7F5F0]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-[120px]">
          <h2 className="font-bebas text-3xl sm:text-5xl text-[#0F2318] uppercase mb-8 sm:mb-12">
            OUR <span className="text-[#70AD47]">VISION</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {visionCards.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#F7F5F0] border border-[#DCDFE3] rounded-xl p-6 sm:p-8 flex flex-col justify-between hover:bg-white hover:shadow-md transition-all"
              >
                <div>
                  <div className="w-11 h-11 rounded-lg bg-[#0F2318] flex items-center justify-center mb-5">
                    <svg
                      className="w-5 h-5 text-[#FFC000]"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      viewBox="0 0 24 24"
                    >
                      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                      <polyline points="17 6 23 6 23 12" />
                    </svg>
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-[#70AD47] font-sans">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-[#4A525C] leading-relaxed font-sans">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA & FOOTER */}
      <CTASection />
      <Footer />
    </main>
  );
}
