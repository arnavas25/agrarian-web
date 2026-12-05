"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const solutionsRef = useRef<HTMLDivElement>(null);
  const moreRef = useRef<HTMLDivElement>(null);
  const solutionsHoverRef = useRef<number>(0);
  const moreHoverRef = useRef<number>(0);

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (solutionsRef.current && !solutionsRef.current.contains(event.target as Node)) {
        setSolutionsOpen(false);
      }
      if (moreRef.current && !moreRef.current.contains(event.target as Node)) {
        setMoreOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setSolutionsOpen(false);
    setMoreOpen(false);
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#f6f6f4] border-b border-[#9ea6b1]/40 shadow-sm">
      <div className="w-full max-w-[1440px] mx-auto h-[64px] sm:h-[80px] px-4 sm:px-8 lg:px-12 xl:px-[120px] flex items-center justify-between">
        {/* 1. Brand Logo (Left) */}
        <Link
          href="/"
          className="flex items-center shrink-0 hover:opacity-90 transition-opacity"
          title="Agrarian - Zero Residue Farming"
        >
          <div className="h-[36px] sm:h-[42px] w-[95px] sm:w-[105px] relative">
            <img
              src="/assets/621295c5-9976-4640-b949-c4f9a310e920.svg"
              alt="Agrarian Logo"
              className="w-full h-full object-contain"
            />
          </div>
        </Link>

        {/* 2. Desktop Navigation Links (Center - Evenly Spaced) */}
        <nav className="hidden lg:flex items-center justify-center gap-7 xl:gap-9 2xl:gap-11">
          {/* About Us */}
          <Link
            href="/about"
            className={`font-['Roboto',sans-serif] text-[15px] xl:text-[16px] font-medium transition-colors ${
              pathname === "/about"
                ? "text-[#204d39] font-bold"
                : "text-black hover:text-[#204d39]"
            }`}
          >
            About Us
          </Link>

          {/* Our Solutions Dropdown */}
          <div
            ref={solutionsRef}
            className="relative"
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse" && !solutionsOpen) {
                solutionsHoverRef.current = Date.now();
                setSolutionsOpen(true);
              }
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === "mouse") setSolutionsOpen(false);
            }}
          >
            <button
              type="button"
              onClick={() => {
                if (solutionsOpen && Date.now() - solutionsHoverRef.current < 350) return;
                setSolutionsOpen((prev) => !prev);
              }}
              className={`flex items-center gap-1.5 font-['Roboto',sans-serif] text-[15px] xl:text-[16px] font-medium transition-colors py-2 touch-manipulation ${
                pathname === "/solutions" || pathname.startsWith("/products")
                  ? "text-[#204d39] font-bold"
                  : "text-black hover:text-[#204d39]"
              }`}
              aria-expanded={solutionsOpen}
            >
              <span>Our solutions</span>
              <svg
                className={`w-4 h-4 transition-transform duration-200 ${
                  solutionsOpen ? "rotate-180 text-[#204d39]" : "text-black"
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            {/* Dropdown Menu */}
            {solutionsOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[300px] z-50">
                <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 py-3 overflow-hidden">
                  <div className="px-4 py-2 border-b border-gray-100">
                    <p className="text-xs uppercase font-bold tracking-wider text-gray-400">
                      Agrarian Solutions
                    </p>
                  </div>
                  <Link
                    href="/solutions"
                    className="block px-4 py-2.5 text-sm text-gray-800 hover:bg-[#f6f6f4] hover:text-[#204d39] transition-colors"
                  >
                    <p className="font-semibold">All Solutions Overview</p>
                    <p className="text-xs text-gray-500">
                      Zero residue biological & chemical systems
                    </p>
                  </Link>
                  <Link
                    href="/products"
                    className="block px-4 py-2.5 text-sm text-gray-800 hover:bg-[#f6f6f4] hover:text-[#204d39] transition-colors"
                  >
                    <p className="font-semibold">Products Catalog (10 Products)</p>
                    <p className="text-xs text-gray-500">
                      Explore full biological & agrochemical portfolio
                    </p>
                  </Link>
                  <Link
                    href="/products/beauver"
                    className="block px-4 py-2.5 text-sm text-gray-800 hover:bg-[#f6f6f4] hover:text-[#204d39] transition-colors"
                  >
                    <p className="font-semibold">Beauver (Bio Insecticide)</p>
                    <p className="text-xs text-gray-500">
                      Targeted biological pest management
                    </p>
                  </Link>
                  <Link
                    href="/products/bravo"
                    className="block px-4 py-2.5 text-sm text-gray-800 hover:bg-[#f6f6f4] hover:text-[#204d39] transition-colors"
                  >
                    <p className="font-semibold">Bravo (Crop Protectant)</p>
                    <p className="text-xs text-gray-500">
                      Control BPH & Whiteflies
                    </p>
                  </Link>
                  <Link
                    href="/products/crobia"
                    className="block px-4 py-2.5 text-sm text-gray-800 hover:bg-[#f6f6f4] hover:text-[#204d39] transition-colors"
                  >
                    <p className="font-semibold">Crobia (Soil Amendment)</p>
                    <p className="text-xs text-gray-500">
                      Microbial biodiversity enhancer
                    </p>
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Sustainability (Links to dedicated /sustainability page) */}
          <Link
            href="/sustainability"
            className={`font-['Roboto',sans-serif] text-[15px] xl:text-[16px] font-medium transition-colors whitespace-nowrap ${
              pathname === "/sustainability"
                ? "text-[#204d39] font-bold"
                : "text-black hover:text-[#204d39]"
            }`}
          >
            Sustainability
          </Link>

          {/* News & Insights (Links to dedicated /news page) */}
          <Link
            href="/news"
            className={`font-['Roboto',sans-serif] text-[15px] xl:text-[16px] font-medium transition-colors whitespace-nowrap ${
              pathname === "/news"
                ? "text-[#204d39] font-bold"
                : "text-black hover:text-[#204d39]"
            }`}
          >
            News & Insights
          </Link>

          {/* More Dropdown (Includes Our Gallery) */}
          <div
            ref={moreRef}
            className="relative"
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse" && !moreOpen) {
                moreHoverRef.current = Date.now();
                setMoreOpen(true);
              }
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === "mouse") setMoreOpen(false);
            }}
          >
            <button
              type="button"
              onClick={() => {
                if (moreOpen && Date.now() - moreHoverRef.current < 350) return;
                setMoreOpen((prev) => !prev);
              }}
              className={`flex items-center gap-1.5 font-['Roboto',sans-serif] text-[15px] xl:text-[16px] font-medium transition-colors py-2 touch-manipulation ${
                pathname === "/gallery" || pathname === "/partner"
                  ? "text-[#204d39] font-bold"
                  : "text-black hover:text-[#204d39]"
              }`}
              aria-expanded={moreOpen}
            >
              <span>More</span>
              <svg
                className={`w-4 h-4 transition-transform duration-200 ${
                  moreOpen ? "rotate-180 text-[#204d39]" : "text-black"
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            {/* More Menu Dropdown */}
            {moreOpen && (
              <div className="absolute right-0 top-full pt-2 w-[270px] z-50">
                <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 py-3 overflow-hidden">
                  <Link
                    href="/gallery"
                    className={`block px-4 py-2.5 text-sm transition-colors ${
                      pathname === "/gallery"
                        ? "bg-[#EBF5EE] text-[#204d39] font-semibold"
                        : "text-gray-800 hover:bg-[#f6f6f4] hover:text-[#204d39]"
                    }`}
                  >
                    <p className="font-semibold">Our Gallery</p>
                    <p className="text-xs text-gray-500">
                      Field photographs, events & trials
                    </p>
                  </Link>

                  <div className="h-px bg-gray-100 my-1 mx-3" />

                  <Link
                    href="/partner"
                    className="block px-4 py-2.5 text-sm text-gray-800 hover:bg-[#f6f6f4] hover:text-[#204d39] transition-colors"
                  >
                    <p className="font-semibold">Become a Partner</p>
                    <p className="text-xs text-gray-500">
                      Channel dealership & distribution
                    </p>
                  </Link>
                  <Link
                    href="/partner#contact"
                    className="block px-4 py-2.5 text-sm text-gray-800 hover:bg-[#f6f6f4] hover:text-[#204d39] transition-colors"
                  >
                    <p className="font-semibold">Direct Contact</p>
                    <p className="text-xs text-gray-500">
                      Corporate office & manufacturing
                    </p>
                  </Link>
                  <a
                    href="tel:+9180764328671"
                    className="block px-4 py-2.5 text-sm text-gray-800 hover:bg-[#f6f6f4] hover:text-[#204d39] transition-colors"
                  >
                    <p className="font-semibold">Customer Care</p>
                    <p className="text-xs text-gray-500">+91 80-764328671</p>
                  </a>
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* 3. Contact Us Button (Right) */}
        <div className="hidden lg:flex items-center shrink-0">
          <Link
            href="/partner"
            className="bg-[#204d39] hover:bg-[#163a24] text-white font-['Roboto',sans-serif] text-[15px] xl:text-[16px] font-medium h-[41px] px-[24px] flex items-center justify-center rounded-[20px] transition-all duration-200 shadow-sm hover:shadow active:scale-95 whitespace-nowrap"
          >
            Contact Us
          </Link>
        </div>

        {/* Mobile Hamburger Controls (< lg) */}
        <div className="lg:hidden flex items-center gap-2">
          <Link
            href="/partner"
            className="bg-[#204d39] text-white text-xs font-semibold px-3.5 py-1.5 rounded-full hover:bg-[#163a24] transition-colors shadow-sm"
          >
            Contact
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="p-1.5 text-[#0F2318] hover:text-[#204d39] transition-colors rounded-lg focus:outline-none touch-manipulation"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6.5h16M4 12h16M4 17.5h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#f6f6f4] border-t border-[#9ea6b1]/50 px-5 sm:px-8 py-5 space-y-2 max-h-[calc(100vh-64px)] overflow-y-auto shadow-xl">
          <Link
            href="/"
            className={`block py-2.5 px-3 rounded-lg text-base font-medium transition-colors ${
              pathname === "/" ? "bg-[#204d39]/10 text-[#204d39] font-bold" : "text-black hover:text-[#204d39]"
            }`}
          >
            Home
          </Link>
          <Link
            href="/about"
            className={`block py-2.5 px-3 rounded-lg text-base font-medium transition-colors ${
              pathname === "/about" ? "bg-[#204d39]/10 text-[#204d39] font-bold" : "text-black hover:text-[#204d39]"
            }`}
          >
            About Us
          </Link>
          <Link
            href="/solutions"
            className={`block py-2.5 px-3 rounded-lg text-base font-medium transition-colors ${
              pathname === "/solutions" ? "bg-[#204d39]/10 text-[#204d39] font-bold" : "text-black hover:text-[#204d39]"
            }`}
          >
            Our Solutions
          </Link>
          <div className="ml-3 pl-3 border-l-2 border-[#204d39]/40 space-y-1.5 py-1">
            <Link
              href="/products"
              className={`block py-1.5 text-sm transition-colors ${
                pathname === "/products" ? "text-[#204d39] font-bold" : "text-gray-700 hover:text-[#204d39]"
              }`}
            >
              • Products Catalog (10 Products)
            </Link>
            <Link
              href="/products/beauver"
              className={`block py-1.5 text-sm transition-colors ${
                pathname === "/products/beauver" ? "text-[#204d39] font-bold" : "text-gray-700 hover:text-[#204d39]"
              }`}
            >
              • Beauver (Bio Insecticide)
            </Link>
            <Link
              href="/products/bravo"
              className={`block py-1.5 text-sm transition-colors ${
                pathname === "/products/bravo" ? "text-[#204d39] font-bold" : "text-gray-700 hover:text-[#204d39]"
              }`}
            >
              • Bravo (Crop Protectant)
            </Link>
            <Link
              href="/products/crobia"
              className={`block py-1.5 text-sm transition-colors ${
                pathname === "/products/crobia" ? "text-[#204d39] font-bold" : "text-gray-700 hover:text-[#204d39]"
              }`}
            >
              • Crobia (Soil Amendment)
            </Link>
          </div>
          <Link
            href="/sustainability"
            className={`block py-2.5 px-3 rounded-lg text-base font-medium transition-colors ${
              pathname === "/sustainability" ? "bg-[#204d39]/10 text-[#204d39] font-bold" : "text-black hover:text-[#204d39]"
            }`}
          >
            Sustainability
          </Link>
          <Link
            href="/news"
            className={`block py-2.5 px-3 rounded-lg text-base font-medium transition-colors ${
              pathname === "/news" ? "bg-[#204d39]/10 text-[#204d39] font-bold" : "text-black hover:text-[#204d39]"
            }`}
          >
            News & Insights
          </Link>
          <Link
            href="/gallery"
            className={`block py-2.5 px-3 rounded-lg text-base font-medium transition-colors ${
              pathname === "/gallery" ? "bg-[#204d39]/10 text-[#204d39] font-bold" : "text-black hover:text-[#204d39]"
            }`}
          >
            Our Gallery
          </Link>
          <Link
            href="/partner"
            className={`block py-2.5 px-3 rounded-lg text-base font-medium transition-colors ${
              pathname === "/partner" ? "bg-[#204d39]/10 text-[#204d39] font-bold" : "text-black hover:text-[#204d39]"
            }`}
          >
            Become a Partner
          </Link>
          <div className="pt-2">
            <Link
              href="/partner"
              className="block text-center bg-[#204d39] hover:bg-[#163a24] text-white py-3 rounded-full font-semibold shadow transition-all active:scale-95"
            >
              Contact Us Today
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
