"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLang } from "@/components/LangProvider";
import { FolderArticleList } from "@/components/FolderArticleList";
import ArticleModal from "@/components/ArticleModal";
import type { ContentArticle, SiteContent } from "@/lib/content";

export type AboutRouteTab = "company-profile" | "factory" | "certificate";

interface AboutPageClientProps {
  tab: AboutRouteTab;
  aboutArticles: SiteContent["about"];
}

export default function AboutPageClient({
  tab,
  aboutArticles,
}: AboutPageClientProps) {
  const { lang } = useLang();
  const [openArticle, setOpenArticle] = useState<ContentArticle | null>(null);

  const tabs: { id: AboutRouteTab; label: string }[] = [
    { id: "company-profile", label: "Company Profile" },
    { id: "factory", label: "Factory" },
    { id: "certificate", label: "Certificate" },
  ];

  const currentTabLabel = tabs.find((t) => t.id === tab)?.label || "Company Profile";

  return (
    <main className="flex-1 pt-28 pb-20 bg-[#F5F8FB]">
      <div className="container-fluid space-y-10">
        {/* Breadcrumb */}
        <nav className="font-mono text-xs sm:text-sm text-[#5A6A7E] flex items-center gap-2">
          <Link href="/" className="hover:text-[#008DEB]">Home</Link>
          <span>/</span>
          <span>{lang === "vi" ? "Về BKCT" : "About BKCT"}</span>
          <span>/</span>
          <span className="text-[#0A2540] font-semibold">{currentTabLabel}</span>
        </nav>

        {/* Header & Route Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-3xl">
            <div className="font-mono text-sm font-semibold uppercase tracking-[1.2px] text-[#008DEB]">
              {lang === "vi" ? "Về BKCT" : "About BKCT"}
            </div>
            <h1 className="text-3xl sm:text-4xl xl:text-[48px] font-bold tracking-tight text-[#0A2540] font-[family-name:var(--font-space-grotesk)] leading-[1.15]">
              {currentTabLabel}
            </h1>
          </div>

          <div className="flex flex-wrap gap-2">
            {tabs.map((t) => {
              const isActive = t.id === tab;
              return (
                <Link
                  key={t.id}
                  href={`/ve-bkct/${t.id}`}
                  className={`btn-press px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-[0.8px] border ${
                    isActive
                      ? "bg-[#0A2540] text-white border-[#0A2540]"
                      : "bg-white text-[#333333] border-slate-200 hover:border-[#008DEB] hover:text-[#008DEB]"
                  }`}
                >
                  {t.label}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Company Profile */}
        {tab === "company-profile" && (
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
                      {lang === "vi" ? "Mô phỏng tương tác photon – vật chất" : "Photon–matter simulation and collimation"}
                    </div>
                  </li>
                  <li className="border-b border-slate-200 pb-3">
                    <div className="font-bold">02. {lang === "vi" ? "Điện tử Hạt nhân" : "Nuclear Electronics"}</div>
                    <div className="text-xs sm:text-sm text-[#5A6A7E] mt-0.5">
                      {lang === "vi" ? "Mạch thu nhận xung FPGA tốc độ cao" : "High-speed FPGA pulse digitization"}
                    </div>
                  </li>
                  <li className="border-b border-slate-200 pb-3">
                    <div className="font-bold">03. {lang === "vi" ? "Tái tạo 3D và AI" : "3D Reconstruction and AI"}</div>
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
              onOpenArticle={setOpenArticle}
            />
          </div>
        )}

        {/* Factory */}
        {tab === "factory" && (
          <div className="bg-white border border-slate-200 p-6 sm:p-10 space-y-8">
            <div className="max-w-3xl space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0A2540] font-[family-name:var(--font-space-grotesk)]">
                {lang === "vi"
                  ? "Cơ sở Nghiên cứu, Chế tạo và Tích hợp Hệ thống (Factory)"
                  : "Manufacturing, Integration and Calibration Facility"}
              </h2>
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
                  {lang === "vi" ? "Xưởng Cơ khí và Che chắn" : "Precision Mechanics and Shielding"}
                </div>
                <p className="text-sm sm:text-base text-[#5A6A7E] leading-relaxed">
                  {lang === "vi"
                    ? "Gia công khung máy, buồng chì chống rò rỉ bức xạ và lắp đặt hệ truyền động chính xác cho máy chụp cắt lớp CT và băng tải tia X."
                    : "Fabrication of precision frames, lead-shielded cabinets, and multi-axis rotary motion systems."}
                </p>
              </div>

              <div className="p-6 space-y-2">
                <div className="font-mono text-xs font-bold text-[#008DEB]">AREA 02</div>
                <div className="text-lg font-bold text-[#0A2540]">
                  {lang === "vi" ? "Phòng Điện tử và Đầu dò" : "Electronics and Detector Lab"}
                </div>
                <p className="text-sm sm:text-base text-[#5A6A7E] leading-relaxed">
                  {lang === "vi"
                    ? "Ghép nối tinh thể nhấp nháy, lắp ráp bo mạch xử lý xung FPGA đa kênh và kiểm tra độ ổn định nhiệt độ, nhiễu nền."
                    : "Scintillator optical coupling, high-speed FPGA board assembly, and thermal and noise stability testing."}
                </p>
              </div>

              <div className="p-6 space-y-2">
                <div className="font-mono text-xs font-bold text-[#008DEB]">AREA 03</div>
                <div className="text-lg font-bold text-[#0A2540]">
                  {lang === "vi" ? "Buồng Hiệu chuẩn và QC" : "Calibration and QC Bay"}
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
              onOpenArticle={setOpenArticle}
            />
          </div>
        )}

        {/* Certificate */}
        {tab === "certificate" && (
          <div className="bg-white border border-slate-200 p-6 sm:p-10 space-y-8">
            <div className="max-w-3xl space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0A2540] font-[family-name:var(--font-space-grotesk)]">
                {lang === "vi"
                  ? "Chứng nhận, Tiêu chuẩn và Sở hữu Trí tuệ (Certificate)"
                  : "Certifications, Standards and Intellectual Property"}
              </h2>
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
                  {lang === "vi" ? "An toàn Bức xạ và Thiết bị X-quang" : "Radiation Safety Compliance"}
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
                  {lang === "vi" ? "Bản quyền Phần mềm và Thuật toán" : "Software and Algorithm IP"}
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
              onOpenArticle={setOpenArticle}
            />
          </div>
        )}
      </div>

      <ArticleModal
        article={openArticle}
        lang={lang}
        onClose={() => setOpenArticle(null)}
      />
    </main>
  );
}
