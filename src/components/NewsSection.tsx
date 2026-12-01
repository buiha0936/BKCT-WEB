"use client";

import React from "react";
import Link from "next/link";
import type { ContentArticle } from "@/lib/content";

interface NewsSectionProps {
  lang: "vi" | "en";
  articles: ContentArticle[];
}

export default function NewsSection({ lang, articles }: NewsSectionProps) {
  return (
    <section id="news" className="py-20 bg-[#F5F8FB] border-b border-slate-200">
      <div className="container-fluid">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="space-y-2.5 max-w-3xl">
            <div className="font-mono text-sm font-semibold uppercase tracking-[1.2px] text-[#008DEB]">
              {lang === "vi" ? "Tin tức và Giải pháp" : "Newsroom and Solutions"}
            </div>
            <h2 className="text-3xl sm:text-4xl xl:text-[44px] font-bold tracking-tight text-[#008DEB] leading-[1.15]">
              {lang === "vi"
                ? "Công nghệ, Sản phẩm và Giải pháp Tiên tiến"
                : "Technology, Product Updates and Advanced Solutions"}
            </h2>
          </div>
          <Link
            href="/tin-tuc"
            className="btn-press inline-flex items-center justify-center px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-[1.2px] border-2 border-[#008DEB] text-[#008DEB] bg-white hover:bg-[#008DEB] hover:text-white self-start md:self-auto"
          >
            {lang === "vi" ? "Xem tất cả tin tức →" : "All news →"}
          </Link>
        </div>

        {/* 3-Column News Grid linking to dedicated article pages */}
        {articles.length === 0 ? (
          <div className="bg-white border border-slate-200 p-8 text-sm sm:text-base text-[#5A6A7E]">
            {lang === "vi"
              ? "Chưa có bài viết trong thư mục content/tin-tuc/."
              : "No articles found in content/tin-tuc/."}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {articles.slice(0, 3).map((art) => (
              <Link
                key={art.id}
                href={`/tin-tuc/${art.slug}`}
                className="group bg-white border border-slate-200 p-7 flex flex-col justify-between gap-6 hover:border-[#008DEB] transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="font-bold uppercase tracking-wider text-[#008DEB]">
                      {lang === "vi" ? art.tagVi : art.tagEn}
                    </span>
                    <span className="text-[#5A6A7E] font-tabular">{art.date}</span>
                  </div>

                  <h3 className="text-xl font-bold text-[#008DEB] group-hover:text-[#0A2540] transition-colors leading-snug">
                    {lang === "vi" ? art.titleVi : art.titleEn}
                  </h3>

                  <p className="text-sm sm:text-base text-[#333333] leading-relaxed">
                    {lang === "vi" ? art.summaryVi : art.summaryEn}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between font-mono text-xs sm:text-sm">
                  <span className="font-bold uppercase tracking-[0.8px] text-[#008DEB]">
                    {lang === "vi" ? "Đọc bài viết →" : "Read more →"}
                  </span>
                  <span className="text-[#5A6A7E]">
                    {lang === "vi" ? "Tác giả: " : "By "}
                    {art.author}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
