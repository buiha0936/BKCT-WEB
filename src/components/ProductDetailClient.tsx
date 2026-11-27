"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLang } from "@/components/LangProvider";
import { PRODUCT_LINES, type ProductLine } from "@/data/products";
import { FolderArticleList } from "@/components/FolderArticleList";
import ArticleModal from "@/components/ArticleModal";
import type { ContentArticle } from "@/lib/content";

interface ProductDetailClientProps {
  product: ProductLine;
  articles: ContentArticle[];
}

function ProductSchematic({ slug }: { slug: string }) {
  if (slug === "thiet-bi-chup-hinh-cat-lop-ct") {
    return (
      <svg className="w-full h-44" viewBox="0 0 360 140" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="45" width="52" height="50" fill="#0A2540" stroke="#008DEB" strokeWidth="1.2" />
        <text x="46" y="68" fill="#FFFFFF" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">X-TUBE</text>
        <text x="46" y="80" fill="#38BDF8" fontSize="7" fontFamily="monospace" textAnchor="middle">&lt;1µm</text>
        <polygon points="72,70 160,35 160,105" fill="rgba(0, 141, 235, 0.08)" stroke="#008DEB" strokeWidth="0.8" strokeDasharray="3 2" />
        <polygon points="160,35 268,15 268,125 160,105" fill="rgba(0, 141, 235, 0.04)" stroke="#008DEB" strokeWidth="0.8" strokeDasharray="3 2" />
        <ellipse cx="160" cy="70" rx="14" ry="24" fill="#F5F8FB" stroke="#D97706" strokeWidth="1.4" />
        <circle cx="160" cy="70" r="4.5" fill="#D97706" />
        <text x="160" y="114" fill="#D97706" fontSize="8" fontFamily="monospace" textAnchor="middle">STAGE θ</text>
        <rect x="268" y="15" width="20" height="110" fill="#0A2540" stroke="#008DEB" strokeWidth="1.2" />
        <text x="278" y="135" fill="#5A6A7E" fontSize="8" fontFamily="monospace" textAnchor="middle">CMOS FPD</text>
        <path d="M 292 70 H 318" stroke="#008DEB" strokeWidth="1.4" />
        <rect x="318" y="54" width="32" height="32" fill="#F5F8FB" stroke="#0A2540" strokeWidth="1.2" />
        <text x="334" y="73" fill="#0A2540" fontSize="7.5" fontFamily="monospace" textAnchor="middle" fontWeight="bold">3D AI</text>
      </svg>
    );
  }
  if (slug === "thiet-bi-chup-anh-buc-xa") {
    return (
      <svg className="w-full h-44" viewBox="0 0 360 140" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="75" width="320" height="10" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1" />
        <circle cx="32" cy="80" r="3.5" fill="#5A6A7E" />
        <circle cx="328" cy="80" r="3.5" fill="#5A6A7E" />
        <rect x="65" y="55" width="32" height="20" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1" />
        <rect x="160" y="55" width="32" height="20" fill="#FFFFFF" stroke="#008DEB" strokeWidth="1.4" />
        <circle cx="176" cy="65" r="2.5" fill="#D97706" />
        <rect x="156" y="16" width="40" height="24" fill="#0A2540" stroke="#008DEB" strokeWidth="1.2" />
        <text x="176" y="31" fill="#FFFFFF" fontSize="8" fontFamily="monospace" textAnchor="middle">FAN-BEAM</text>
        <polygon points="176,40 146,85 206,85" fill="rgba(0, 141, 235, 0.1)" stroke="#008DEB" strokeWidth="0.8" strokeDasharray="2 2" />
        <rect x="140" y="95" width="72" height="16" fill="#0A2540" stroke="#D97706" strokeWidth="1.2" />
        <text x="176" y="106" fill="#FBBF24" fontSize="7.5" fontFamily="monospace" textAnchor="middle">DUAL-ENERGY</text>
        <path d="M 270 46 V 72" stroke="#D97706" strokeWidth="1.6" strokeDasharray="3 2" />
        <rect x="255" y="24" width="32" height="20" fill="#FEF3C7" stroke="#D97706" strokeWidth="1" />
        <text x="271" y="37" fill="#92400E" fontSize="7" fontFamily="monospace" textAnchor="middle" fontWeight="bold">REJECT</text>
      </svg>
    );
  }
  if (slug === "dau-do-buc-xa") {
    return (
      <svg className="w-full h-44" viewBox="0 0 360 140" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M 15 70 Q 30 60 45 70 T 75 70" stroke="#D97706" strokeWidth="1.5" />
        <text x="45" y="55" fill="#D97706" fontSize="8" fontFamily="monospace" textAnchor="middle">γ / X-Ray</text>
        <rect x="75" y="45" width="54" height="50" fill="#F5F8FB" stroke="#008DEB" strokeWidth="1.2" />
        <text x="102" y="68" fill="#0A2540" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">NaI(Tl)</text>
        <text x="102" y="80" fill="#5A6A7E" fontSize="7" fontFamily="monospace" textAnchor="middle">Scintillator</text>
        <rect x="135" y="45" width="52" height="50" fill="#0A2540" stroke="#D97706" strokeWidth="1.2" />
        <text x="161" y="68" fill="#FFFFFF" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">SiPM/PMT</text>
        <text x="161" y="80" fill="#FBBF24" fontSize="7" fontFamily="monospace" textAnchor="middle">Sensor</text>
        <path d="M 187 70 H 212" stroke="#5A6A7E" strokeWidth="1.2" />
        <rect x="212" y="48" width="46" height="44" fill="#F5F8FB" stroke="#008DEB" strokeWidth="1.2" />
        <text x="235" y="68" fill="#008DEB" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">ADC</text>
        <text x="235" y="79" fill="#5A6A7E" fontSize="7" fontFamily="monospace" textAnchor="middle">100 MSPS</text>
        <path d="M 258 70 H 282" stroke="#008DEB" strokeWidth="1.2" />
        <rect x="282" y="42" width="64" height="56" fill="#0A2540" stroke="#008DEB" strokeWidth="1.2" />
        <text x="314" y="65" fill="#FFFFFF" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">FPGA DPP</text>
        <text x="314" y="77" fill="#38BDF8" fontSize="7" fontFamily="monospace" textAnchor="middle">16,384 CH</text>
      </svg>
    );
  }
  return (
    <svg className="w-full h-44" viewBox="0 0 360 140" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="24" y="30" width="60" height="36" fill="#F5F8FB" stroke="#008DEB" strokeWidth="1.2" />
      <text x="54" y="46" fill="#0A2540" fontSize="7.5" fontFamily="monospace" textAnchor="middle" fontWeight="bold">NODE 01</text>
      <text x="54" y="57" fill="#008DEB" fontSize="7" fontFamily="monospace" textAnchor="middle">0.12 µSv/h</text>
      <rect x="24" y="82" width="60" height="36" fill="#F5F8FB" stroke="#008DEB" strokeWidth="1.2" />
      <text x="54" y="98" fill="#0A2540" fontSize="7.5" fontFamily="monospace" textAnchor="middle" fontWeight="bold">NODE 02</text>
      <text x="54" y="109" fill="#008DEB" fontSize="7" fontFamily="monospace" textAnchor="middle">0.15 µSv/h</text>
      <path d="M 84 48 Q 112 52 142 70 M 84 100 Q 112 90 142 70" stroke="#008DEB" strokeWidth="1.2" strokeDasharray="3 2" />
      <rect x="142" y="45" width="68" height="50" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.4" />
      <text x="176" y="67" fill="#D97706" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">GATEWAY</text>
      <text x="176" y="79" fill="#5A6A7E" fontSize="7" fontFamily="monospace" textAnchor="middle">LoRaWAN / RS485</text>
      <path d="M 210 70 H 246" stroke="#5A6A7E" strokeWidth="1.2" />
      <rect x="246" y="36" width="96" height="68" fill="#0A2540" stroke="#008DEB" strokeWidth="1.2" />
      <text x="294" y="62" fill="#FFFFFF" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">SCADA / PLC</text>
      <text x="294" y="76" fill="#38BDF8" fontSize="7" fontFamily="monospace" textAnchor="middle">24/7 CONTROL</text>
    </svg>
  );
}

