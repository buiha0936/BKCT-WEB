"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

interface NavbarProps {
  lang: "vi" | "en";
  setLang: (lang: "vi" | "en") => void;
}

export default function Navbar({ lang, setLang }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#products", vi: "Sản phẩm", en: "Products" },
    { href: "#core-tech", vi: "Công nghệ lõi", en: "Core Tech" },
    { href: "#applications", vi: "Ứng dụng", en: "Applications" },
    { href: "#about", vi: "Về BKCT", en: "About BKCT" },
  ];

  const toggleLang = () => {
    setLang(lang === "vi" ? "en" : "vi");
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 border-b ${scrolled
        ? "bg-white/95 backdrop-blur-md border-slate-200"
        : "bg-white border-slate-200"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between gap-4">
        {/* Left: Official BKCT Logo & Bilingual Slogan */}
        <div className="flex items-center gap-3 min-w-0">
          <a
            href="#"
            className="flex items-center shrink-0 rounded-xs"
            aria-label="BKCT Home"
          >
            <Image
              src="/logo.png"
              alt="BKCT - Tinh hoa Vật lý, Trí tuệ Việt Nam"
              width={228}
              height={71}
              priority
              className="h-7 sm:h-9 w-auto object-contain"
            />
          </a>

          <div className="hidden xl:flex flex-col border-l border-slate-200 pl-3.5 py-0.5 min-w-0">
            <span className="text-[11px] font-bold text-[#0A2540] tracking-tight leading-tight whitespace-nowrap">
              Tinh hoa Vật lý — Trí tuệ Việt Nam
            </span>
            <span className="text-[10px] text-[#5A6A7E] tracking-tight leading-tight whitespace-nowrap">
              The Essence of Physics — Vietnamese Intellect
            </span>
          </div>
        </div>

        {/* Center: Desktop Navigation (Single clean row, uppercase tracked) */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3.5 py-2 text-[13px] font-medium uppercase tracking-[0.8px] text-[#333333] hover:text-[#008DEB] transition-colors whitespace-nowrap"
            >
              {lang === "vi" ? item.vi : item.en}
            </a>
          ))}
        </nav>

        {/* Right: Language Switcher & Pill CTA */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <button
            onClick={toggleLang}
            type="button"
            className="btn-press px-2.5 py-1 text-xs font-mono font-medium text-[#333333] hover:text-[#008DEB] border border-slate-200 rounded-full bg-slate-50"
            aria-label={`Switch to ${lang === "vi" ? "English" : "Tiếng Việt"}`}
          >
            <span className={lang === "vi" ? "font-bold text-[#008DEB]" : "text-slate-400"}>VI</span>
            <span className="text-slate-300 mx-1">/</span>
            <span className={lang === "en" ? "font-bold text-[#008DEB]" : "text-slate-400"}>EN</span>
          </button>

          <a
            href="#contact"
            className="btn-press inline-flex items-center justify-center px-5 py-2 text-[11px] font-bold uppercase tracking-[1.2px] rounded-full bg-[#008DEB] text-white hover:bg-[#0A2540] whitespace-nowrap"
          >
            {lang === "vi" ? "Liên hệ" : "Contact"}
          </a>
        </div>

        {/* Mobile Controls (< lg) */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={toggleLang}
            type="button"
            className="px-2.5 py-1.5 text-[11px] font-mono font-semibold border border-slate-200 rounded-full text-[#0A2540]"
            aria-label="Toggle language"
          >
            {lang.toUpperCase()}
          </button>

          <a
            href="#contact"
            className="px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[1px] rounded-full bg-[#008DEB] text-white"
          >
            {lang === "vi" ? "Liên hệ" : "Contact"}
          </a>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            type="button"
            className="p-2 text-[#0A2540] hover:text-[#008DEB] border border-slate-200 rounded-full"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-5 space-y-4">
          <div className="pb-3 border-b border-slate-100">
            <div className="text-xs font-bold text-[#0A2540]">
              Tinh hoa Vật lý — Trí tuệ Việt Nam
            </div>
            <div className="text-[11px] text-[#5A6A7E]">
              The Essence of Physics — Vietnamese Intellect
            </div>
          </div>

          <div className="flex flex-col space-y-1">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between py-2.5 px-2 text-sm font-medium uppercase tracking-[0.8px] text-[#0A2540] hover:text-[#008DEB] border-b border-slate-100 last:border-b-0"
              >
                <span>{lang === "vi" ? item.vi : item.en}</span>
                <span className="text-slate-400 text-xs">›</span>
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
