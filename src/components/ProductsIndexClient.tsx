"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLang } from "@/components/LangProvider";
import { PRODUCT_LINES } from "@/data/products";
import ProductCard from "@/components/ProductCard";

export default function ProductsIndexClient() {
  const { lang } = useLang();
  const [selectedSlug, setSelectedSlug] = useState<string>("all");
  const [mobileCatOpen, setMobileCatOpen] = useState(false);

  const visibleProducts =
    selectedSlug === "all"
      ? PRODUCT_LINES
      : PRODUCT_LINES.filter((p) => p.slug === selectedSlug);

  return (
    <main className="flex-1 pt-20 sm:pt-24 bg-white">
      {/* Banner Header (hbfyhb.cn .e_bannerA-2 style) */}
      <div className="relative bg-[#0A2540] py-16 sm:py-24 text-center overflow-hidden">
        <div className="absolute inset-0 bg-tech-grid opacity-20 pointer-events-none"></div>
        <div className="container-fluid relative z-10 space-y-3">
          <h1 className="text-[36px] sm:text-[40px] font-normal leading-[48px] text-white tracking-wide uppercase">
            {lang === "vi" ? "SẢN PHẨM" : "PRODUCTS"}
          </h1>
          <p className="text-[18px] sm:text-[20px] font-normal leading-[26px] text-[#38BDF8] tracking-wider uppercase">
            BKCT SCIENTIFIC INSTRUMENTS
          </p>
        </div>
      </div>

      {/* Breadcrumb Bar */}
      <div className="border-b border-slate-200 bg-white">
        <div className="container-fluid py-3">
          <nav className="text-[14px] text-[#999999] flex items-center gap-2">
            <Link href="/" className="text-[#a6a6a7] hover:text-[#008DEB]">
              Home
            </Link>
            <span>&gt;</span>
            <span className="text-[#333333]">
              {lang === "vi" ? "Sản phẩm" : "Products"}
            </span>
          </nav>
        </div>
      </div>

      {/* Two-Column Content: Left Sidebar (~25%) + Right #f6f6f6 Product Grid (~75%) */}
      <div className="container-fluid py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Category Sidebar (Desktop) */}
          <aside className="hidden lg:block lg:col-span-3 border border-slate-100 bg-white">
            <div className="bg-[#008DEB] text-white text-[22px] font-bold leading-[64px] px-7">
              {lang === "vi" ? "Danh mục Sản phẩm" : "Product Category"}
            </div>
            <ul className="divide-y divide-[#ebebeb]">
              <li>
                <button
                  type="button"
                  onClick={() => setSelectedSlug("all")}
                  className={`w-full text-left px-5 py-3.5 text-[16px] leading-snug transition-colors flex items-center justify-between ${
                    selectedSlug === "all"
                      ? "bg-[#F5F8FB] text-[#008DEB] font-semibold"
                      : "text-[#1b242b] hover:bg-[#008DEB] hover:text-white"
                  }`}
                >
                  <span>{lang === "vi" ? "Tất cả sản phẩm" : "All products"}</span>
                  <span className="text-xs">›</span>
                </button>
              </li>
              {PRODUCT_LINES.map((cat) => {
                const isActive = selectedSlug === cat.slug;
                return (
                  <li key={cat.slug}>
                    <button
                      type="button"
                      onClick={() => setSelectedSlug(cat.slug)}
                      className={`w-full text-left px-5 py-3.5 text-[16px] leading-snug transition-colors flex items-center justify-between gap-2 ${
                        isActive
                          ? "bg-[#F5F8FB] text-[#008DEB] font-semibold"
                          : "text-[#1b242b] hover:bg-[#008DEB] hover:text-white"
                      }`}
                    >
                      <span>{lang === "vi" ? cat.nameVi : cat.nameEn}</span>
                      <span className="text-xs shrink-0">›</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>

          {/* Mobile Category Dropdown (#484848 bar matching hbfyhb.cn mobile) */}
          <div className="lg:hidden col-span-1">
            <button
              type="button"
              onClick={() => setMobileCatOpen(!mobileCatOpen)}
              className="w-full bg-[#484848] text-white px-4 py-3 text-[15px] font-medium flex items-center justify-between"
            >
              <span>
                {selectedSlug === "all"
                  ? lang === "vi"
                    ? "Tất cả danh mục"
                    : "All categories"
                  : lang === "vi"
                    ? PRODUCT_LINES.find((p) => p.slug === selectedSlug)?.nameVi
                    : PRODUCT_LINES.find((p) => p.slug === selectedSlug)?.nameEn}
              </span>
              <span>{mobileCatOpen ? "▲" : "▼"}</span>
            </button>
            {mobileCatOpen && (
              <div className="border border-slate-200 bg-white divide-y divide-[#ebebeb]">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedSlug("all");
                    setMobileCatOpen(false);
                  }}
                  className="w-full text-left px-4 py-3 text-[15px] text-[#1b242b] hover:bg-[#F5F8FB]"
                >
                  {lang === "vi" ? "Tất cả sản phẩm" : "All products"}
                </button>
                {PRODUCT_LINES.map((cat) => (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => {
                      setSelectedSlug(cat.slug);
                      setMobileCatOpen(false);
                    }}
                    className="w-full text-left px-4 py-3 text-[15px] text-[#1b242b] hover:bg-[#F5F8FB]"
                  >
                    {lang === "vi" ? cat.nameVi : cat.nameEn}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Product Area (#f6f6f6 background, 3-column grid) */}
          <div className="lg:col-span-9 bg-[#f6f6f6] p-5 sm:p-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {visibleProducts.map((p) => (
                <ProductCard key={p.slug} product={p} lang={lang} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
