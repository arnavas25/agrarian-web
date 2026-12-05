"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";

export default function PartnerPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    state: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="w-full bg-[#F7F5F0] overflow-x-hidden">
      {/* 1. HERO SECTION (Exact Figma Apple Branch Header) */}
      <section className="relative w-full h-[380px] sm:h-[480px] lg:h-[540px] flex items-end bg-[#0A1910] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src="/assets/00086ba3-375f-4410-82f8-cdb0dbf1e82a.webp"
            alt="Become a Partner Header"
            fill
            priority
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1200px] w-full px-5 sm:px-10 pb-10 sm:pb-16">
          <h1 className="font-bebas text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-white tracking-tight leading-none">
            BECOME A <span className="text-[#F5B800]">PARTNER</span>
          </h1>
          <p className="mt-3 sm:mt-4 text-sm sm:text-lg text-white/90 max-w-xl font-light font-sans">
            Join India&apos;s leading network for Zero Residue Farming inputs, biotechnology products, and channel finance solutions.
          </p>
        </div>
      </section>

      {/* 2. SPLIT CONTACT & CHANNEL PARTNER CARD (Exact Figma Node 2856:2881) */}
      <section className="w-full py-12 sm:py-24 px-4 sm:px-10">
        <div className="mx-auto max-w-[1120px] bg-white rounded-[20px] sm:rounded-[24px] overflow-hidden border border-[#DCDFE3] shadow-xl grid grid-cols-1 lg:grid-cols-12 min-h-[680px]">
          {/* Left Column (5 cols): Dark Green Info Card (#1a3a2a) */}
          <div className="lg:col-span-5 bg-[#1a3a2a] text-white p-6 sm:p-10 lg:p-14 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#f5c518] block mb-2 font-sans">
                Contact Directory
              </span>
              <h2 className="font-bebas text-3xl sm:text-4xl text-white tracking-wide">
                Direct Contact
              </h2>

              <div className="mt-8 sm:mt-10 space-y-6 sm:space-y-8 font-sans">
                {/* Queries */}
                <div>
                  <p className="text-[11px] sm:text-xs font-bold uppercase text-white/60 tracking-wider">Queries</p>
                  <a
                    href="mailto:connect@myagrarian.com"
                    className="text-sm sm:text-base text-white hover:text-[#f5c518] transition-colors mt-1 block font-medium break-all"
                  >
                    connect@myagrarian.com
                  </a>
                </div>

                {/* Customer Care */}
                <div>
                  <p className="text-[11px] sm:text-xs font-bold uppercase text-white/60 tracking-wider">Customer Care No.</p>
                  <a
                    href="tel:+9180764328671"
                    className="text-sm sm:text-base text-white hover:text-[#f5c518] transition-colors mt-1 block font-medium"
                  >
                    +91 80-764328671
                  </a>
                </div>

                <div className="h-px bg-white/15 my-4 sm:my-6" />

                {/* Corporate Office */}
                <div>
                  <p className="text-[11px] sm:text-xs font-bold uppercase text-white/60 tracking-wider">Corporate Office</p>
                  <p className="text-xs sm:text-sm text-white/80 leading-relaxed mt-1">
                    506, Fifth Floor, Welldone Tech Park, Sector-48, Gurgaon-122018
                  </p>
                </div>

                {/* Manufacturing Unit */}
                <div>
                  <p className="text-[11px] sm:text-xs font-bold uppercase text-white/60 tracking-wider">Manufacturing Unit</p>
                  <p className="text-xs sm:text-sm text-white/80 leading-relaxed mt-1">
                    Block RS. 1302, Paiki, Samarkha - Ajarpura Road, Ajarpura, Dist-Anand-388 310
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 sm:mt-10 pt-5 sm:pt-6 border-t border-white/10 text-xs text-white/50 font-sans">
              Agrarian Crop Solutions Private Limited
            </div>
          </div>

          {/* Right Column (7 cols): Channel Partner Inquiry Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-10 lg:p-14 flex flex-col justify-center">
            <h2 className="font-bebas text-3xl sm:text-5xl text-[#0F2318] tracking-wide">
              CHANNEL <span className="text-[#70ad47]">PARTNER</span>
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#737F8F] font-sans">
              Fill in your details below to become an authorized Agrarian dealer or distributor.
            </p>

            {submitted ? (
              <div className="mt-6 sm:mt-8 bg-[#EBF5EE] border border-[#204d39]/30 p-6 sm:p-8 rounded-2xl">
                <div className="size-12 rounded-full bg-[#204d39] text-[#f5c518] flex items-center justify-center text-2xl font-bold mb-4">
                  ✓
                </div>
                <h3 className="font-bebas text-2xl sm:text-3xl text-[#0F2318]">
                  Thank You, {formData.name || "Partner"}!
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#4A525C] font-sans leading-relaxed">
                  Our regional distribution team has received your application and will contact you within 24 business hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-5 sm:mt-6 text-xs sm:text-sm text-[#204d39] font-bold underline font-sans"
                >
                  Submit another application
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 sm:mt-8 space-y-4 sm:space-y-5 font-sans">
                <div>
                  <label htmlFor="name" className="block text-xs uppercase font-bold text-gray-600 tracking-wider mb-1">
                    Your Name *
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your full name"
                    className="w-full bg-[#F7F5F0] border border-[#DCDFE3] rounded-xl px-4 py-3 text-base sm:text-sm text-[#0F2318] focus:border-[#204d39] focus:outline-none transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="block text-xs uppercase font-bold text-gray-600 tracking-wider mb-1">
                      Email ID *
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. name@dealership.com"
                      className="w-full bg-[#F7F5F0] border border-[#DCDFE3] rounded-xl px-4 py-3 text-base sm:text-sm text-[#0F2318] focus:border-[#204d39] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-xs uppercase font-bold text-gray-600 tracking-wider mb-1">
                      Contact Number *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full bg-[#F7F5F0] border border-[#DCDFE3] rounded-xl px-4 py-3 text-base sm:text-sm text-[#0F2318] focus:border-[#204d39] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="state" className="block text-xs uppercase font-bold text-gray-600 tracking-wider mb-1">
                    Select State / Territory *
                  </label>
                  <select
                    id="state"
                    required
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className="w-full bg-[#F7F5F0] border border-[#DCDFE3] rounded-xl px-4 py-3 text-base sm:text-sm text-[#0F2318] focus:border-[#204d39] focus:outline-none transition-colors"
                  >
                    <option value="">Choose State</option>
                    <option value="Haryana">Haryana</option>
                    <option value="Punjab">Punjab</option>
                    <option value="Rajasthan">Rajasthan</option>
                    <option value="Uttar Pradesh">Uttar Pradesh</option>
                    <option value="Madhya Pradesh">Madhya Pradesh</option>
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Gujarat">Gujarat</option>
                    <option value="Odisha">Odisha</option>
                    <option value="Chhattisgarh">Chhattisgarh</option>
                    <option value="Other">Other Region</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs uppercase font-bold text-gray-600 tracking-wider mb-1">
                    Message / Current Dealership Details
                  </label>
                  <textarea
                    id="message"
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your dealership, retail touchpoints, or region..."
                    className="w-full bg-[#F7F5F0] border border-[#DCDFE3] rounded-xl px-4 py-3 text-base sm:text-sm text-[#0F2318] focus:border-[#204d39] focus:outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#204d39] hover:bg-[#163a24] text-white font-bold text-sm py-3.5 sm:py-4 rounded-xl transition-all shadow-md active:scale-95"
                >
                  Submit Partnership Application →
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 3. READY TO GO WITH NATURE? CTA BANNER */}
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

      {/* 4. FOOTER */}
      <Footer />
    </main>
  );
}
