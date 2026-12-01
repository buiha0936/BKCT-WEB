"use client";

import React from "react";
import type { ContentArticle } from "@/lib/content";

interface ArticleModalProps {
  article: ContentArticle | null;
  lang: "vi" | "en";
  onClose: () => void;
}

function renderInlineBold(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-bold text-[#0A2540]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function renderMarkdownBlocks(markdown: string): React.ReactNode[] {
  const blocks = markdown.trim().split(/\n\s*\n/);
  const nodes: React.ReactNode[] = [];

  blocks.forEach((block, idx) => {
    const trimmed = block.trim();
    if (!trimmed) return;

    // Heading ##
    if (trimmed.startsWith("## ")) {
      nodes.push(
        <h4
          key={idx}
          className="text-xl sm:text-2xl font-bold text-[#008DEB] pt-2"
        >
          {trimmed.slice(3).trim()}
        </h4>
      );
      return;
    }

    // Heading ###
    if (trimmed.startsWith("### ")) {
      nodes.push(
        <h5 key={idx} className="text-lg font-bold text-[#0A2540] pt-1">
          {trimmed.slice(4).trim()}
        </h5>
      );
      return;
    }

    // Image ![alt](src)
    const imgMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imgMatch) {
      nodes.push(
        <div key={idx} className="border border-slate-200 bg-[#F5F8FB] p-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imgMatch[2]}
            alt={imgMatch[1] || "BKCT Article Image"}
            className="w-full h-auto max-h-[420px] object-contain mx-auto"
          />
        </div>
      );
      return;
    }

    // Markdown Table (| col1 | col2 |)
    const lines = trimmed.split("\n");
    if (
      lines.length >= 2 &&
      lines[0].trim().startsWith("|") &&
      /^\|[\s\-:|]+\|$/.test(lines[1].trim())
    ) {
      const parseRow = (line: string) =>
        line
          .trim()
          .replace(/^\|/, "")
          .replace(/\|$/, "")
          .split("|")
          .map((c) => c.trim());

      const headers = parseRow(lines[0]);
      const rows = lines.slice(2).map(parseRow);

      nodes.push(
        <div key={idx} className="overflow-x-auto border border-slate-200 my-2">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="bg-[#F5F8FB] border-b border-slate-200 text-[#0A2540]">
                {headers.map((h, hIdx) => (
                  <th key={hIdx} className="py-3 px-4 font-bold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((r, rIdx) => (
                <tr key={rIdx} className="hover:bg-[#F5F8FB]/50">
                  {r.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`py-3 px-4 ${
                        cIdx === 0 ? "font-semibold text-[#0A2540]" : "text-[#333333]"
                      }`}
                    >
                      {renderInlineBold(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      return;
    }

    // Bullet list
    if (lines.every((l) => /^[-*]\s+/.test(l.trim()))) {
      nodes.push(
        <ul key={idx} className="space-y-2 pl-5 list-disc text-[#333333]">
          {lines.map((l, lIdx) => (
            <li key={lIdx}>{renderInlineBold(l.trim().replace(/^[-*]\s+/, ""))}</li>
          ))}
        </ul>
      );
      return;
    }

    // Standard paragraph
    nodes.push(
      <p key={idx} className="leading-relaxed">
        {renderInlineBold(trimmed.replace(/\n/g, " "))}
      </p>
    );
  });

  return nodes;
}

export default function ArticleModal({
  article,
  lang,
  onClose,
}: ArticleModalProps) {
  if (!article) return null;

  const title = lang === "vi" ? article.titleVi : article.titleEn;
  const tag = lang === "vi" ? article.tagVi : article.tagEn;
  const body = lang === "vi" ? article.bodyVi : article.bodyEn;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0A2540]/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="bg-white border border-slate-200 max-w-4xl w-full max-h-[88vh] overflow-y-auto p-6 sm:p-10 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-4">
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

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-full border border-slate-200 text-xs font-bold uppercase text-[#0A2540] hover:border-[#008DEB] hover:text-[#008DEB]"
          >
            {lang === "vi" ? "Đóng ✕" : "Close ✕"}
          </button>
        </div>

        <h3 className="text-2xl sm:text-3xl font-bold text-[#008DEB] leading-tight">
          {title}
        </h3>

        {article.image && (
          <div className="border border-slate-200 bg-[#F5F8FB] p-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={article.image}
              alt={title}
              className="w-full h-auto max-h-[420px] object-contain mx-auto"
            />
          </div>
        )}

        <div className="space-y-4 text-base sm:text-lg text-[#333333] leading-relaxed">
          {renderMarkdownBlocks(body)}
        </div>

        <div className="pt-6 border-t border-slate-200 flex justify-end">
          <a
            href="#contact"
            onClick={onClose}
            className="btn-press px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-[1.2px] bg-[#008DEB] text-white hover:bg-[#0A2540]"
          >
            {lang === "vi" ? "Trao đổi với Kỹ sư BKCT" : "Consult BKCT Engineers"}
          </a>
        </div>
      </div>
    </div>
  );
}
