"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useLang } from "./LangProvider";
import { PRODUCT_LINES } from "@/data/products";

export default function Footer() {
  const { lang } = useLang();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#0A2540] text-slate-300 text-sm">
      <div className="container-fluid py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 items-start">
          {/* Brand & Bilingual Slogan */}
          <div className="space-y-4">
            <Link href="/" className="inline-block bg-white px-3.5 py-2 rounded-xs">
              <Image
                src="/logo.png"
                alt="BKCT Logo"
                width={228}
                height={71}
                className="h-8 w-auto object-contain"
              />
            </Link>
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
              {PRODUCT_LINES.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/san-pham/${p.slug}`}
                    className="hover:text-[#38BDF8] transition-colors"
                  >
                    {lang === "vi" ? p.nameVi : p.nameEn}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Về BKCT và Tin tức */}
          <div className="space-y-3">
            <div className="font-mono text-xs font-bold uppercase tracking-[1px] text-white">
              {lang === "vi" ? "Về BKCT và Tin tức" : "About and News"}
            </div>
            <ul className="space-y-2.5 text-slate-300">
              <li>
                <Link href="/ve-bkct/company-profile" className="hover:text-[#38BDF8] transition-colors">
                  Company Profile
                </Link>
              </li>
              <li>
                <Link href="/ve-bkct/factory" className="hover:text-[#38BDF8] transition-colors">
                  Factory
                </Link>
              </li>
              <li>
                <Link href="/ve-bkct/certificate" className="hover:text-[#38BDF8] transition-colors">
                  Certificate
                </Link>
              </li>
              <li>
                <Link href="/tin-tuc" className="hover:text-[#38BDF8] transition-colors">
                  {lang === "vi" ? "Tin tức và Giải pháp" : "Newsroom"}
                </Link>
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
                <a
                  href="https://zalo.me/0963387126"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white font-semibold hover:text-[#38BDF8]"
                >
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