export default function ProductDetailClient({
  product,
  articles,
}: ProductDetailClientProps) {
  const { lang } = useLang();
  const [openArticle, setOpenArticle] = useState<ContentArticle | null>(null);

  return (
    <main className="flex-1 pt-28 pb-20 bg-white">
      <div className="container-fluid space-y-10">
        {/* Breadcrumb */}
        <nav className="font-mono text-xs sm:text-sm text-[#5A6A7E] flex flex-wrap items-center gap-2">
          <Link href="/" className="hover:text-[#008DEB]">Home</Link>
          <span>/</span>
          <Link href="/san-pham" className="hover:text-[#008DEB]">
            {lang === "vi" ? "Sản phẩm" : "Products"}
          </Link>
          <span>/</span>
          <span className="text-[#0A2540] font-semibold">
            {lang === "vi" ? product.nameVi : product.nameEn}
          </span>
        </nav>

        {/* Product Line Quick Navigation Pills */}
        <div className="flex flex-wrap gap-2 pb-6 border-b border-slate-200">
          {PRODUCT_LINES.map((item) => {
            const isActive = item.slug === product.slug;
            return (
              <Link
                key={item.slug}
                href={`/san-pham/${item.slug}`}
                className={`btn-press px-4 py-2 rounded-full text-xs sm:text-sm font-medium border ${
                  isActive
                    ? "bg-[#0A2540] text-white border-[#0A2540] font-semibold"
                    : "bg-[#F5F8FB] text-[#333333] border-slate-200 hover:border-[#008DEB] hover:text-[#008DEB]"
                }`}
              >
                {lang === "vi" ? item.nameVi : item.nameEn}
              </Link>
            );
          })}
        </div>

        {/* Product Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <h1 className="text-3xl sm:text-4xl xl:text-[48px] font-bold text-[#0A2540] font-[family-name:var(--font-space-grotesk)] leading-[1.15]">
              {lang === "vi" ? product.nameVi : product.nameEn}
            </h1>
            <p className="text-base sm:text-lg text-[#333333] leading-relaxed">
              {lang === "vi" ? product.overviewVi : product.overviewEn}
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                href="/lien-he"
                className="btn-press px-7 py-3 rounded-full text-xs sm:text-sm font-bold uppercase tracking-[1.2px] bg-[#008DEB] text-white hover:bg-[#0A2540]"
              >
                {lang === "vi" ? "Yêu cầu Báo giá và Tài liệu" : "Request Quote and Specs"}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 border border-slate-200 bg-[#F5F8FB] p-6 space-y-3">
            <div className="font-mono text-xs uppercase tracking-wider text-[#5A6A7E]">
              {product.image
                ? lang === "vi"
                  ? "Hình ảnh Thiết bị Thực tế"
                  : "Equipment Photograph"
                : lang === "vi"
                  ? "Sơ đồ nguyên lý cấu trúc"
                  : "System Architecture"}
            </div>
            {product.image ? (
              <div className="bg-white border border-slate-200 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={product.image}
                  alt={lang === "vi" ? product.nameVi : product.nameEn}
                  className="w-full h-auto max-h-[340px] object-cover"
                />
              </div>
            ) : (
              <ProductSchematic slug={product.slug} />
            )}
          </div>
        </div>

        {/* 3-Column Specification Table */}
        <div className="border border-slate-200 bg-white p-6 sm:p-8 space-y-4 overflow-x-auto">
          <h2 className="text-xl sm:text-2xl font-bold text-[#0A2540] font-[family-name:var(--font-space-grotesk)]">
            {lang === "vi" ? "Thông số Kỹ thuật Đặc trưng" : "Key Technical Specifications"}
          </h2>
          <table className="w-full text-left text-sm sm:text-base border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-[#5A6A7E] font-mono text-xs uppercase">
                <th className="py-3.5 pr-4 font-semibold">
                  {lang === "vi" ? "Thành phần" : "Feature"}
                </th>
                <th className="py-3.5 px-4 font-semibold">
                  {lang === "vi" ? "Thông số" : "Specification"}
                </th>
                <th className="py-3.5 pl-4 font-semibold">
                  {lang === "vi" ? "Giá trị ứng dụng" : "Benefit"}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-tabular">
              {product.specs.map((row, idx) => (
                <tr key={idx} className="hover:bg-[#F5F8FB]/60">
                  <td className="py-4 pr-4 font-semibold text-[#0A2540] whitespace-nowrap">
                    {lang === "vi" ? row.featureVi : row.featureEn}
                  </td>
                  <td className="py-4 px-4 font-mono text-[#008DEB] font-medium">
                    {lang === "vi" ? row.specVi : row.specEn}
                  </td>
                  <td className="py-4 pl-4 text-[#333333]">
                    {lang === "vi" ? row.benefitVi : row.benefitEn}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Applications */}
        <div className="border border-slate-200 bg-[#F5F8FB] p-6 sm:p-8 space-y-2">
          <div className="font-mono text-xs uppercase tracking-wider text-[#008DEB] font-bold">
            {lang === "vi" ? "Lĩnh vực Ứng dụng" : "Applications"}
          </div>
          <p className="text-base sm:text-lg text-[#0A2540] leading-relaxed">
            {lang === "vi" ? product.applicationsVi : product.applicationsEn}
          </p>
        </div>

        {/* Folder-loaded Articles */}
        <FolderArticleList
          articles={articles}
          lang={lang}
          onOpenArticle={setOpenArticle}
        />
      </div>

      <ArticleModal
        article={openArticle}
        lang={lang}
        onClose={() => setOpenArticle(null)}
      />
    </main>
  );
}
