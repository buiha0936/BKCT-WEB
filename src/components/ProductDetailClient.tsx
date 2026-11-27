"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLang } from "@/components/LangProvider";
import { PRODUCT_LINES, type ProductLine } from "@/data/products";
import ProductCard, { ProductSchematic } from "@/components/ProductCard";
import { FolderArticleList } from "@/components/FolderArticleList";
import ArticleModal from "@/components/ArticleModal";
import type { ContentArticle } from "@/lib/content";

interface ProductDetailClientProps {
  product: ProductLine;
  articles: ContentArticle[];
}

export default function ProductDetailClient({
  product,
  articles,
}: ProductDetailClientProps) {
  const { lang } = useLang();
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [openArticle, setOpenArticle] = useState<ContentArticle | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const gallery =
    product.images && product.images.length > 0
      ? product.images
      : product.image
        ? [product.image]
        : [];

  const relatedProducts = PRODUCT_LINES.filter((p) => p.slug !== product.slug);
  const title = lang === "vi" ? product.nameVi : product.nameEn;

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <main className="flex-1 pt-20 sm:pt-24 pb-16 bg-[#efefef]">
      {/* Breadcrumb Strip */}
      <div className="bg-white border-b border-slate-200">
        <div className="container-fluid py-3">
          <nav className="text-[14px] text-[#999999] flex flex-wrap items-center gap-2">
            <Link href="/" className="text-[#a6a6a7] hover:text-[#008DEB]">
              Home
            </Link>
            <span>&gt;</span>
            <Link href="/san-pham" className="text-[#a6a6a7] hover:text-[#008DEB]">
              {lang === "vi" ? "Sản phẩm" : "Products"}
            </Link>
            <span>&gt;</span>
            <span className="text-[#333333] font-medium">{title}</span>
          </nav>
        </div>
      </div>

      <div className="container-fluid pt-6 space-y-6">
        {/* TOP WHITE CONTAINER: 2-Column Gallery + Product Info (hbfyhb.cn style) */}
        <div className="bg-white p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Main Image Box + Thumbnails (6 cols) */}
            <div className="lg:col-span-6 space-y-4">
              <div className="relative border border-slate-200 bg-white h-[300px] sm:h-[440px] flex items-center justify-center p-4 overflow-hidden">
                {gallery.length > 0 ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={gallery[activeImageIdx] || gallery[0]}
                    alt={`${title} - ${activeImageIdx + 1}`}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <ProductSchematic slug={product.slug} />
                )}

                {gallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveImageIdx((prev) =>
                          prev === 0 ? gallery.length - 1 : prev - 1
                        )
                      }
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 border border-slate-200 text-[#333333] hover:border-[#008DEB] hover:text-[#008DEB] flex items-center justify-center"
                    >
                      ‹
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveImageIdx((prev) =>
                          prev === gallery.length - 1 ? 0 : prev + 1
                        )
                      }
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 border border-slate-200 text-[#333333] hover:border-[#008DEB] hover:text-[#008DEB] flex items-center justify-center"
                    >
                      ›
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnail Strip */}
              {gallery.length > 1 && (
                <div className="flex flex-wrap gap-3">
                  {gallery.map((imgUrl, idx) => (
                    <button
                      key={imgUrl}
                      type="button"
                      onClick={() => setActiveImageIdx(idx)}
                      className={`w-24 h-20 border bg-white p-1 overflow-hidden transition-colors ${
                        activeImageIdx === idx
                          ? "border-2 border-[#008DEB]"
                          : "border-slate-200 hover:border-slate-400"
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={imgUrl}
                        alt={`${title} thumbnail ${idx + 1}`}
                        className="w-full h-full object-contain"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right Column: H1, Summary, Classification Pill, Contact, 2 Pill CTAs (6 cols) */}
            <div className="lg:col-span-6 space-y-5">
              <h1 className="text-[24px] sm:text-[28px] font-normal leading-[1.55] text-[#444444] border-b-2 border-[#008DEB] pb-3">
                {title}
              </h1>

              <p className="text-[15px] sm:text-[16px] text-[#666666] leading-[1.8]">
                {lang === "vi" ? product.summaryVi : product.summaryEn}
              </p>

              <div>
                <Link
                  href="/san-pham"
                  className="inline-block px-4 py-1.5 rounded-full text-xs font-medium bg-[#F5F8FB] text-[#008DEB] border border-[#008DEB]/30 hover:bg-[#008DEB] hover:text-white transition-colors"
                >
                  {lang === "vi" ? "Danh mục Sản phẩm BKCT" : "BKCT Product Catalog"}
                </Link>
              </div>

              <div className="pt-2 space-y-2 text-[15px]">
                <div className="flex items-center gap-2 text-[#008DEB] font-semibold">
                  <span>☎</span>
                  <a
                    href="https://zalo.me/0963387126"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline font-tabular"
                  >
                    Zalo / WhatsApp: 0963 387 126
                  </a>
                </div>
                <div className="text-[#444444]">
                  Email:{" "}
                  <a href="mailto:bkctjsc@gmail.com" className="text-[#008DEB] hover:underline">
                    bkctjsc@gmail.com
                  </a>
                </div>
              </div>

              {/* 2 Pill Action Buttons (border-radius: 30px) */}
              <div className="pt-3 flex flex-wrap gap-3">
                <a
                  href="#inquiry-form"
                  className="btn-press inline-flex items-center justify-center px-6 py-2.5 rounded-[30px] text-[14px] font-normal bg-[#484848] text-white hover:bg-[#0A2540]"
                >
                  {lang === "vi" ? "Tư vấn ngay" : "Consulting"}
                </a>

                <a
                  href="#related-products"
                  className="btn-press inline-flex items-center justify-center px-6 py-2.5 rounded-[30px] text-[14px] font-normal bg-[#008DEB] text-white hover:bg-[#0A2540]"
                >
                  {lang === "vi" ? "Sản phẩm liên quan" : "Recommended"}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* DETAIL SECTION: Full-width Accent Bar + Stacked Content */}
        <div className="bg-white">
          {/* Bar Header (hbfyhb.cn .e_container-78 style) */}
          <div className="bg-[#0A2540] w-full">
            <div className="bg-[#008DEB] text-white text-[18px] font-bold h-[54px] px-8 inline-flex items-center">
              {lang === "vi" ? "Chi tiết sản phẩm" : "Detailed"}
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-8 text-[#333333]">
            {/* 1. Introduction of instrument */}
            <div className="space-y-2.5">
              <h2 className="text-[16px] font-bold text-[#333333]">
                {lang === "vi" ? "Giới thiệu thiết bị" : "Introduction of instrument"}
              </h2>
              <p className="text-[16px] leading-[26px] text-[#333333]">
                {lang === "vi" ? product.overviewVi : product.overviewEn}
              </p>
            </div>

            {/* 2. Features & Applications */}
            <div className="space-y-3">
              <h2 className="text-[16px] font-bold text-[#333333]">
                {lang === "vi" ? "Đặc điểm nổi bật" : "Features"}
              </h2>
              <ol className="list-decimal pl-5 space-y-2 text-[15px] leading-[24px] text-[#333333]">
                {(lang === "vi" ? product.highlightsVi : product.highlightsEn).map(
                  (item, idx) => (
                    <li key={idx}>{item}</li>
                  )
                )}
              </ol>
            </div>

            <div className="space-y-2">
              <h2 className="text-[16px] font-bold text-[#333333]">
                {lang === "vi" ? "Ứng dụng thiết bị" : "Applications"}
              </h2>
              <p className="text-[15px] leading-[24px] text-[#333333]">
                {lang === "vi" ? product.applicationsVi : product.applicationsEn}
              </p>
            </div>

            {/* 3. Technical Parameters Table (hbfyhb.cn bordered table style) */}
            <div className="space-y-3 overflow-x-auto">
              <h2 className="text-[16px] font-bold text-[#333333]">
                {lang === "vi" ? "Thông số kỹ thuật" : "Technical Parameters"}
              </h2>
              <table className="w-full text-left border border-black border-collapse text-[13px] sm:text-[14px]">
                <thead>
                  <tr className="bg-[#d9d9d9] text-[#303133]">
                    <th className="py-2.5 px-3 border border-black font-semibold">
                      {lang === "vi" ? "Hạng mục" : "Items"}
                    </th>
                    <th className="py-2.5 px-3 border border-black font-semibold">
                      {lang === "vi" ? "Thông số" : "Parameter"}
                    </th>
                    <th className="py-2.5 px-3 border border-black font-semibold">
                      {lang === "vi" ? "Ý nghĩa ứng dụng" : "Application Benefit"}
                    </th>
                  </tr>
                </thead>
                <tbody className="font-tabular">
                  {product.specs.map((row, idx) => (
                    <tr key={idx} className="hover:bg-[#F5F8FB]">
                      <td className="py-2.5 px-3 border border-black font-medium text-[#0A2540]">
                        {lang === "vi" ? row.featureVi : row.featureEn}
                      </td>
                      <td className="py-2.5 px-3 border border-black text-[#008DEB] font-medium">
                        {lang === "vi" ? row.specVi : row.specEn}
                      </td>
                      <td className="py-2.5 px-3 border border-black text-[#333333]">
                        {lang === "vi" ? row.benefitVi : row.benefitEn}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Folder-loaded Articles (e.g., Soi chiếu tia X detailed brief) */}
            <FolderArticleList
              articles={articles}
              lang={lang}
              onOpenArticle={setOpenArticle}
            />
          </div>
        </div>

        {/* RELATED PRODUCTS (4-column row matching hbfyhb.cn) */}
        <div id="related-products" className="bg-white p-6 sm:p-8 space-y-6">
          <h2 className="text-[20px] font-bold text-[#333333] border-b border-slate-200 pb-3">
            {lang === "vi" ? "Sản phẩm liên quan" : "Related Products"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.slug} product={rel} lang={lang} />
            ))}
          </div>
        </div>

        {/* CONSULTATION FORM (hbfyhb.cn bottom inquiry card) */}
        <div id="inquiry-form" className="bg-white p-6 sm:p-10 space-y-6">
          <div className="text-center space-y-1">
            <h2 className="text-[22px] font-bold text-[#0A2540]">
              {lang === "vi" ? "Tư vấn sản phẩm" : "Welcome your product consultation"}
            </h2>
            <p className="text-[14px] text-[#666666]">
              {lang === "vi"
                ? "Liên hệ nhanh qua Zalo/WhatsApp 0963 387 126 hoặc gửi thông tin bên dưới"
                : "Contact via Zalo/WhatsApp +84 963 387 126 or submit your inquiry below"}
            </p>
          </div>

          {formSubmitted ? (
            <div className="max-w-xl mx-auto p-5 border border-emerald-200 bg-emerald-50 text-emerald-800 text-center text-sm">
              {lang === "vi"
                ? "Cảm ơn quý khách. Kỹ sư BKCT sẽ phản hồi sớm qua Zalo 0963 387 126 hoặc email bkctjsc@gmail.com."
                : "Thank you. BKCT engineers will reply shortly via WhatsApp or bkctjsc@gmail.com."}
            </div>
          ) : (
            <form
              onSubmit={handleInquirySubmit}
              className="max-w-3xl mx-auto space-y-4 text-[14px]"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="tel"
                  required
                  placeholder={lang === "vi" ? "Số điện thoại / Zalo *" : "Phone / WhatsApp *"}
                  className="w-full px-4 py-3 border border-slate-300 bg-white text-[#333333] focus:border-[#008DEB] focus:outline-none"
                />
                <input
                  type="email"
                  required
                  placeholder="Email *"
                  className="w-full px-4 py-3 border border-slate-300 bg-white text-[#333333] focus:border-[#008DEB] focus:outline-none"
                />
              </div>
              <textarea
                rows={4}
                placeholder={lang === "vi" ? "Nhu cầu tư vấn hoặc thông số mẫu thử..." : "Your requirements or sample details..."}
                className="w-full px-4 py-3 border border-slate-300 bg-white text-[#333333] focus:border-[#008DEB] focus:outline-none resize-none"
              ></textarea>
              <div className="text-center pt-2">
                <button
                  type="submit"
                  className="btn-press inline-flex items-center justify-center w-[220px] h-[45px] rounded-[30px] bg-[#008DEB] text-white text-[14px] font-medium hover:bg-[#0A2540]"
                >
                  {lang === "vi" ? "Gửi yêu cầu ngay" : "Submit immediately"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      <ArticleModal
        article={openArticle}
        lang={lang}
        onClose={() => setOpenArticle(null)}
      />
    </main>
  );
}
