"use client";

import React, { useState } from "react";
import Image from "next/image";

interface CompanyProfileProps {
  lang: "vi" | "en";
}

export default function CompanyProfile({ lang }: CompanyProfileProps) {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [sampleType, setSampleType] = useState("semiconductor");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <section id="about" className="py-20 bg-[#F5F8FB] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 space-y-2">
          <div className="font-mono text-xs font-semibold uppercase tracking-[1.2px] text-[#008DEB]">
            {lang === "vi" ? "Về BKCT" : "About BKCT"}
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight text-[#0A2540] font-[family-name:var(--font-space-grotesk)] leading-[1.2]">
            {lang === "vi"
              ? "Cột mốc Khoa học & Năng lực Tự chủ Công nghệ"
              : "Scientific Milestone & Technological Sovereignty"}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Exact Requested Corporate & Scientific Narrative (7 cols) */}
          <div className="lg:col-span-7 bg-white border border-slate-200 p-6 sm:p-8 space-y-6">
            {/* Official Logo + Bilingual Slogan */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200">
              <Image
                src="/logo.png"
                alt="BKCT Logo"
                width={228}
                height={71}
                className="h-8 w-auto object-contain"
              />
              <div className="sm:text-right">
                <div className="text-xs font-bold text-[#0A2540]">
                  Tinh hoa Vật lý — Trí tuệ Việt Nam
                </div>
                <div className="text-[11px] text-[#5A6A7E]">
                  The Essence of Physics — Vietnamese Intellect
                </div>
              </div>
            </div>

            {/* Exact Narrative Text */}
            <div className="space-y-4 text-sm sm:text-[15px] leading-relaxed text-[#333333]">
              {lang === "vi" ? (
                <>
                  <p>
                    Tên gọi <strong className="text-[#0A2540]">BKCT (Công ty Cổ phần Công nghệ BKCT)</strong> gắn liền với cột mốc khoa học kỹ thuật mang tính lịch sử: hệ thống chụp cắt lớp điện toán chùm tia hình nón đầu tiên được nghiên cứu, thiết kế và chế tạo thành công hoàn toàn bởi đội ngũ các nhà khoa học Việt Nam.
                  </p>
                  <p>
                    Khác với các doanh nghiệp thương mại đơn thuần nhập khẩu thiết bị nguyên chiếc hoặc lắp ráp gia công theo bản vẽ nước ngoài, BKCT sở hữu năng lực làm chủ toàn diện chuỗi vật lý bức xạ, từ mô phỏng tương tác photon – vật chất, thiết kế mạch điện tử hạt nhân tốc độ cao, thuật toán tái tạo ảnh ba chiều cho đến hệ thống điều khiển cơ điện tử chính xác.
                  </p>
                  <p className="p-4 border-l-2 border-[#008DEB] bg-[#F5F8FB] text-xs sm:text-sm text-[#0A2540]">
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
                  <p className="p-4 border-l-2 border-[#008DEB] bg-[#F5F8FB] text-xs sm:text-sm text-[#0A2540]">
                    To communicate the core value of X-ray scanning combined with Physics-Informed Deep Learning to investors and industrial B2B clients, BKCT&apos;s slogan system is built on conciseness, specialized technical clarity, legibility, and strong visual impact.
                  </p>
                </>
              )}
            </div>
          </div>

          {/* Right Column: B2B Sample Scan & Engineering Contact Form (5 cols) */}
          <div id="contact" className="lg:col-span-5 bg-white border border-slate-200 p-6 sm:p-8 space-y-5">
            <div className="space-y-1 pb-4 border-b border-slate-200">
              <h3 className="text-base font-bold text-[#0A2540]">
                {lang === "vi" ? "Liên hệ Kỹ thuật & Thử nghiệm Mẫu" : "Technical Inquiry & Sample Scan"}
              </h3>
              <p className="text-xs text-[#5A6A7E]">
                {lang === "vi"
                  ? "Gửi thông tin mẫu vật hoặc nhu cầu giải pháp để kết nối với đội ngũ kỹ sư BKCT."
                  : "Submit your sample specifications or technical requirements to connect with BKCT engineers."}
              </p>
            </div>

            {formSubmitted ? (
              <div className="p-4 border border-emerald-200 bg-emerald-50 text-emerald-800 text-xs space-y-1.5">
                <div className="font-bold">
                  {lang === "vi" ? "Đã ghi nhận yêu cầu" : "Inquiry Received"}
                </div>
                <p>
                  {lang === "vi"
                    ? "Đội ngũ kỹ thuật BKCT sẽ phản hồi trong thời gian sớm nhất."
                    : "BKCT engineering team will respond to your inquiry shortly."}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div>
                  <label htmlFor="client-name" className="block font-medium text-[#0A2540] mb-1">
                    {lang === "vi" ? "Họ tên & Đơn vị *" : "Name & Organization *"}
                  </label>
                  <input
                    id="client-name"
                    type="text"
                    required
                    placeholder={lang === "vi" ? "Nguyễn Văn A — Công ty / Viện nghiên cứu" : "Full Name — Organization"}
                    className="w-full px-3 py-2.5 border border-slate-200 bg-white text-[#333333] focus:border-[#008DEB] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="client-email" className="block font-medium text-[#0A2540] mb-1">
                      Email *
                    </label>
                    <input
                      id="client-email"
                      type="email"
                      required
                      placeholder="name@company.vn"
                      className="w-full px-3 py-2.5 border border-slate-200 bg-white text-[#333333] focus:border-[#008DEB] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="client-phone" className="block font-medium text-[#0A2540] mb-1">
                      {lang === "vi" ? "Điện thoại *" : "Phone *"}
                    </label>
                    <input
                      id="client-phone"
                      type="tel"
                      required
                      placeholder="+84 ..."
                      className="w-full px-3 py-2.5 border border-slate-200 bg-white text-[#333333] focus:border-[#008DEB] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="sample-category" className="block font-medium text-[#0A2540] mb-1">
                    {lang === "vi" ? "Lĩnh vực quan tâm *" : "Application Area *"}
                  </label>
                  <select
                    id="sample-category"
                    value={sampleType}
                    onChange={(e) => setSampleType(e.target.value)}
                    className="w-full px-3 py-2.5 border border-slate-200 bg-white text-[#333333] focus:border-[#008DEB] focus:outline-none"
                  >
                    <option value="semiconductor">
                      {lang === "vi" ? "Micro-CT / Cone-Beam CT (Bán dẫn, Vật liệu)" : "Micro-CT / Cone-Beam CT"}
                    </option>
                    <option value="food">
                      {lang === "vi" ? "Soi chiếu Tia X Công nghiệp In-line" : "Industrial In-Line X-Ray"}
                    </option>
                    <option value="radiation_sensor">
                      {lang === "vi" ? "Đầu dò bức xạ & Phổ đa kênh MCA" : "Radiation Detectors & MCA"}
                    </option>
                    <option value="safety">
                      {lang === "vi" ? "Hệ thống giám sát an toàn bức xạ" : "Radiation Safety Monitoring"}
                    </option>
                  </select>
                </div>

                <div>
                  <label htmlFor="sample-details" className="block font-medium text-[#0A2540] mb-1">
                    {lang === "vi" ? "Mô tả mẫu vật hoặc yêu cầu" : "Sample Details / Requirements"}
                  </label>
                  <textarea
                    id="sample-details"
                    rows={3}
                    placeholder={lang === "vi" ? "Kích thước mẫu, vật liệu, độ phân giải mong muốn..." : "Sample dimensions, material, target resolution..."}
                    className="w-full px-3 py-2.5 border border-slate-200 bg-white text-[#333333] focus:border-[#008DEB] focus:outline-none resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="btn-press w-full py-3 rounded-full text-[11px] font-bold uppercase tracking-[1.3px] bg-[#008DEB] text-white hover:bg-[#0A2540]"
                >
                  {lang === "vi" ? "Gửi Yêu cầu Kỹ thuật" : "Submit Inquiry"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
