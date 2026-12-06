"use client";

import React from "react";
import Link from "next/link";
import { useLang } from "@/components/LangProvider";
import type { ContentArticle } from "@/lib/content";

export function NewsListClient({ articles }: { articles: ContentArticle[] }) {
  const { lang } = useLang();

  return (
    <main className="flex-1 pt-28 pb-20 bg-[#F5F8FB]">
      <div className="container-fluid space-y-10">
        <nav className="font-mono text-xs sm:text-sm text-[#5A6A7E] flex items-center gap-2">
          <Link href="/" className="hover:text-[#008DEB]">Home</Link>
          <span>/</span>
          <span className="text-[#0A2540] font-semibold">
            {lang === "vi" ? "Tin tức" : "News"}
          </span>
        </nav>

        <div className="max-w-3xl space-y-3">
          <div className="font-mono text-sm font-semibold uppercase tracking-[1.2px] text-[#008DEB]">
            {lang === "vi" ? "Tin tức và Giải pháp" : "Newsroom and Solutions"}
          </div>
          <h1 className="text-3xl sm:text-4xl xl:text-[48px] font-bold text-[#008DEB] leading-[1.15]">
            {lang === "vi"
              ? "Công nghệ, Sản phẩm và Giải pháp Tiên tiến"
              : "Technology, Product Updates and Advanced Solutions"}
          </h1>
        </div>

        {articles.length === 0 ? (
          <div className="bg-white border border-slate-200 p-8 text-base text-[#5A6A7E]">
            {lang === "vi"
              ? "Chưa có bài viết trong thư mục content/tin-tuc/."
              : "No articles found in content/tin-tuc/."}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {articles.map((art) => (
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
                  <h2 className="text-xl font-bold text-[#008DEB] group-hover:text-[#0A2540] transition-colors leading-snug">
                    {lang === "vi" ? art.titleVi : art.titleEn}
                  </h2>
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
    </main>
  );
}

function renderInlineBold(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-[#0A2540]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

export function NewsArticleClient({ article }: { article: ContentArticle }) {
  const { lang } = useLang();
  const title = lang === "vi" ? article.titleVi : article.titleEn;
  const tag = lang === "vi" ? article.tagVi : article.tagEn;
  const body = lang === "vi" ? article.bodyVi : article.bodyEn;
  const blocks = body.trim().split(/\n\s*\n/);

  return (
    <main className="flex-1 pt-28 pb-20 bg-white">
      <div className="container-fluid max-w-4xl space-y-8">
        <nav className="font-mono text-xs sm:text-sm text-[#5A6A7E] flex flex-wrap items-center gap-2">
          <Link href="/" className="hover:text-[#008DEB]">Home</Link>
          <span>/</span>
          <Link href="/tin-tuc" className="hover:text-[#008DEB]">
            {lang === "vi" ? "Tin tức" : "News"}
          </Link>
          <span>/</span>
          <span className="text-[#0A2540] font-semibold truncate">{title}</span>
        </nav>

        <div className="space-y-4 border-b border-slate-200 pb-6">
          <div className="font-mono text-xs sm:text-sm flex flex-wrap items-center gap-3">
            <span className="font-bold uppercase text-[#008DEB]">{tag}</span>
            <span className="text-slate-300">|</span>
            <span className="text-[#5A6A7E] font-tabular">{article.date}</span>
            <span className="text-slate-300">|</span>
            <span className="text-[#5A6A7E]">
              {lang === "vi" ? "Tác giả: " : "Author: "}
              {article.author}
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl xl:text-[46px] font-bold text-[#008DEB] leading-[1.15]">
            {title}
          </h1>
        </div>

        {article.image && (
          <div className="border border-slate-200 bg-[#F5F8FB] p-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={article.image}
              alt={title}
              className="w-full h-auto max-h-[480px] object-contain mx-auto"
            />
          </div>
        )}

        <div className="space-y-5 text-base sm:text-lg text-[#333333] leading-relaxed">
          {blocks.map((block, idx) => {
            const t = block.trim();
            if (!t) return null;
            if (t.startsWith("## ")) {
              return (
                <h2 key={idx} className="text-2xl font-bold text-[#008DEB] pt-3">
                  {t.slice(3).trim()}
                </h2>
              );
            }
            if (t.startsWith("### ")) {
              return (
                <h3 key={idx} className="text-xl font-bold text-[#008DEB] pt-2">
                  {t.slice(4).trim()}
                </h3>
              );
            }
            const imgMatch = t.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
            if (imgMatch) {
              return (
                <figure key={idx} className="my-6 border border-slate-200 bg-[#F5F8FB] p-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={imgMatch[2]}
                    alt={imgMatch[1]}
                    className="w-full h-auto max-h-[460px] object-contain mx-auto"
                  />
                  {imgMatch[1] && (
                    <figcaption className="mt-2.5 text-center text-sm text-[#5A6A7E] italic">
                      {imgMatch[1]}
                    </figcaption>
                  )}
                </figure>
              );
            }
            const lines = t.split("\n").map((l) => l.trim());
            if (lines.every((l) => l.startsWith("- ") || l.startsWith("* "))) {
              return (
                <ul key={idx} className="list-disc pl-6 space-y-2.5">
                  {lines.map((l, lIdx) => (
                    <li key={lIdx}>{renderInlineBold(l.slice(2).trim())}</li>
                  ))}
                </ul>
              );
            }
            return <p key={idx}>{renderInlineBold(t)}</p>;
          })}
        </div>

        <div className="border border-slate-200 bg-[#F5F8FB] p-6 sm:p-8 space-y-4">
          <div className="space-y-1.5">
            <h2 className="text-xl sm:text-2xl font-bold text-[#008DEB]">
              {lang === "vi"
                ? "Gửi mẫu chụp thử và Nhận tư vấn kỹ thuật miễn phí"
                : "Free Sample Scan and Technical Consultation"}
            </h2>
            <p className="text-sm sm:text-base text-[#333333] leading-relaxed">
              {lang === "vi"
                ? "Công ty Cổ phần BKCT hỗ trợ chụp thử mẫu vật thực tế (bo mạch, linh kiện đúc, pin, thực phẩm và vật liệu nghiên cứu) trên hệ thống CT, X-Ray Line Scan và đánh giá thiết bị đo bức xạ trước khi đầu tư."
                : "BKCT Joint Stock Company provides free sample scanning (PCB assemblies, cast parts, batteries, food products, and research specimens) on our CT and X-Ray Line Scan systems, along with radiation detector evaluation."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/lien-he"
              className="btn-press inline-flex items-center justify-center px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-[1.2px] bg-[#008DEB] text-white hover:bg-[#0A2540]"
            >
              {lang === "vi" ? "Gửi yêu cầu chụp thử mẫu" : "Request Sample Scan"}
            </Link>
            <a
              href="mailto:info@bkct.vn"
              className="btn-press inline-flex items-center justify-center px-5 py-2.5 rounded-full border border-[#008DEB] text-xs font-bold text-[#008DEB] hover:bg-[#008DEB] hover:text-white"
            >
              info@bkct.vn
            </a>
            <a
              href="https://zalo.me/0963387126"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press inline-flex items-center justify-center px-5 py-2.5 rounded-full border border-slate-300 text-xs font-bold text-[#0A2540] hover:border-[#008DEB] hover:text-[#008DEB] font-tabular"
            >
              Zalo / WhatsApp: 0963 387 126
            </a>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/tin-tuc"
            className="btn-press px-6 py-2.5 rounded-full border border-slate-300 text-xs font-bold uppercase text-[#0A2540] hover:border-[#008DEB] hover:text-[#008DEB]"
          >
            ← {lang === "vi" ? "Quay lại Tin tức" : "Back to News"}
          </Link>
          <Link
            href="/san-pham"
            className="btn-press px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-[1.2px] bg-[#008DEB] text-white hover:bg-[#0A2540]"
          >
            {lang === "vi" ? "Xem Danh mục Sản phẩm" : "Explore Products"}
          </Link>
        </div>
      </div>
    </main>
  );
}
