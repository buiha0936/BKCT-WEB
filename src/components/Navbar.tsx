"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

export type AboutTabId = "profile" | "factory" | "certificate";

interface NavbarProps {
  lang: "vi" | "en";
  setLang: (lang: "vi" | "en") => void;
  onSelectProduct: (idx: number) => void;
  onSelectAboutTab: (tab: AboutTabId) => void;
}

export default function Navbar({
  lang,
  setLang,
  onSelectProduct,
  onSelectAboutTab,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"products" | "about" | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const productItems = [
    {
      idx: 0,
      vi: "Thiết bị chụp hình cắt lớp CT",
      en: "CT Tomography Systems",
    },
    {
      idx: 1,
      vi: "Thiết bị chụp ảnh bức xạ",
      en: "Radiation Imaging Systems",
    },
    {
      idx: 2,
      vi: "Đầu dò bức xạ",
      en: "Radiation Detectors",
    },
    {
      idx: 3,
      vi: "Thiết bị đo lường điều khiển bức xạ trong công nghiệp",
      en: "Industrial Radiation Measurement & Control",
    },
  ];

  const aboutItems: { id: AboutTabId; vi: string; en: string }[] = [
    { id: "profile", vi: "Company Profile", en: "Company Profile" },
    { id: "factory", vi: "Factory", en: "Factory" },
    { id: "certificate", vi: "Certificate", en: "Certificate" },
  ];

  const handleProductClick = (idx: number) => {
    onSelectProduct(idx);
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  };

  const handleAboutClick = (tab: AboutTabId) => {
    onSelectAboutTab(tab);
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 border-b ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-slate-200"
          : "bg-white border-slate-200"
      }`}
    >
      <div className="container-fluid h-20 sm:h-24 flex items-center justify-between gap-4">
        {/* Left: Official BKCT Logo & Bilingual Slogan */}
        <div className="flex items-center gap-3.5 min-w-0">
          <a
            href="#home"
            className="flex items-center shrink-0"
            aria-label="BKCT Home"
          >
            <Image
              src="/logo.png"
              alt="BKCT - Tinh hoa Vật lý, Trí tuệ Việt Nam"
              width={228}
              height={71}
              priority
              className="h-9 sm:h-11 w-auto object-contain"
            />
          </a>

          <div className="hidden 2xl:flex flex-col border-l border-slate-200 pl-4 py-0.5 min-w-0">
            <span className="text-sm font-bold text-[#0A2540] tracking-tight leading-tight whitespace-nowrap">
              Tinh hoa Vật lý — Trí tuệ Việt Nam
            </span>
            <span className="text-xs text-[#5A6A7E] tracking-tight leading-tight whitespace-nowrap">
              The Essence of Physics — Vietnamese Intellect
            </span>
          </div>
        </div>

        {/* Center: Desktop Navigation — 5 Tabs: Home, Sản phẩm, Tin tức, Về BKCT, Contact */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
          <a
            href="#home"
            className="px-3.5 py-2 text-sm xl:text-[15px] font-semibold uppercase tracking-[0.6px] text-[#333333] hover:text-[#008DEB] transition-colors whitespace-nowrap"
          >
            Home
          </a>

          {/* Sản phẩm Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("products")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <a
              href="#products"
              className="inline-flex items-center gap-1 px-3.5 py-2 text-sm xl:text-[15px] font-semibold uppercase tracking-[0.6px] text-[#333333] hover:text-[#008DEB] transition-colors whitespace-nowrap"
            >
              <span>{lang === "vi" ? "Sản phẩm" : "Products"}</span>
              <span className="text-xs">▾</span>
            </a>

            {openDropdown === "products" && (
              <div className="absolute left-0 top-full pt-1 w-[400px] z-50">
                <div className="bg-white border border-slate-200 shadow-sm divide-y divide-slate-100">
                  {productItems.map((item) => (
                    <a
                      key={item.idx}
                      href="#products"
                      onClick={() => handleProductClick(item.idx)}
                      className="block px-5 py-3.5 text-sm font-medium text-[#0A2540] hover:bg-[#F5F8FB] hover:text-[#008DEB] transition-colors"
                    >
                      {lang === "vi" ? item.vi : item.en}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <a
            href="#news"
            className="px-3.5 py-2 text-sm xl:text-[15px] font-semibold uppercase tracking-[0.6px] text-[#333333] hover:text-[#008DEB] transition-colors whitespace-nowrap"
          >
            {lang === "vi" ? "Tin tức" : "News"}
          </a>

          {/* Về BKCT Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("about")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <a
              href="#about"
              className="inline-flex items-center gap-1 px-3.5 py-2 text-sm xl:text-[15px] font-semibold uppercase tracking-[0.6px] text-[#333333] hover:text-[#008DEB] transition-colors whitespace-nowrap"
            >
              <span>{lang === "vi" ? "Về BKCT" : "About BKCT"}</span>
              <span className="text-xs">▾</span>
            </a>

            {openDropdown === "about" && (
              <div className="absolute left-0 top-full pt-1 w-64 z-50">
                <div className="bg-white border border-slate-200 shadow-sm divide-y divide-slate-100">
                  {aboutItems.map((item) => (
                    <a
                      key={item.id}
                      href="#about"
                      onClick={() => handleAboutClick(item.id)}
                      className="block px-5 py-3.5 text-sm font-medium text-[#0A2540] hover:bg-[#F5F8FB] hover:text-[#008DEB] transition-colors"
                    >
                      {lang === "vi" ? item.vi : item.en}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <a
            href="#contact"
            className="px-3.5 py-2 text-sm xl:text-[15px] font-semibold uppercase tracking-[0.6px] text-[#333333] hover:text-[#008DEB] transition-colors whitespace-nowrap"
          >
            Contact
          </a>
        </nav>

        {/* Right: Language Switcher & Contact Pill */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <button
            onClick={() => setLang(lang === "vi" ? "en" : "vi")}
            type="button"
            className="btn-press px-3.5 py-1.5 text-sm font-mono font-medium text-[#333333] hover:text-[#008DEB] border border-slate-200 rounded-full bg-slate-50"
            aria-label={`Switch to ${lang === "vi" ? "English" : "Tiếng Việt"}`}
          >
            <span className={lang === "vi" ? "font-bold text-[#008DEB]" : "text-slate-400"}>VI</span>
            <span className="text-slate-300 mx-1.5">/</span>
            <span className={lang === "en" ? "font-bold text-[#008DEB]" : "text-slate-400"}>EN</span>
          </button>

          <a
            href="#contact"
            className="btn-press inline-flex items-center justify-center px-6 py-2.5 text-xs font-bold uppercase tracking-[1.2px] rounded-full bg-[#008DEB] text-white hover:bg-[#0A2540] whitespace-nowrap"
          >
            {lang === "vi" ? "Liên hệ ngay" : "Contact Us"}
          </a>
        </div>

        {/* Mobile Controls (< lg) */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={() => setLang(lang === "vi" ? "en" : "vi")}
            type="button"
            className="px-3 py-1.5 text-xs font-mono font-semibold border border-slate-200 rounded-full text-[#0A2540]"
            aria-label="Toggle language"
          >
            {lang.toUpperCase()}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            type="button"
            className="p-2.5 text-[#0A2540] hover:text-[#008DEB] border border-slate-200 rounded-full"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Full-Width Clean Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-5 py-5 space-y-4 max-h-[80vh] overflow-y-auto">
          <div className="pb-3 border-b border-slate-100">
            <div className="text-sm font-bold text-[#0A2540]">
              Tinh hoa Vật lý — Trí tuệ Việt Nam
            </div>
            <div className="text-xs text-[#5A6A7E]">
              The Essence of Physics — Vietnamese Intellect
            </div>
          </div>

          <div className="flex flex-col space-y-2">
            <a
              href="#home"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-base font-bold uppercase text-[#0A2540] border-b border-slate-100"
            >
              Home
            </a>

            <div className="py-2 border-b border-slate-100 space-y-2">
              <div className="text-base font-bold uppercase text-[#0A2540]">
                {lang === "vi" ? "Sản phẩm" : "Products"}
              </div>
              <div className="pl-3 space-y-2">
                {productItems.map((item) => (
                  <a
                    key={item.idx}
                    href="#products"
                    onClick={() => handleProductClick(item.idx)}
                    className="block text-sm text-[#333333] hover:text-[#008DEB]"
                  >
                    › {lang === "vi" ? item.vi : item.en}
                  </a>
                ))}
              </div>
            </div>

            <a
              href="#news"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-base font-bold uppercase text-[#0A2540] border-b border-slate-100"
            >
              {lang === "vi" ? "Tin tức" : "News"}
            </a>

            <div className="py-2 border-b border-slate-100 space-y-2">
              <div className="text-base font-bold uppercase text-[#0A2540]">
                {lang === "vi" ? "Về BKCT" : "About BKCT"}
              </div>
              <div className="pl-3 space-y-2">
                {aboutItems.map((item) => (
                  <a
                    key={item.id}
                    href="#about"
                    onClick={() => handleAboutClick(item.id)}
                    className="block text-sm text-[#333333] hover:text-[#008DEB]"
                  >
                    › {lang === "vi" ? item.vi : item.en}
                  </a>
                ))}
              </div>
            </div>

            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-base font-bold uppercase text-[#008DEB]"
            >
              Contact
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
