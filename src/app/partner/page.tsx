"use client";

import { useState } from "react";
import Image from "next/image";
import Footer from "@/components/Footer";

export default function PartnerPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="w-full bg-[#F7F5F0] overflow-x-hidden">
      {/* 1. HERO SECTION (Exact Figma: BECOME A PARTNER) */}
      <section className="relative w-full h-[340px] sm:h-[440px] lg:h-[500px] flex items-end bg-[#0A1910] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src="/assets/fe0679b7-e0e9-4fc1-87bc-9bd6b739d1ee.webp"
            alt="Become a Partner"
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
            BECOME A <span className="text-[#70AD47]">PARTNER</span>
          </h1>
        </div>
      </section>

      {/* 2. SPLIT CONTACT & CHANNEL PARTNER CARD (Exact Figma Node 2856:2881) */}
      <section id="contact" className="w-full py-12 sm:py-20 px-4 sm:px-10 lg:px-[120px]">
        <div className="mx-auto max-w-[1120px] bg-white rounded-[16px] sm:rounded-[20px] overflow-hidden border border-[#DCDFE3] shadow-lg grid grid-cols-1 lg:grid-cols-12">
          {/* Left Dark Green Directory Panel (#0F2318) */}
          <div className="lg:col-span-5 bg-[#0F2318] text-white p-7 sm:p-12 flex flex-col justify-center font-sans">
            <div className="space-y-6 sm:space-y-7">
              <div>
                <p className="text-base sm:text-lg font-medium text-white">
                  Queries
                </p>
                <a
                  href="mailto:connect@myagrarian.com"
                  className="text-sm sm:text-base text-[#E8E0D0] underline hover:text-[#FFC000] transition-colors mt-1 inline-block break-all"
                >
                  connect@myagrarian.com
                </a>
              </div>

              <div>
                <p className="text-base sm:text-lg font-medium text-white">
                  Customer Care No.
                </p>
                <a
                  href="tel:+9180764328671"
                  className="text-sm sm:text-base text-[#E8E0D0] hover:text-[#FFC000] transition-colors mt-1 inline-block"
                >
                  +91 80-764328671
                </a>
              </div>

              <div className="h-px bg-white/25 my-2" />

              <div>
                <p className="text-base sm:text-lg font-medium text-white">
                  Corporate Office
                </p>
                <p className="text-sm text-[#E8E0D0] leading-relaxed mt-1">
                  506, Fifth Floor, Welldone Tech Park, Sector-48, Gurgaon-122018
                </p>
              </div>

              <div>
                <p className="text-base sm:text-lg font-medium text-white">
                  Manufacturing Unit
                </p>
                <p className="text-sm text-[#E8E0D0] leading-relaxed mt-1">
                  Block RS. 1302, Paiki, Samarkha - Ajarpura Road, Ajarpura, Dist-Anand-388 310
                </p>
              </div>
            </div>
          </div>

          {/* Right White Channel Partner Form */}
          <div className="lg:col-span-7 bg-white p-7 sm:p-12 lg:p-14 flex flex-col justify-center font-sans">
            <h2 className="text-2xl sm:text-[32px] font-semibold text-[#0F2318] mb-6 sm:mb-8">
              Channel Partner
            </h2>

            {submitted ? (
              <div className="bg-[#EBF5EE] border border-[#204d39]/30 p-6 sm:p-8 rounded-xl">
                <div className="size-11 rounded-full bg-[#204d39] text-[#FFC000] flex items-center justify-center text-xl font-bold mb-3">
                  ✓
                </div>
                <h3 className="text-xl font-semibold text-[#0F2318]">
                  Thank You, {formData.name || "Partner"}!
                </h3>
                <p className="mt-2 text-sm text-[#4A525C] leading-relaxed">
                  Our regional distribution team has received your inquiry and
                  will contact you within 24 business hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-4 text-sm text-[#204d39] font-semibold underline"
                >
                  Submit another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Your name*"
                  aria-label="Your name"
                  className="w-full bg-white border border-[#DCDFE3] rounded-lg px-4 py-3 text-sm text-[#0F2318] placeholder:text-[#9EA6B1] focus:border-[#204d39] focus:outline-none transition-colors"
                />

                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="Your email*"
                  aria-label="Your email"
                  className="w-full bg-white border border-[#DCDFE3] rounded-lg px-4 py-3 text-sm text-[#0F2318] placeholder:text-[#9EA6B1] focus:border-[#204d39] focus:outline-none transition-colors"
                />

                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  placeholder="Contact Details*"
                  aria-label="Contact Details"
                  className="w-full bg-white border border-[#DCDFE3] rounded-lg px-4 py-3 text-sm text-[#0F2318] placeholder:text-[#9EA6B1] focus:border-[#204d39] focus:outline-none transition-colors"
                />

                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Message..."
                  aria-label="Message"
                  className="w-full bg-white border border-[#DCDFE3] rounded-lg px-4 py-3 text-sm text-[#0F2318] placeholder:text-[#9EA6B1] focus:border-[#204d39] focus:outline-none transition-colors resize-none"
                />

                <button
                  type="submit"
                  className="w-full bg-[#FFC000] hover:bg-[#E0B015] text-[#0F2318] font-semibold text-base py-3.5 rounded-lg transition-colors shadow-sm"
                >
                  Submit
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
