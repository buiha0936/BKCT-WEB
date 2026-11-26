"use client";

import React from "react";
import Image from "next/image";
import type { AboutTabId } from "./Navbar";

interface FooterProps {
  lang: "vi" | "en";
  onSelectProduct: (idx: number) => void;
  onSelectAboutTab: (tab: AboutTabId) => void;
}

export default function Footer({
  lang,
  onSelectProduct,
  onSelectAboutTab,
}: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#0A2540] text-slate-300 text-sm">
      <div className="container-fluid py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 items-start">
          {/* Brand & Bilingual Slogan */}
          <div className="space-y-4">
            <div className="inline-block bg-white px-3.5 py-2 rounded-xs">
              <Image
                src="/logo.png"
                alt="BKCT Logo"
                width={228}
                height={71}
                className="h-8 w-auto object-contain"
              />
            </div>
            <div className="space-y-1">
              <div className="font-bold text-white text-sm sm:text-base">
                Tinh hoa Vật lý — Trí tuệ Việt Nam
              </div>
              <div className="text-xs sm:text-sm text-slate-400">
                The Essence of Physics — Vietnamese Intellect
              </div>
            </div>
          </div>

          {/* Sản phẩm */}
          <div className="space-y-3">
            <div className="font-mono text-xs font-bold uppercase tracking-[1px] text-white">
              {lang === "vi" ? "Sản phẩm" : "Products"}
            </div>
            <ul className="space-y-2.5 text-slate-300">
              <li>
                <a href="#products" onClick={() => onSelectProduct(0)} className="hover:text-[#38BDF8] transition-colors">
                  {lang === "vi" ? "Thiết bị chụp hình cắt lớp CT" : "CT Tomography Systems"}
                </a>
              </li>
              <li>
                <a href="#products" onClick={() => onSelectProduct(1)} className="hover:text-[#38BDF8] transition-colors">
                  {lang === "vi" ? "Thiết bị chụp ảnh bức xạ" : "Radiation Imaging Systems"}
                </a>
              </li>
              <li>
                <a href="#products" onClick={() => onSelectProduct(2)} className="hover:text-[#38BDF8] transition-colors">
                  {lang === "vi" ? "Đầu dò bức xạ" : "Radiation Detectors"}
                </a>
              </li>
              <li>
                <a href="#products" onClick={() => onSelectProduct(3)} className="hover:text-[#38BDF8] transition-colors">
                  {lang === "vi" ? "Thiết bị đo lường điều khiển bức xạ" : "Industrial Radiation Control"}
                </a>
              </li>
            </ul>
          </div>

          {/* Về BKCT & Tin tức */}
          <div className="space-y-3">
            <div className="font-mono text-xs font-bold uppercase tracking-[1px] text-white">
              {lang === "vi" ? "Về BKCT & Tin tức" : "About & News"}
            </div>
            <ul className="space-y-2.5 text-slate-300">
              <li>
                <a href="#about" onClick={() => onSelectAboutTab("profile")} className="hover:text-[#38BDF8] transition-colors">
                  Company Profile
                </a>
              </li>
              <li>
                <a href="#about" onClick={() => onSelectAboutTab("factory")} className="hover:text-[#38BDF8] transition-colors">
                  Factory
                </a>
              </li>
              <li>
                <a href="#about" onClick={() => onSelectAboutTab("certificate")} className="hover:text-[#38BDF8] transition-colors">
                  Certificate
                </a>
              </li>
              <li>
                <a href="#news" className="hover:text-[#38BDF8] transition-colors">
                  {lang === "vi" ? "Tin tức & Giải pháp" : "Newsroom"}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Back to Top */}
          <div className="space-y-4 flex flex-col items-start lg:items-end justify-between">
            <div className="space-y-2 lg:text-right">
              <div className="font-mono text-xs font-bold uppercase tracking-[1px] text-white">
                Contact
              </div>
              <div>
                <a href="mailto:bkctjsc@gmail.com" className="text-[#38BDF8] hover:underline font-medium">
                  bkctjsc@gmail.com
                </a>
              </div>
              <div className="text-slate-300 font-tabular">
                Zalo / WhatsApp:{" "}
                <a href="https://zalo.me/0963387126" target="_blank" rel="noopener noreferrer" className="text-white font-semibold hover:text-[#38BDF8]">
                  0963 387 126
                </a>
              </div>
              <div className="text-slate-400 text-xs">
                Số 7 ngách 255/3 Phố Vọng, Phường Tương Mai, TP Hà Nội
              </div>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="btn-press px-5 py-2.5 rounded-full border border-white/25 text-white text-xs font-bold uppercase tracking-[1.2px] hover:bg-[#008DEB] hover:border-[#008DEB]"
              aria-label="Scroll to top"
            >
              ↑ {lang === "vi" ? "Đầu trang" : "Top"}
            </button>
          </div>
        </div>
      </div>

      {/* Legal Bottom Bar */}
      <div className="border-t border-white/10 py-4 bg-[#06182B]">
        <div className="container-fluid flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <div>
            © 2026 CÔNG TY CỔ PHẦN CÔNG NGHỆ BKCT. ALL RIGHTS RESERVED.
          </div>
          <div className="font-mono text-xs text-slate-400">
            TINH HOA VẬT LÝ — TRÍ TUỆ VIỆT NAM
          </div>
        </div>
      </div>
    </footer>
  );
}
