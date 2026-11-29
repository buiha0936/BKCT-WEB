"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PRODUCT_LINES } from "@/data/products";
import ProductCard from "./ProductCard";

interface ProductGridProps {
  lang: "vi" | "en";
}

export default function ProductGrid({ lang }: ProductGridProps) {
  const [selectedSlug, setSelectedSlug] = useState<string>("all");
  const [mobileCatOpen, setMobileCatOpen] = useState(false);

  const visibleProducts =
    selectedSlug === "all"
      ? PRODUCT_LINES
      : PRODUCT_LINES.filter((p) => p.slug === selectedSlug);

  const selectedProduct =
    selectedSlug === "all" ? null : visibleProducts[0] ?? null;

  return (
    <section id="products" className="py-20 bg-white border-b border-slate-200">
      <div className="container-fluid">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div className="max-w-3xl space-y-2.5">
            <div className="font-mono text-sm font-semibold uppercase tracking-[1.2px] text-[#008DEB]">
              {lang === "vi" ? "Sản phẩm và Giải pháp" : "Products and Solutions"}
            </div>
            <h2 className="text-3xl sm:text-4xl xl:text-[44px] font-bold tracking-tight text-[#0A2540] font-[family-name:var(--font-space-grotesk)] leading-[1.15]">
              {lang === "vi"
                ? "Danh mục Sản phẩm của BKCT"
                : "BKCT Product Categories"}
            </h2>
          </div>

          <Link
            href="/san-pham"
            className="btn-press inline-flex items-center justify-center px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-[1.2px] border-2 border-[#008DEB] text-[#008DEB] hover:bg-[#008DEB] hover:text-white self-start md:self-auto"
          >
            {lang === "vi" ? "Xem danh mục đầy đủ →" : "Full product catalog →"}
          </Link>
        </div>

        {/* Two-Column Category + Product Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Category Sidebar (Desktop) */}
          <aside className="hidden lg:block lg:col-span-3 border border-slate-100 bg-white">
            <div className="bg-[#008DEB] text-white text-[20px] font-bold leading-[60px] px-6">
              {lang === "vi" ? "Danh mục Sản phẩm" : "Product Category"}
            </div>
            <ul className="divide-y divide-[#ebebeb]">
              <li>
                <button
                  type="button"
                  onClick={() => setSelectedSlug("all")}
                  className={`w-full text-left px-5 py-3.5 text-[15px] leading-snug transition-colors flex items-center justify-between ${
                    selectedSlug === "all"
                      ? "bg-[#F5F8FB] text-[#008DEB] font-semibold"
                      : "text-[#1b242b] hover:bg-[#008DEB] hover:text-white"
                  }`}
                >
                  <span>
                    {lang === "vi" ? "Tất cả danh mục" : "All categories"}
                  </span>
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
                      className={`w-full text-left px-5 py-3.5 text-[15px] leading-snug transition-colors flex items-center justify-between gap-2 ${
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

          {/* Mobile Category Dropdown */}
          <div className="lg:hidden col-span-1">
            <button
              type="button"
              onClick={() => setMobileCatOpen(!mobileCatOpen)}
              className="w-full bg-[#484848] text-white px-4 py-3 text-[15px] font-medium flex items-center justify-between"
            >
              <span>
                {selectedSlug === "all"
                  ? lang === "vi"
                    ? "Danh mục: Tất cả sản phẩm"
                    : "Category: All products"
                  : lang === "vi"
                    ? selectedProduct?.nameVi
                    : selectedProduct?.nameEn}
              </span>
              <span className="text-xs">{mobileCatOpen ? "▲" : "▼"}</span>
            </button>
            {mobileCatOpen && (
              <div className="border border-slate-200 bg-white divide-y divide-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedSlug("all");
                    setMobileCatOpen(false);
                  }}
                  className="w-full text-left px-4 py-3 text-[15px] text-[#333333] hover:bg-[#F5F8FB]"
                >
                  {lang === "vi" ? "Tất cả danh mục" : "All categories"}
                </button>
                {PRODUCT_LINES.map((cat) => (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => {
                      setSelectedSlug(cat.slug);
                      setMobileCatOpen(false);
                    }}
                    className="w-full text-left px-4 py-3 text-[15px] text-[#333333] hover:bg-[#F5F8FB]"
                  >
                    {lang === "vi" ? cat.nameVi : cat.nameEn}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Product Grid (#f6f6f6 outer box) */}
          <div className="lg:col-span-9 bg-[#f6f6f6] p-5 sm:p-7">
            {selectedProduct ? (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                <div className="md:col-span-5">
                  <ProductCard product={selectedProduct} lang={lang} />
                </div>
                <div className="md:col-span-7 bg-white border border-slate-200 p-6 space-y-4">
                  <div className="font-mono text-xs font-bold uppercase tracking-[1.2px] text-[#008DEB]">
                    {lang === "vi" ? "Tổng quan danh mục" : "Category Overview"}
                  </div>
                  <h3 className="text-xl font-bold text-[#0A2540]">
                    {lang === "vi"
                      ? selectedProduct.nameVi
                      : selectedProduct.nameEn}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#333333]">
                    {lang === "vi"
                      ? selectedProduct.overviewVi
                      : selectedProduct.overviewEn}
                  </p>
                  <ul className="space-y-1.5 text-[14px] text-[#333333] list-disc pl-5">
                    {(lang === "vi"
                      ? selectedProduct.highlightsVi
                      : selectedProduct.highlightsEn
                    )
                      .slice(0, 3)
                      .map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                  </ul>
                  <div className="pt-2">
                    <Link
                      href={`/san-pham/${selectedProduct.slug}`}
                      className="btn-press inline-flex items-center justify-center px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-[1.2px] bg-[#008DEB] text-white hover:bg-[#0A2540]"
                    >
                      {lang === "vi"
                        ? "Xem chi tiết và thông số kỹ thuật →"
                        : "View details and specifications →"}
                    </Link>
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {visibleProducts.map((p) => (
                  <ProductCard key={p.slug} product={p} lang={lang} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
