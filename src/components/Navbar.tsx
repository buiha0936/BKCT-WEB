"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLang } from "./LangProvider";
import { PRODUCT_LINES } from "@/data/products";

export default function Navbar() {
  const { lang, setLang } = useLang();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"products" | "about" | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const aboutItems = [
    { href: "/ve-bkct/company-profile", label: "Company Profile" },
    { href: "/ve-bkct/factory", label: "Factory" },
    { href: "/ve-bkct/certificate", label: "Certificate" },
  ];

  const closeAll = () => {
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
          <Link
            href="/"
            onClick={closeAll}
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
          </Link>

          <div className="hidden 2xl:flex flex-col border-l border-slate-200 pl-4 py-0.5 min-w-0">
            <span className="text-sm font-bold text-[#0A2540] tracking-tight leading-tight whitespace-nowrap">
              Tinh hoa Vật lý — Trí tuệ Việt Nam
            </span>
            <span className="text-xs text-[#5A6A7E] tracking-tight leading-tight whitespace-nowrap">
              The Essence of Physics — Vietnamese Intellect
            </span>
          </div>
        </div>

        {/* Center: Desktop Navigation — 5 Dedicated Route Tabs */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
          <Link
            href="/"
            onClick={closeAll}
            className="px-3.5 py-2 text-sm xl:text-[15px] font-semibold uppercase tracking-[0.6px] text-[#333333] hover:text-[#008DEB] transition-colors whitespace-nowrap"
          >
            Home
          </Link>

          {/* Sản phẩm Dropdown -> Dedicated Product Pages */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("products")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <Link
              href="/san-pham"
              onClick={closeAll}
              className="inline-flex items-center gap-1 px-3.5 py-2 text-sm xl:text-[15px] font-semibold uppercase tracking-[0.6px] text-[#333333] hover:text-[#008DEB] transition-colors whitespace-nowrap"
            >
              <span>{lang === "vi" ? "Sản phẩm" : "Products"}</span>
              <span className="text-xs">▾</span>
            </Link>

            {openDropdown === "products" && (
              <div className="absolute left-0 top-full pt-1 w-[420px] z-50">
                <div className="bg-white border border-slate-200 shadow-sm divide-y divide-slate-100">
                  {PRODUCT_LINES.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/san-pham/${item.slug}`}
                      onClick={closeAll}
                      className="block px-5 py-3.5 text-sm font-medium text-[#0A2540] hover:bg-[#F5F8FB] hover:text-[#008DEB] transition-colors"
                    >
                      {lang === "vi" ? item.nameVi : item.nameEn}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/tin-tuc"
            onClick={closeAll}
            className="px-3.5 py-2 text-sm xl:text-[15px] font-semibold uppercase tracking-[0.6px] text-[#333333] hover:text-[#008DEB] transition-colors whitespace-nowrap"
          >
            {lang === "vi" ? "Tin tức" : "News"}
          </Link>

          {/* Về BKCT Dropdown -> Dedicated About Pages */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("about")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <Link
              href="/ve-bkct/company-profile"
              onClick={closeAll}
              className="inline-flex items-center gap-1 px-3.5 py-2 text-sm xl:text-[15px] font-semibold uppercase tracking-[0.6px] text-[#333333] hover:text-[#008DEB] transition-colors whitespace-nowrap"
            >
              <span>{lang === "vi" ? "Về BKCT" : "About BKCT"}</span>
              <span className="text-xs">▾</span>
            </Link>

            {openDropdown === "about" && (
              <div className="absolute left-0 top-full pt-1 w-64 z-50">
                <div className="bg-white border border-slate-200 shadow-sm divide-y divide-slate-100">
                  {aboutItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeAll}
                      className="block px-5 py-3.5 text-sm font-medium text-[#0A2540] hover:bg-[#F5F8FB] hover:text-[#008DEB] transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/lien-he"
            onClick={closeAll}
            className="px-3.5 py-2 text-sm xl:text-[15px] font-semibold uppercase tracking-[0.6px] text-[#333333] hover:text-[#008DEB] transition-colors whitespace-nowrap"
          >
            Contact
          </Link>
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

          <Link
            href="/lien-he"
            onClick={closeAll}
            className="btn-press inline-flex items-center justify-center px-6 py-2.5 text-xs font-bold uppercase tracking-[1.2px] rounded-full bg-[#008DEB] text-white hover:bg-[#0A2540] whitespace-nowrap"
          >
            {lang === "vi" ? "Liên hệ ngay" : "Contact Us"}
          </Link>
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
            <Link
              href="/"
              onClick={closeAll}
              className="py-2 text-base font-bold uppercase text-[#0A2540] border-b border-slate-100"
            >
              Home
            </Link>

            <div className="py-2 border-b border-slate-100 space-y-2">
              <Link
                href="/san-pham"
                onClick={closeAll}
                className="block text-base font-bold uppercase text-[#0A2540]"
              >
                {lang === "vi" ? "Sản phẩm" : "Products"}
              </Link>
              <div className="pl-3 space-y-2">
                {PRODUCT_LINES.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/san-pham/${item.slug}`}
                    onClick={closeAll}
                    className="block text-sm text-[#333333] hover:text-[#008DEB]"
                  >
                    › {lang === "vi" ? item.nameVi : item.nameEn}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/tin-tuc"
              onClick={closeAll}
              className="py-2 text-base font-bold uppercase text-[#0A2540] border-b border-slate-100"
            >
              {lang === "vi" ? "Tin tức" : "News"}
            </Link>

            <div className="py-2 border-b border-slate-100 space-y-2">
              <Link
                href="/ve-bkct/company-profile"
                onClick={closeAll}
                className="block text-base font-bold uppercase text-[#0A2540]"
              >
                {lang === "vi" ? "Về BKCT" : "About BKCT"}
              </Link>
              <div className="pl-3 space-y-2">
                {aboutItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeAll}
                    className="block text-sm text-[#333333] hover:text-[#008DEB]"
                  >
                    › {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/lien-he"
              onClick={closeAll}
              className="py-2 text-base font-bold uppercase text-[#008DEB]"
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
