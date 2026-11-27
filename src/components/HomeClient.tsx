"use client";

import React from "react";
import Link from "next/link";
import { useLang } from "@/components/LangProvider";
import HeroSection from "@/components/HeroSection";
import ProductGrid from "@/components/ProductGrid";
import CoreTechAndSpectrum from "@/components/CoreTechAndSpectrum";
import NewsSection from "@/components/NewsSection";
import type { SiteContent } from "@/lib/content";

interface HomeClientProps {
  content: SiteContent;
}

export default function HomeClient({ content }: HomeClientProps) {
  const { lang } = useLang();

  return (
    <main className="flex-1 flex flex-col">
      <HeroSection lang={lang} />

      {/* Highlights loaded from content/home/ */}
      {content.home.length > 0 && (
        <section className="py-12 bg-[#F5F8FB] border-b border-slate-200">
          <div className="container-fluid grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.home.map((art) => (
              <div
                key={art.id}
                className="bg-white border border-slate-200 p-6 flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <div className="font-mono text-xs font-bold uppercase text-[#008DEB]">
                    {lang === "vi" ? art.tagVi : art.tagEn} · {art.date}
                  </div>
                  <h3 className="text-lg font-bold text-[#0A2540]">
                    {lang === "vi" ? art.titleVi : art.titleEn}
                  </h3>
                  <p className="text-sm text-[#333333]">
                    {lang === "vi" ? art.summaryVi : art.summaryEn}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <ProductGrid lang={lang} />
      <NewsSection lang={lang} articles={content.news} />
      <CoreTechAndSpectrum lang={lang} />

      {/* Concise Home Summary Band linking to About & Contact pages */}
      <section className="py-20 bg-[#F5F8FB] border-b border-slate-200">
        <div className="container-fluid grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="font-mono text-sm font-semibold uppercase tracking-[1.2px] text-[#008DEB]">
              {lang === "vi" ? "Về BKCT" : "About BKCT"}
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0A2540] font-[family-name:var(--font-space-grotesk)] leading-[1.15]">
              {lang === "vi"
                ? "Cột mốc Khoa học và Năng lực Tự chủ Công nghệ"
                : "Scientific Milestone and Technological Sovereignty"}
            </h2>
            <p className="text-base sm:text-lg text-[#333333] leading-relaxed">
              {lang === "vi"
                ? "Tên gọi BKCT (Công ty Cổ phần Công nghệ BKCT) gắn liền với cột mốc khoa học kỹ thuật mang tính lịch sử: hệ thống chụp cắt lớp điện toán chùm tia hình nón đầu tiên được nghiên cứu, thiết kế và chế tạo thành công hoàn toàn bởi đội ngũ các nhà khoa học Việt Nam."
                : "The name BKCT (BKCT Technology Joint Stock Company) is tied to a historic scientific and technical milestone: the first Cone-Beam Computed Tomography (CBCT) system fully researched, designed, and manufactured by a team of Vietnamese scientists."}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/ve-bkct/company-profile"
                className="btn-press px-6 py-3 rounded-full text-xs font-bold uppercase tracking-[1.2px] bg-[#0A2540] text-white hover:bg-[#008DEB]"
              >
                Company Profile
              </Link>
              <Link
                href="/ve-bkct/factory"
                className="btn-press px-6 py-3 rounded-full text-xs font-bold uppercase tracking-[1.2px] border border-slate-300 bg-white text-[#0A2540] hover:border-[#008DEB] hover:text-[#008DEB]"
              >
                Factory
              </Link>
              <Link
                href="/ve-bkct/certificate"
                className="btn-press px-6 py-3 rounded-full text-xs font-bold uppercase tracking-[1.2px] border border-slate-300 bg-white text-[#0A2540] hover:border-[#008DEB] hover:text-[#008DEB]"
              >
                Certificate
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-slate-200 p-7 sm:p-9 space-y-5">
            <div className="font-mono text-xs font-bold uppercase tracking-[1.2px] text-[#008DEB]">
              Contact
            </div>
            <h3 className="text-2xl font-bold text-[#0A2540] font-[family-name:var(--font-space-grotesk)]">
              {lang === "vi"
                ? "Kết nối Trực tiếp với BKCT"
                : "Connect Directly with BKCT"}
            </h3>
            <div className="space-y-2 text-sm sm:text-base text-[#333333]">
              <div>
                <strong className="text-[#0A2540]">Zalo / WhatsApp:</strong>{" "}
                <span className="font-tabular font-semibold">0963 387 126</span>
              </div>
              <div>
                <strong className="text-[#0A2540]">Email:</strong>{" "}
                <span className="text-[#008DEB] font-medium">bkctjsc@gmail.com</span>
              </div>
              <div>
                <strong className="text-[#0A2540]">
                  {lang === "vi" ? "Địa chỉ:" : "Address:"}
                </strong>{" "}
                Số 7 ngách 255/3 Phố Vọng, Phường Tương Mai, TP Hà Nội
              </div>
            </div>
            <Link
              href="/lien-he"
              className="btn-press inline-flex items-center justify-center px-6 py-3 rounded-full text-xs font-bold uppercase tracking-[1.2px] bg-[#008DEB] text-white hover:bg-[#0A2540]"
            >
              {lang === "vi" ? "Mở trang Liên hệ →" : "Open Contact Page →"}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
