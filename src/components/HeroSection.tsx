"use client";

import React, { useState } from "react";
import Link from "next/link";

interface HeroSectionProps {
  lang: "vi" | "en";
}

const HERO_PHOTOS = [
  {
    src: "/images/hero/industrial-xray-real.jpg",
    labelVi: "Kiểm tra X-quang công nghiệp",
    labelEn: "Industrial X-Ray NDT",
    captionVi: "Kiểm tra ảnh chụp bức xạ tia X trong thử nghiệm không phá hủy (NDT)",
    captionEn: "Real industrial X-ray radiograph evaluation in non-destructive testing",
  },
  {
    src: "/images/hero/micro-ct-3d-real.jpg",
    labelVi: "Tái tạo Micro-CT 3D",
    labelEn: "3D Micro-CT Volume",
    captionVi: "Ảnh tái tạo cấu trúc vi mô 3D từ dữ liệu chụp cắt lớp Micro-CT",
    captionEn: "3D microstructural reconstruction from Micro-CT tomographic data",
  },
  {
    src: "/images/articles/bkct-cbct-desk-front.png",
    labelVi: "Hệ thống BKCT-CT70D",
    labelEn: "BKCT-CT70D System",
    captionVi: "Hệ thống chụp cắt lớp CT hình nón để bàn nội địa hóa BKCT-CT70D",
    captionEn: "Localized desktop cone-beam CT system BKCT-CT70D",
  },
];

export default function HeroSection({ lang }: HeroSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = HERO_PHOTOS[activeIdx];

  return (
    <section
      id="home"
      className="relative pt-28 pb-16 md:pt-36 md:pb-24 bg-white border-b border-slate-200 overflow-hidden"
    >
      <div className="container-fluid relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-16 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-7">
            <div className="inline-block border-l-4 border-[#008DEB] pl-4 py-1">
              <div className="text-sm sm:text-base font-bold text-[#0A2540] tracking-tight">
                Tinh hoa Vật lý — Trí tuệ Việt Nam
              </div>
              <div className="text-xs sm:text-sm text-[#5A6A7E]">
                The Essence of Physics — Vietnamese Intellect
              </div>
            </div>

            <h1 className="text-4xl sm:text-5xl xl:text-[54px] font-bold tracking-tight text-[#0A2540] font-[family-name:var(--font-space-grotesk)] leading-[1.12]">
              {lang === "vi"
                ? "Nội địa hóa hệ thống chụp ảnh cắt lớp và đo lường bức xạ"
                : "Localization of Tomography and Radiation Measurement Systems"}
            </h1>

            <p className="text-base sm:text-lg xl:text-xl text-[#333333] leading-relaxed max-w-2xl">
              {lang === "vi"
                ? "BKCT làm chủ toàn diện chuỗi vật lý bức xạ: từ mô phỏng tương tác photon – vật chất, thiết kế điện tử hạt nhân FPGA tốc độ cao đến thuật toán tái tạo ảnh 3D kết hợp Học sâu Vật lý."
                : "BKCT masters the entire radiation physics chain—from photon-matter simulation and high-speed nuclear FPGA electronics to 3D reconstruction powered by Physics-Informed Deep Learning."}
            </p>

            {/* Pill CTA Buttons linking to dedicated pages */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                href="/san-pham"
                className="btn-press inline-flex items-center justify-center px-7 py-3.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-[1.2px] bg-[#008DEB] text-white hover:bg-[#0A2540]"
              >
                {lang === "vi" ? "Khám phá Sản phẩm" : "Explore Systems"}
              </Link>

              <Link
                href="/lien-he"
                className="btn-press inline-flex items-center justify-center px-7 py-3.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-[1.2px] border-2 border-[#008DEB] text-[#008DEB] bg-white hover:bg-[#008DEB] hover:text-white"
              >
                {lang === "vi" ? "Thử nghiệm Mẫu vật" : "Request Sample Scan"}
              </Link>
            </div>

            {/* 4 Key System Metrics */}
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

          {/* Right Column: Real-world X-Ray & Tomography Photography */}
          <div className="lg:col-span-6">
            <div className="bg-white border border-slate-200 shadow-sm overflow-hidden">
              <div className="aspect-[16/10] w-full bg-[#F5F8FB] overflow-hidden">
                <img
                  src={current.src}
                  alt={lang === "vi" ? current.captionVi : current.captionEn}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-4 sm:p-5 bg-white border-t border-slate-200 space-y-3">
                <p className="text-sm font-medium text-[#0A2540]">
                  {lang === "vi" ? current.captionVi : current.captionEn}
                </p>
                <div className="flex flex-wrap gap-2">
                  {HERO_PHOTOS.map((item, idx) => (
                    <button
                      key={item.src}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                        activeIdx === idx
                          ? "bg-[#008DEB] text-white"
                          : "bg-[#F5F8FB] text-[#5A6A7E] hover:text-[#0A2540]"
                      }`}
                    >
                      {lang === "vi" ? item.labelVi : item.labelEn}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
