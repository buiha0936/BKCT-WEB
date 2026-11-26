"use client";

import React from "react";
import Image from "next/image";

interface FooterProps {
  lang: "vi" | "en";
}

export default function Footer({ lang }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#0A2540] text-slate-300 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 items-start">
          {/* Brand & Bilingual Slogan */}
          <div className="space-y-4">
            <div className="inline-block bg-white px-3 py-1.5 rounded-xs">
              <Image
                src="/logo.png"
                alt="BKCT Logo"
                width={228}
                height={71}
                className="h-7 w-auto object-contain"
              />
            </div>
            <div className="space-y-0.5">
              <div className="font-bold text-white text-xs">
                Tinh hoa Vật lý — Trí tuệ Việt Nam
              </div>
              <div className="text-[11px] text-slate-400">
                The Essence of Physics — Vietnamese Intellect
              </div>
            </div>
          </div>

          {/* Systems */}
          <div className="space-y-2.5">
            <div className="font-mono text-[11px] font-bold uppercase tracking-[1px] text-white">
              {lang === "vi" ? "Hệ thống Thiết bị" : "Systems"}
            </div>
            <ul className="space-y-2 text-slate-300">
              <li><a href="#products" className="hover:text-[#38BDF8] transition-colors">Micro-CT &amp; Cone-Beam CT</a></li>
              <li><a href="#products" className="hover:text-[#38BDF8] transition-colors">Tia X Công nghiệp In-line</a></li>
              <li><a href="#products" className="hover:text-[#38BDF8] transition-colors">Đầu dò Bức xạ &amp; MCA 16K</a></li>
              <li><a href="#products" className="hover:text-[#38BDF8] transition-colors">Giám sát An toàn Bức xạ</a></li>
            </ul>
          </div>

          {/* Core Tech & About */}
          <div className="space-y-2.5">
            <div className="font-mono text-[11px] font-bold uppercase tracking-[1px] text-white">
              {lang === "vi" ? "Công nghệ & Doanh nghiệp" : "Technology & Company"}
            </div>
            <ul className="space-y-2 text-slate-300">
              <li><a href="#core-tech" className="hover:text-[#38BDF8] transition-colors">Vật lý Bức xạ &amp; Điện tử FPGA</a></li>
              <li><a href="#core-tech" className="hover:text-[#38BDF8] transition-colors">Phổ Năng lượng MCA</a></li>
              <li><a href="#applications" className="hover:text-[#38BDF8] transition-colors">Ứng dụng Công nghiệp</a></li>
              <li><a href="#about" className="hover:text-[#38BDF8] transition-colors">Về Công ty Cổ phần Công nghệ BKCT</a></li>
            </ul>
          </div>

          {/* Contact & Back to Top */}
          <div className="space-y-4 flex flex-col items-start md:items-end justify-between">
            <div className="space-y-1.5 md:text-right">
              <div className="font-mono text-[11px] font-bold uppercase tracking-[1px] text-white">
                {lang === "vi" ? "Liên hệ" : "Contact"}
              </div>
              <div className="text-slate-300">contact@bkct.vn</div>
              <div className="text-slate-400">Hà Nội, Việt Nam</div>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="btn-press px-4 py-2 rounded-full border border-white/25 text-white text-[10px] font-bold uppercase tracking-[1.2px] hover:bg-[#008DEB] hover:border-[#008DEB]"
              aria-label="Scroll to top"
            >
              ↑ {lang === "vi" ? "Đầu trang" : "Top"}
            </button>
          </div>
        </div>
      </div>

      {/* Legal Bottom Bar */}
      <div className="border-t border-white/10 py-4 bg-[#06182B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-400">
          <div>
            © 2026 CÔNG TY CỔ PHẦN CÔNG NGHỆ BKCT. ALL RIGHTS RESERVED.
          </div>
          <div className="font-mono text-[10px] text-slate-400">
            TINH HOA VẬT LÝ — TRÍ TUỆ VIỆT NAM
          </div>
        </div>
      </div>
    </footer>
  );
}
