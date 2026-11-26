"use client";

import React from "react";
import XRayInspector from "./XRayInspector";

interface HeroSectionProps {
  lang: "vi" | "en";
}

export default function HeroSection({ lang }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative pt-28 pb-16 md:pt-36 md:pb-24 bg-white border-b border-slate-200 overflow-hidden"
    >
      {/* Subtle Coordinate Grid */}
      <div className="absolute inset-0 bg-tech-grid pointer-events-none"></div>

      <div className="container-fluid relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-16 items-center">
          {/* Left Column: Clean Scientific Corporate Copy */}
          <div className="lg:col-span-6 space-y-7">
            {/* Bilingual Slogan Block */}
            <div className="inline-block border-l-4 border-[#008DEB] pl-4 py-1">
              <div className="text-sm sm:text-base font-bold text-[#0A2540] tracking-tight">
                Tinh hoa Vật lý — Trí tuệ Việt Nam
              </div>
              <div className="text-xs sm:text-sm text-[#5A6A7E]">
                The Essence of Physics — Vietnamese Intellect
              </div>
            </div>

            {/* Crisp H1 Headline (+50% scale) */}
            <h1 className="text-4xl sm:text-5xl xl:text-[58px] font-bold tracking-tight text-[#0A2540] font-[family-name:var(--font-space-grotesk)] leading-[1.1]">
              {lang === "vi"
                ? "Hệ thống Chụp cắt lớp Tia X & Đo lường Bức xạ Tự chủ"
                : "Sovereign X-Ray Tomography & Precision Radiation Systems"}
            </h1>

            {/* Concise Technical Value Proposition */}
            <p className="text-base sm:text-lg xl:text-xl text-[#333333] leading-relaxed max-w-2xl">
              {lang === "vi"
                ? "BKCT làm chủ toàn diện chuỗi vật lý bức xạ: từ mô phỏng tương tác photon – vật chất, thiết kế điện tử hạt nhân FPGA tốc độ cao đến thuật toán tái tạo ảnh 3D kết hợp Học sâu Vật lý."
                : "BKCT masters the entire radiation physics chain—from photon-matter simulation and high-speed nuclear FPGA electronics to 3D reconstruction powered by Physics-Informed Deep Learning."}
            </p>

            {/* Pill CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#products"
                className="btn-press inline-flex items-center justify-center px-7 py-3.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-[1.2px] bg-[#008DEB] text-white hover:bg-[#0A2540]"
              >
                {lang === "vi" ? "Khám phá Sản phẩm" : "Explore Systems"}
              </a>

              <a
                href="#contact"
                className="btn-press inline-flex items-center justify-center px-7 py-3.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-[1.2px] border-2 border-[#008DEB] text-[#008DEB] bg-white hover:bg-[#008DEB] hover:text-white"
              >
                {lang === "vi" ? "Thử nghiệm Mẫu vật" : "Request Sample Scan"}
              </a>
            </div>

            {/* 4 Key System Metrics - Clean Hairline Grid */}
            <div className="pt-7 border-t border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-6">
              <div>
                <div className="font-mono text-2xl sm:text-3xl font-bold text-[#0A2540] font-tabular">
                  &lt; 0.5 µm
                </div>
                <div className="text-xs sm:text-sm text-[#5A6A7E] mt-1">
                  {lang === "vi" ? "Độ phân giải CT" : "CT Voxel"}
                </div>
              </div>

              <div>
                <div className="font-mono text-2xl sm:text-3xl font-bold text-[#0A2540] font-tabular">
                  100%
                </div>
                <div className="text-xs sm:text-sm text-[#5A6A7E] mt-1">
                  {lang === "vi" ? "Kiểm tra In-line" : "In-line Inspection"}
                </div>
              </div>

              <div>
                <div className="font-mono text-2xl sm:text-3xl font-bold text-[#008DEB] font-tabular">
                  16,384
                </div>
                <div className="text-xs sm:text-sm text-[#5A6A7E] mt-1">
                  {lang === "vi" ? "Kênh phổ MCA" : "MCA Channels"}
                </div>
              </div>

              <div>
                <div className="font-mono text-2xl sm:text-3xl font-bold text-[#D97706] font-tabular">
                  24/7
                </div>
                <div className="text-xs sm:text-sm text-[#5A6A7E] mt-1">
                  {lang === "vi" ? "Giám sát Bức xạ" : "Safety Monitoring"}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Interactive X-Ray & CT Slice Inspector */}
          <div className="lg:col-span-6">
            <XRayInspector lang={lang} />
          </div>
        </div>
      </div>
    </section>
  );
}
