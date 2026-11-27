"use client";

import React from "react";
import Link from "next/link";
import { PRODUCT_LINES } from "@/data/products";
import ProductCard from "./ProductCard";

interface ProductGridProps {
  lang: "vi" | "en";
}

export default function ProductGrid({ lang }: ProductGridProps) {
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
                ? "Các Dòng Sản phẩm Mũi nhọn của BKCT"
                : "BKCT Flagship Product Lines"}
            </h2>
          </div>

          <Link
            href="/san-pham"
            className="btn-press inline-flex items-center justify-center px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-[1.2px] border-2 border-[#008DEB] text-[#008DEB] hover:bg-[#008DEB] hover:text-white self-start md:self-auto"
          >
            {lang === "vi" ? "Xem danh mục đầy đủ →" : "Full product catalog →"}
          </Link>
        </div>

        {/* #f6f6f6 outer container matching hbfyhb.cn style */}
        <div className="bg-[#f6f6f6] p-5 sm:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PRODUCT_LINES.map((p) => (
              <ProductCard key={p.slug} product={p} lang={lang} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
