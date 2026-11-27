"use client";

import React from "react";
import Link from "next/link";
import { PRODUCT_LINES } from "@/data/products";

interface ProductGridProps {
  lang: "vi" | "en";
}

export default function ProductGrid({ lang }: ProductGridProps) {
  return (
    <section id="products" className="py-20 bg-white border-b border-slate-200">
      <div className="container-fluid">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="max-w-3xl space-y-2.5">
            <div className="font-mono text-sm font-semibold uppercase tracking-[1.2px] text-[#008DEB]">
              {lang === "vi" ? "Sản phẩm và Giải pháp" : "Products and Solutions"}
            </div>
            <h2 className="text-3xl sm:text-4xl xl:text-[44px] font-bold tracking-tight text-[#0A2540] font-[family-name:var(--font-space-grotesk)] leading-[1.15]">
              {lang === "vi"
                ? "Các Dòng Sản phẩm Mũi nhọn của BKCT"
                : "BKCT Flagship Product Lines"}
            </h2>
          </div>

          <Link
            href="/san-pham"
            className="btn-press inline-flex items-center justify-center px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-[1.2px] border-2 border-[#008DEB] text-[#008DEB] hover:bg-[#008DEB] hover:text-white self-start md:self-auto"
          >
            {lang === "vi" ? "Xem tất cả sản phẩm →" : "All products →"}
          </Link>
        </div>

        {/* 5 Product Cards — No numbering, click opens dedicated product page */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {PRODUCT_LINES.map((p) => (
            <Link
              key={p.slug}
              href={`/san-pham/${p.slug}`}
              className="group p-7 bg-white border border-slate-200 hover:border-[#008DEB] hover:bg-[#F5F8FB]/50 transition-colors flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                {p.image && (
                  <div className="border border-slate-200 bg-[#F5F8FB] overflow-hidden aspect-16/9">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.image}
                      alt={lang === "vi" ? p.nameVi : p.nameEn}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                    />
                  </div>
                )}
                <h3 className="text-xl sm:text-2xl font-bold text-[#0A2540] group-hover:text-[#008DEB] transition-colors leading-snug font-[family-name:var(--font-space-grotesk)]">
                  {lang === "vi" ? p.nameVi : p.nameEn}
                </h3>
                <p className="text-sm sm:text-base text-[#333333] leading-relaxed">
                  {lang === "vi" ? p.summaryVi : p.summaryEn}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.8px] text-[#008DEB]">
                {lang === "vi" ? "Xem chi tiết →" : "View details →"}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
