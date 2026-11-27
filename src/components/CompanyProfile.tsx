"use client";

import React, { useState } from "react";
import Image from "next/image";
import type { AboutTabId } from "./Navbar";
import type { ContentArticle, SiteContent } from "@/lib/content";
import { FolderArticleList } from "./FolderArticleList";

interface CompanyProfileProps {
  lang: "vi" | "en";
  activeAboutTab: AboutTabId;
  setActiveAboutTab: (tab: AboutTabId) => void;
  aboutArticles: SiteContent["about"];
  onOpenArticle: (article: ContentArticle) => void;
}

export default function CompanyProfile({
  lang,
  activeAboutTab,
  setActiveAboutTab,
  aboutArticles,
  onOpenArticle,
}: CompanyProfileProps) {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [sampleType, setSampleType] = useState("ct");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const aboutTabs: { id: AboutTabId; labelVi: string; labelEn: string }[] = [
    { id: "profile", labelVi: "Company Profile", labelEn: "Company Profile" },
    { id: "factory", labelVi: "Factory", labelEn: "Factory" },
    { id: "certificate", labelVi: "Certificate", labelEn: "Certificate" },
  ];

  return (
    <>
      {/* SECTION: VỀ BKCT (Company Profile / Factory / Certificate) */}
      <section id="about" className="py-20 bg-[#F5F8FB] border-b border-slate-200">
        <div className="container-fluid">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
            <div className="space-y-2.5 max-w-3xl">
              <div className="font-mono text-sm font-semibold uppercase tracking-[1.2px] text-[#008DEB]">
                {lang === "vi" ? "Về BKCT" : "About BKCT"}
              </div>
              <h2 className="text-3xl sm:text-4xl xl:text-[44px] font-bold tracking-tight text-[#0A2540] font-[family-name:var(--font-space-grotesk)] leading-[1.15]">
                {lang === "vi"
                  ? "Cột mốc Khoa học & Năng lực Tự chủ Công nghệ"
                  : "Scientific Milestone & Technological Sovereignty"}
              </h2>
            </div>

            {/* 3 Tabs: Company Profile | Factory | Certificate */}
            <div className="flex flex-wrap gap-2">
              {aboutTabs.map((tab) => {
                const isActive = activeAboutTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveAboutTab(tab.id)}
                    className={`btn-press px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-[0.8px] border ${
                      isActive
                        ? "bg-[#0A2540] text-white border-[#0A2540]"
                        : "bg-white text-[#333333] border-slate-200 hover:border-[#008DEB] hover:text-[#008DEB]"
                    }`}
                  >
                    {lang === "vi" ? tab.labelVi : tab.labelEn}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab 1: Company Profile */}
          {activeAboutTab === "profile" && (
            <div className="bg-white border border-slate-200 p-6 sm:p-10 space-y-8">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200">
                <Image
                  src="/logo.png"
                  alt="BKCT Logo"
                  width={228}
                  height={71}
                  className="h-9 sm:h-10 w-auto object-contain"
                />
                <div className="sm:text-right">
                  <div className="text-sm sm:text-base font-bold text-[#0A2540]">
                    Tinh hoa Vật lý — Trí tuệ Việt Nam
                  </div>
                  <div className="text-xs sm:text-sm text-[#5A6A7E]">
                    The Essence of Physics — Vietnamese Intellect
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-8 space-y-5 text-base sm:text-lg leading-relaxed text-[#333333]">
                  {lang === "vi" ? (
                    <>
                      <p>
                        Tên gọi <strong className="text-[#0A2540]">BKCT (Công ty Cổ phần Công nghệ BKCT)</strong> gắn liền với cột mốc khoa học kỹ thuật mang tính lịch sử: hệ thống chụp cắt lớp điện toán chùm tia hình nón đầu tiên được nghiên cứu, thiết kế và chế tạo thành công hoàn toàn bởi đội ngũ các nhà khoa học Việt Nam.
                      </p>
                      <p>
                        Khác với các doanh nghiệp thương mại đơn thuần nhập khẩu thiết bị nguyên chiếc hoặc lắp ráp gia công theo bản vẽ nước ngoài, BKCT sở hữu năng lực làm chủ toàn diện chuỗi vật lý bức xạ, từ mô phỏng tương tác photon – vật chất, thiết kế mạch điện tử hạt nhân tốc độ cao, thuật toán tái tạo ảnh ba chiều cho đến hệ thống điều khiển cơ điện tử chính xác.
                      </p>
                      <p className="p-5 border-l-4 border-[#008DEB] bg-[#F5F8FB] text-sm sm:text-base text-[#0A2540]">
                        Để truyền tải trọn vẹn giá trị cốt lõi của công nghệ quét tia X kết hợp Học sâu Vật lý tới các nhà đầu tư và khách hàng công nghiệp B2B, hệ thống khẩu hiệu của BKCT được thiết kế theo nguyên tắc ngắn gọn, giàu hình ảnh chuyên môn, dễ đọc và tạo ấn tượng thị giác mạnh mẽ.
                      </p>
                    </>
                  ) : (
                    <>
                      <p>
                        The name <strong className="text-[#0A2540]">BKCT (BKCT Technology Joint Stock Company)</strong> is tied to a historic scientific and technical milestone: the first Cone-Beam Computed Tomography (CBCT) system fully researched, designed, and manufactured by a team of Vietnamese scientists.
                      </p>
                      <p>
                        Unlike commercial distributors that merely import turnkey equipment or assemble parts from foreign blueprints, BKCT possesses comprehensive sovereignty over the entire radiation physics chain—from photon–matter interaction simulation and high-speed nuclear electronics design to 3D volumetric reconstruction algorithms and precision mechatronic control systems.
                      </p>
                      <p className="p-5 border-l-4 border-[#008DEB] bg-[#F5F8FB] text-sm sm:text-base text-[#0A2540]">
                        To communicate the core value of X-ray scanning combined with Physics-Informed Deep Learning to investors and industrial B2B clients, BKCT&apos;s slogan system is built on conciseness, specialized technical clarity, legibility, and strong visual impact.
                      </p>
                    </>
                  )}
                </div>

                <div className="lg:col-span-4 border border-slate-200 bg-[#F5F8FB] p-6 space-y-5">
                  <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#008DEB]">
                    {lang === "vi" ? "Chuỗi giá trị tự chủ" : "Sovereign R&D Chain"}
                  </div>
                  <ul className="space-y-4 text-sm sm:text-base text-[#0A2540]">
                    <li className="border-b border-slate-200 pb-3">
                      <div className="font-bold">01. {lang === "vi" ? "Vật lý Bức xạ" : "Radiation Physics"}</div>
                      <div className="text-xs sm:text-sm text-[#5A6A7E] mt-0.5">
                        {lang === "vi" ? "Mô phỏng tương tác photon – vật chất" : "Photon–matter simulation & collimation"}
                      </div>
                    </li>
                    <li className="border-b border-slate-200 pb-3">
                      <div className="font-bold">02. {lang === "vi" ? "Điện tử Hạt nhân" : "Nuclear Electronics"}</div>
                      <div className="text-xs sm:text-sm text-[#5A6A7E] mt-0.5">
                        {lang === "vi" ? "Mạch thu nhận xung FPGA tốc độ cao" : "High-speed FPGA pulse digitization"}
                      </div>
                    </li>
                    <li className="border-b border-slate-200 pb-3">
                      <div className="font-bold">03. {lang === "vi" ? "Tái tạo 3D & AI" : "3D Reconstruction & AI"}</div>
                      <div className="text-xs sm:text-sm text-[#5A6A7E] mt-0.5">
                        {lang === "vi" ? "Thuật toán Học sâu Vật lý liều thấp" : "Physics-Informed Deep Learning CT"}
                      </div>
                    </li>
                    <li>
                      <div className="font-bold">04. {lang === "vi" ? "Cơ điện tử Chính xác" : "Precision Mechatronics"}</div>
                      <div className="text-xs sm:text-sm text-[#5A6A7E] mt-0.5">
                        {lang === "vi" ? "Hệ điều khiển đa trục độ lệch micromet" : "Sub-micron motion control stages"}
                      </div>
                    </li>
                  </ul>
                </div>
              </div>

              <FolderArticleList
                articles={aboutArticles.profile}
                lang={lang}
                onOpenArticle={onOpenArticle}
              />
            </div>
          )}

          {/* Tab 2: Factory */}
          {activeAboutTab === "factory" && (
            <div className="bg-white border border-slate-200 p-6 sm:p-10 space-y-8">
              <div className="max-w-3xl space-y-2">
                <h3 className="text-2xl sm:text-3xl font-bold text-[#0A2540] font-[family-name:var(--font-space-grotesk)]">
                  {lang === "vi"
                    ? "Cơ sở Nghiên cứu, Chế tạo & Tích hợp Hệ thống (Factory)"
                    : "Manufacturing, Integration & Calibration Facility"}
                </h3>
                <p className="text-base sm:text-lg text-[#333333] leading-relaxed">
                  {lang === "vi"
                    ? "Tổ hợp xưởng cơ khí chính xác, phòng lắp ráp điện tử hạt nhân và buồng thử nghiệm che chắn bức xạ phục vụ hiệu chuẩn thiết bị trước khi xuất xưởng."
                    : "Precision mechanical workshop, nuclear electronics assembly lab, and shielded radiation calibration bay for pre-shipment verification."}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 border border-slate-200 divide-y md:divide-y-0 md:divide-x divide-slate-200">
                <div className="p-6 space-y-2">
                  <div className="font-mono text-xs font-bold text-[#008DEB]">AREA 01</div>
                  <div className="text-lg font-bold text-[#0A2540]">
                    {lang === "vi" ? "Xưởng Cơ khí & Che chắn" : "Precision Mechanics & Shielding"}
                  </div>
                  <p className="text-sm sm:text-base text-[#5A6A7E] leading-relaxed">
                    {lang === "vi"
                      ? "Gia công khung máy, buồng chì chống rò rỉ bức xạ và lắp đặt hệ truyền động chính xác cho máy chụp cắt lớp CT & băng tải tia X."
                      : "Fabrication of precision frames, lead-shielded cabinets, and multi-axis rotary motion systems."}
                  </p>
                </div>

                <div className="p-6 space-y-2">
                  <div className="font-mono text-xs font-bold text-[#008DEB]">AREA 02</div>
                  <div className="text-lg font-bold text-[#0A2540]">
                    {lang === "vi" ? "Phòng Điện tử & Đầu dò" : "Electronics & Detector Lab"}
                  </div>
                  <p className="text-sm sm:text-base text-[#5A6A7E] leading-relaxed">
                    {lang === "vi"
                      ? "Ghép nối tinh thể nhấp nháy, lắp ráp bo mạch xử lý xung FPGA đa kênh và kiểm tra độ ổn định nhiệt độ, nhiễu nền."
                      : "Scintillator optical coupling, high-speed FPGA board assembly, and thermal/noise stability testing."}
                  </p>
                </div>

                <div className="p-6 space-y-2">
                  <div className="font-mono text-xs font-bold text-[#008DEB]">AREA 03</div>
                  <div className="text-lg font-bold text-[#0A2540]">
                    {lang === "vi" ? "Buồng Hiệu chuẩn & QC" : "Calibration & QC Bay"}
                  </div>
                  <p className="text-sm sm:text-base text-[#5A6A7E] leading-relaxed">
                    {lang === "vi"
                      ? "Đo kiểm độ phân giải không gian trên mẫu chuẩn, kiểm tra rò rỉ suất liều và chạy thử nghiệm độ bền liên tục trước bàn giao."
                      : "Spatial resolution phantom verification, radiation leakage surveys, and continuous burn-in testing."}
                  </p>
                </div>
              </div>

              <FolderArticleList
                articles={aboutArticles.factory}
                lang={lang}
                onOpenArticle={onOpenArticle}
              />
            </div>
          )}

          {/* Tab 3: Certificate */}
          {activeAboutTab === "certificate" && (
            <div className="bg-white border border-slate-200 p-6 sm:p-10 space-y-8">
              <div className="max-w-3xl space-y-2">
                <h3 className="text-2xl sm:text-3xl font-bold text-[#0A2540] font-[family-name:var(--font-space-grotesk)]">
                  {lang === "vi"
                    ? "Chứng nhận, Tiêu chuẩn & Sở hữu Trí tuệ (Certificate)"
                    : "Certifications, Standards & Intellectual Property"}
                </h3>
                <p className="text-base sm:text-lg text-[#333333] leading-relaxed">
                  {lang === "vi"
                    ? "Các thiết bị bức xạ và hệ thống đo lường của BKCT được thiết kế đáp ứng các quy chuẩn an toàn bức xạ và kiểm định chất lượng công nghiệp."
                    : "BKCT radiation systems and instruments are engineered to meet strict radiation safety and industrial quality regulations."}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 border border-slate-200 bg-[#F5F8FB] space-y-2">
                  <div className="font-mono text-xs font-bold text-[#008DEB]">CERT-01</div>
                  <div className="text-lg font-bold text-[#0A2540]">
                    {lang === "vi" ? "An toàn Bức xạ & Thiết bị X-quang" : "Radiation Safety Compliance"}
                  </div>
                  <p className="text-sm sm:text-base text-[#5A6A7E]">
                    {lang === "vi"
                      ? "Thiết kế che chắn buồng tia tuân thủ ngưỡng liều rò rỉ an toàn cho người vận hành và môi trường xung quanh."
                      : "Cabinet shielding engineered to keep operator and ambient dose leakage strictly within safety limits."}
                  </p>
                </div>

                <div className="p-6 border border-slate-200 bg-[#F5F8FB] space-y-2">
                  <div className="font-mono text-xs font-bold text-[#008DEB]">CERT-02</div>
                  <div className="text-lg font-bold text-[#0A2540]">
                    {lang === "vi" ? "Hiệu chuẩn Đo lường Hạt nhân" : "Nuclear Metrology Calibration"}
                  </div>
                  <p className="text-sm sm:text-base text-[#5A6A7E]">
                    {lang === "vi"
                      ? "Quy trình hiệu chuẩn năng lượng phổ và suất liều bức xạ trên các nguồn chuẩn phòng thí nghiệm."
                      : "Energy spectrum and dose-rate calibration workflows verified against reference laboratory sources."}
                  </p>
                </div>

                <div className="p-6 border border-slate-200 bg-[#F5F8FB] space-y-2">
                  <div className="font-mono text-xs font-bold text-[#008DEB]">CERT-03</div>
                  <div className="text-lg font-bold text-[#0A2540]">
                    {lang === "vi" ? "Bản quyền Phần mềm & Thuật toán" : "Software & Algorithm IP"}
                  </div>
                  <p className="text-sm sm:text-base text-[#5A6A7E]">
                    {lang === "vi"
                      ? "Làm chủ mã nguồn phần mềm điều khiển thiết bị, thuật toán tái tạo ảnh 3D và xử lý phổ đa kênh."
                      : "Full proprietary ownership of instrument control software, 3D CT reconstruction, and MCA processing."}
                  </p>
                </div>
              </div>

              <FolderArticleList
                articles={aboutArticles.certificate}
                lang={lang}
                onOpenArticle={onOpenArticle}
              />
            </div>
          )}
        </div>
      </section>

      {/* SECTION: CONTACT (Zalo, WhatsApp 0963387126, Email bkctjsc@gmail.com, Địa chỉ & Form) */}
      <section id="contact" className="py-20 bg-white border-b border-slate-200">
        <div className="container-fluid">
          <div className="max-w-3xl mb-12 space-y-2.5">
            <div className="font-mono text-sm font-semibold uppercase tracking-[1.2px] text-[#008DEB]">
              Contact
            </div>
            <h2 className="text-3xl sm:text-4xl xl:text-[44px] font-bold tracking-tight text-[#0A2540] font-[family-name:var(--font-space-grotesk)] leading-[1.15]">
              {lang === "vi"
                ? "Kết nối Trực tiếp với Đội ngũ BKCT"
                : "Connect Directly with BKCT"}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Direct Channels (Zalo, WhatsApp, Email, Address) */}
            <div className="lg:col-span-6 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Zalo Card */}
                <a
                  href="https://zalo.me/0963387126"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-6 border border-slate-200 bg-[#F5F8FB] hover:border-[#008DEB] transition-colors space-y-2 block"
                >
                  <div className="font-mono text-xs font-bold uppercase text-[#008DEB]">
                    ZALO OFFICIAL
                  </div>
                  <div className="text-xl sm:text-2xl font-bold text-[#0A2540] font-tabular">
                    0963 387 126
                  </div>
                  <div className="text-sm text-[#5A6A7E]">
                    {lang === "vi" ? "Nhắn tin / Gọi Zalo trực tiếp →" : "Chat via Zalo →"}
                  </div>
                </a>

                {/* WhatsApp Card */}
                <a
                  href="https://wa.me/84963387126"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-6 border border-slate-200 bg-[#F5F8FB] hover:border-[#008DEB] transition-colors space-y-2 block"
                >
                  <div className="font-mono text-xs font-bold uppercase text-[#008DEB]">
                    WHATSAPP
                  </div>
                  <div className="text-xl sm:text-2xl font-bold text-[#0A2540] font-tabular">
                    +84 963 387 126
                  </div>
                  <div className="text-sm text-[#5A6A7E]">
                    {lang === "vi" ? "Liên hệ quốc tế qua WhatsApp →" : "Message on WhatsApp →"}
                  </div>
                </a>
              </div>

              {/* Email & Company Address */}
              <div className="border border-slate-200 bg-white divide-y divide-slate-200">
                <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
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
                <h3 className="text-lg sm:text-xl font-bold text-[#0A2540]">
                  {lang === "vi" ? "Gửi Yêu cầu Tư vấn & Thử nghiệm Mẫu" : "Technical Inquiry & Sample Scan"}
                </h3>
                <p className="text-sm text-[#5A6A7E]">
                  {lang === "vi"
                    ? "Hoặc để lại thông tin để kỹ sư BKCT liên hệ qua Zalo / WhatsApp / Email."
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
                      ? "Quý khách cũng có thể kết nối nhanh qua Zalo/WhatsApp 0963387126 hoặc email bkctjsc@gmail.com."
                      : "You may also reach us directly via Zalo/WhatsApp (+84 963 387 126) or bkctjsc@gmail.com."}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-sm">
                  <div>
                    <label htmlFor="client-name" className="block font-medium text-[#0A2540] mb-1.5">
                      {lang === "vi" ? "Họ tên & Đơn vị *" : "Name & Organization *"}
                    </label>
                    <input
                      id="client-name"
                      type="text"
                      required
                      placeholder={lang === "vi" ? "Nguyễn Văn A — Công ty / Viện nghiên cứu" : "Full Name — Organization"}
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
                        {lang === "vi" ? "Điện thoại / Zalo *" : "Phone / WhatsApp *"}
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
                      <option value="ct">
                        {lang === "vi" ? "Thiết bị chụp hình cắt lớp CT" : "CT Tomography Systems"}
                      </option>
                      <option value="imaging">
                        {lang === "vi" ? "Thiết bị chụp ảnh bức xạ" : "Radiation Imaging Systems"}
                      </option>
                      <option value="detector">
                        {lang === "vi" ? "Đầu dò bức xạ" : "Radiation Detectors"}
                      </option>
                      <option value="industrial">
                        {lang === "vi"
                          ? "Thiết bị đo lường điều khiển bức xạ trong công nghiệp"
                          : "Industrial Radiation Measurement & Control"}
                      </option>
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
      </section>
    </>
  );
}
