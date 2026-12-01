"use client";

import React from "react";
import type { ContentArticle } from "@/lib/content";

interface FolderArticleListProps {
  articles: ContentArticle[];
  lang: "vi" | "en";
  onOpenArticle: (article: ContentArticle) => void;
}

export function FolderArticleList({
  articles,
  lang,
  onOpenArticle,
}: FolderArticleListProps) {
  if (articles.length === 0) return null;

  return (
    <div className="pt-6 border-t border-slate-200 space-y-4">
      <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#008DEB]">
        {lang === "vi" ? "Tài liệu và Bài viết bổ sung" : "Additional Briefs and Documents"}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {articles.map((art) => (
          <div
            key={art.id}
            className="border border-slate-200 bg-[#F5F8FB] p-5 flex flex-col justify-between gap-3 hover:border-[#008DEB] transition-colors"
          >
            <div className="space-y-2">
              <div className="font-mono text-xs text-[#5A6A7E] font-tabular">
                {art.date}
              </div>
              <h4 className="text-base sm:text-lg font-bold text-[#008DEB]">
                {lang === "vi" ? art.titleVi : art.titleEn}
              </h4>
              <p className="text-sm text-[#333333] leading-relaxed">
                {lang === "vi" ? art.summaryVi : art.summaryEn}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenArticle(art)}
              className="self-start font-mono text-xs font-bold uppercase tracking-[0.8px] text-[#008DEB] hover:text-[#0A2540]"
            >
              {lang === "vi" ? "Đọc chi tiết →" : "Read more →"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
