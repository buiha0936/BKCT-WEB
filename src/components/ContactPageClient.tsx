"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLang } from "@/components/LangProvider";
import { PRODUCT_LINES } from "@/data/products";

export default function ContactPageClient() {
  const { lang } = useLang();
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [sampleType, setSampleType] = useState(PRODUCT_LINES[0].slug);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <main className="flex-1 pt-28 pb-20 bg-white">
      <div className="container-fluid space-y-10">
        <nav className="font-mono text-xs sm:text-sm text-[#5A6A7E] flex items-center gap-2">
          <Link href="/" className="hover:text-[#008DEB]">Home</Link>
          <span>/</span>
          <span className="text-[#0A2540] font-semibold">Contact</span>
        </nav>

        <div className="max-w-3xl space-y-2.5">
          <div className="font-mono text-sm font-semibold uppercase tracking-[1.2px] text-[#008DEB]">
            Contact
          </div>
          <h1 className="text-3xl sm:text-4xl xl:text-[48px] font-bold tracking-tight text-[#0A2540] font-[family-name:var(--font-space-grotesk)] leading-[1.15]">
            {lang === "vi"
              ? "Kết nối Trực tiếp với Đội ngũ BKCT"
              : "Connect Directly with BKCT"}
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Channels */}
          <div className="lg:col-span-6 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <a
                href="https://zalo.me/0963387126"
                target="_blank"
                rel="noopener noreferrer"
                className="p-6 border border-slate-200 bg-[#F5F8FB] hover:border-[#008DEB] transition-colors space-y-2 block"
              >
                <div className="font-mono text-xs font-bold uppercase text-[#008DEB]">
                  ZALO OFFICIAL
                </div>
                <div className="text-2xl font-bold text-[#0A2540] font-tabular">
                  0963 387 126
                </div>
                <div className="text-sm text-[#5A6A7E]">
                  {lang === "vi" ? "Nhắn tin hoặc gọi Zalo trực tiếp →" : "Chat via Zalo →"}
                </div>
              </a>

              <a
                href="https://wa.me/84963387126"
                target="_blank"
                rel="noopener noreferrer"
                className="p-6 border border-slate-200 bg-[#F5F8FB] hover:border-[#008DEB] transition-colors space-y-2 block"
              >
                <div className="font-mono text-xs font-bold uppercase text-[#008DEB]">
                  WHATSAPP
                </div>
                <div className="text-2xl font-bold text-[#0A2540] font-tabular">
                  +84 963 387 126
                </div>
                <div className="text-sm text-[#5A6A7E]">
                  {lang === "vi" ? "Liên hệ quốc tế qua WhatsApp →" : "Message on WhatsApp →"}
                </div>
              </a>
            </div>

            <div className="border border-slate-200 bg-white divide-y divide-slate-200">
              <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="font-mono text-xs font-bold uppercase text-[#5A6A7E]">
                    EMAIL
                  </div>
                  <a
                    href="mailto:bkctjsc@gmail.com"
                    className="text-lg sm:text-xl font-bold text-[#008DEB] hover:text-[#0A2540] transition-colors"
                  >
                    bkctjsc@gmail.com
                  </a>
                </div>
                <a
                  href="mailto:bkctjsc@gmail.com"
                  className="btn-press inline-flex items-center justify-center px-5 py-2 rounded-full text-xs font-bold uppercase tracking-[1px] border-2 border-[#008DEB] text-[#008DEB] hover:bg-[#008DEB] hover:text-white self-start sm:self-center"
                >
                  {lang === "vi" ? "Gửi Email" : "Send Email"}
                </a>
              </div>

              <div className="p-6 space-y-1.5">
                <div className="font-mono text-xs font-bold uppercase text-[#5A6A7E]">
                  {lang === "vi" ? "ĐỊA CHỈ CÔNG TY" : "COMPANY ADDRESS"}
                </div>
                <div className="text-base sm:text-lg font-semibold text-[#0A2540]">
                  CÔNG TY CỔ PHẦN CÔNG NGHỆ BKCT
                </div>
                <div className="text-sm sm:text-base text-[#333333]">
                  {lang === "vi"
                    ? "Số 7 ngách 255/3 Phố Vọng, Phường Tương Mai, TP Hà Nội, Việt Nam"
                    : "No. 7, Alley 255/3 Pho Vong, Tuong Mai Ward, Hanoi, Vietnam"}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Technical Inquiry Form */}
          <div className="lg:col-span-6 border border-slate-200 bg-[#F5F8FB] p-6 sm:p-8 space-y-5">
            <div className="space-y-1 pb-4 border-b border-slate-200">
              <h2 className="text-lg sm:text-xl font-bold text-[#0A2540]">
                {lang === "vi" ? "Gửi Yêu cầu Tư vấn và Thử nghiệm Mẫu" : "Technical Inquiry and Sample Scan"}
              </h2>
              <p className="text-sm text-[#5A6A7E]">
                {lang === "vi"
                  ? "Hoặc để lại thông tin để kỹ sư BKCT liên hệ qua Zalo, WhatsApp hoặc Email."
                  : "Leave your details and BKCT engineers will reach out via Zalo, WhatsApp, or Email."}
              </p>
            </div>

            {formSubmitted ? (
              <div className="p-5 border border-emerald-200 bg-emerald-50 text-emerald-800 text-sm sm:text-base space-y-1.5">
                <div className="font-bold">
                  {lang === "vi" ? "Đã ghi nhận yêu cầu" : "Inquiry Received"}
                </div>
                <p>
                  {lang === "vi"
                    ? "Quý khách cũng có thể kết nối nhanh qua Zalo hoặc WhatsApp 0963387126 hoặc email bkctjsc@gmail.com."
                    : "You may also reach us directly via Zalo or WhatsApp (+84 963 387 126) or bkctjsc@gmail.com."}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-sm">
                <div>
                  <label htmlFor="client-name" className="block font-medium text-[#0A2540] mb-1.5">
                    {lang === "vi" ? "Họ tên và Đơn vị *" : "Name and Organization *"}
                  </label>
                  <input
                    id="client-name"
                    type="text"
                    required
                    placeholder={lang === "vi" ? "Nguyễn Văn A — Công ty hoặc Viện nghiên cứu" : "Full Name — Organization"}
                    className="w-full px-4 py-3 border border-slate-200 bg-white text-[#333333] focus:border-[#008DEB] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="client-email" className="block font-medium text-[#0A2540] mb-1.5">
                      Email *
                    </label>
                    <input
                      id="client-email"
                      type="email"
                      required
                      placeholder="name@company.vn"
                      className="w-full px-4 py-3 border border-slate-200 bg-white text-[#333333] focus:border-[#008DEB] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="client-phone" className="block font-medium text-[#0A2540] mb-1.5">
                      {lang === "vi" ? "Điện thoại hoặc Zalo *" : "Phone or WhatsApp *"}
                    </label>
                    <input
                      id="client-phone"
                      type="tel"
                      required
                      placeholder="09xx xxx xxx"
                      className="w-full px-4 py-3 border border-slate-200 bg-white text-[#333333] focus:border-[#008DEB] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="sample-category" className="block font-medium text-[#0A2540] mb-1.5">
                    {lang === "vi" ? "Dòng sản phẩm quan tâm *" : "Product Line *"}
                  </label>
                  <select
                    id="sample-category"
                    value={sampleType}
                    onChange={(e) => setSampleType(e.target.value)}
                    className="w-full px-4 py-3 border border-slate-200 bg-white text-[#333333] focus:border-[#008DEB] focus:outline-none"
                  >
                    {PRODUCT_LINES.map((p) => (
                      <option key={p.slug} value={p.slug}>
                        {lang === "vi" ? p.nameVi : p.nameEn}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="sample-details" className="block font-medium text-[#0A2540] mb-1.5">
                    {lang === "vi" ? "Mô tả nhu cầu kỹ thuật" : "Technical Requirements"}
                  </label>
                  <textarea
                    id="sample-details"
                    rows={3}
                    placeholder={lang === "vi" ? "Kích thước mẫu, vật liệu, yêu cầu đo lường..." : "Sample dimensions, material, measurement specs..."}
                    className="w-full px-4 py-3 border border-slate-200 bg-white text-[#333333] focus:border-[#008DEB] focus:outline-none resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="btn-press w-full py-3.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-[1.2px] bg-[#008DEB] text-white hover:bg-[#0A2540]"
                >
                  {lang === "vi" ? "Gửi Yêu cầu Kỹ thuật" : "Submit Inquiry"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
