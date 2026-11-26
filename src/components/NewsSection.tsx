"use client";

import React, { useState } from "react";

interface NewsSectionProps {
  lang: "vi" | "en";
}

interface Article {
  id: string;
  tagVi: string;
  tagEn: string;
  date: string;
  titleVi: string;
  titleEn: string;
  excerptVi: string;
  excerptEn: string;
  bodyVi: string[];
  bodyEn: string[];
}

export default function NewsSection({ lang }: NewsSectionProps) {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  const articles: Article[] = [
    {
      id: "cbct-physics-ai",
      tagVi: "Công nghệ Lõi",
      tagEn: "Core Technology",
      date: "2026-11-20",
      titleVi: "Ứng dụng Học sâu Vật lý trong Tái tạo ảnh Chụp cắt lớp Chùm tia Hình nón (CBCT)",
      titleEn: "Physics-Informed Deep Learning for Cone-Beam CT Reconstruction",
      excerptVi:
        "Giải pháp kết hợp mô phỏng tương tác photon – vật chất và mạng nơ-ron sâu giúp giảm số góc chiếu mà vẫn giữ nguyên độ sắc nét cấu trúc vi mô.",
      excerptEn:
        "Combining photon–matter physics modeling with deep neural networks cuts projection count while preserving sub-micron structural fidelity.",
      bodyVi: [
        "Trong chụp cắt lớp điện toán chùm tia hình nón (CBCT), việc giảm số lượng ảnh chiếu nhằm rút ngắn thời gian quét và giảm liều bức xạ thường gây ra nhiễu sọc và mất chi tiết biên.",
        "Đội ngũ kỹ sư BKCT đã phát triển kiến trúc tái tạo ảnh kết hợp trực tiếp phương trình truyền bức xạ vật lý vào mạng Học sâu, giúp khôi phục chính xác bản đồ mật độ 3D chỉ từ một phần tư số góc chiếu truyền thống.",
        "Giải pháp này mở ra khả năng kiểm tra 100% mẫu vật công nghiệp nhạy cảm và linh kiện bán dẫn ngay trên dây chuyền với tốc độ cao.",
      ],
      bodyEn: [
        "In Cone-Beam Computed Tomography (CBCT), reducing X-ray projections to speed up inspection and lower dose traditionally introduces streak artifacts and edge blur.",
        "BKCT engineers developed a Physics-Informed Deep Learning reconstruction pipeline that embeds radiation transport equations directly into the neural architecture, recovering accurate 3D density maps from sparse projections.",
        "This breakthrough enables high-throughput, 100% non-destructive inspection of delicate industrial components and semiconductor packages.",
      ],
    },
    {
      id: "inline-xray-export",
      tagVi: "Giải pháp Công nghiệp",
      tagEn: "Industrial Solution",
      date: "2026-11-12",
      titleVi: "Soi chiếu Tia X Năng lượng Kép trong Kiểm soát Chất lượng Thực phẩm & Nông sản",
      titleEn: "Dual-Energy X-Ray Radiography for Food & Agricultural Quality Assurance",
      excerptVi:
        "Phân tách vật liệu theo số hiệu nguyên tử hiệu dụng giúp phát hiện chính xác dị vật thủy tinh, đá sỏi, kim loại và mảnh xương siêu nhỏ.",
      excerptEn:
        "Atomic-number material discrimination accurately detects fine glass, stone, metal, and bone fragments on high-speed conveyor lines.",
      bodyVi: [
        "Các dây chuyền chế biến thủy hải sản và nông sản xuất khẩu đòi hỏi khả năng phát hiện dị vật mật độ thấp như mảnh xương nhỏ, thủy tinh hoặc nhựa cứng lẫn trong sản phẩm có độ dày không đồng đều.",
        "Hệ thống chụp ảnh bức xạ năng lượng kép (Dual-Energy DEXA) của BKCT thu nhận đồng thời hai dải phổ năng lượng thấp và cao qua mảng đầu dò tuyến tính tốc độ cao.",
        "Thuật toán phân tích vi sai loại bỏ ảnh hưởng của độ dày sản phẩm, làm nổi bật chính xác dị vật và kích hoạt cơ cấu loại bỏ tự động ở tốc độ băng tải lên đến 90 m/phút.",
      ],
      bodyEn: [
        "Export seafood and agricultural processing lines require reliable detection of low-density contaminants such as fine bone fragments, glass, or stones inside products of varying thickness.",
        "BKCT's Dual-Energy (DEXA) radiographic system simultaneously captures low- and high-energy X-ray bands via a fast linear detector array.",
        "Differential attenuation processing removes product thickness variations, isolating foreign bodies and triggering automated pneumatic rejection at belt speeds up to 90 m/min.",
      ],
    },
    {
      id: "fpga-mca-16k",
      tagVi: "Sản phẩm Mới",
      tagEn: "Product Release",
      date: "2026-11-02",
      titleVi: "Nội địa hóa Mạch Điện tử Hạt nhân FPGA & Bộ Phân tích Phổ Đa kênh 16,384 Kênh",
      titleEn: "Sovereign Nuclear FPGA Electronics & 16,384-Channel MCA Spectrometer",
      excerptVi:
        "Làm chủ hoàn toàn phần cứng thu nhận xung ADC tốc độ cao và xử lý xung số thời gian thực cho đầu dò nhấp nháy và mạng giám sát bức xạ.",
      excerptEn:
        "Full ownership of high-speed ADC pulse digitization and real-time DSP filtering for scintillation detectors and radiation safety networks.",
      bodyVi: [
        "Thay vì phụ thuộc vào các module phân tích phổ nhập khẩu giá thành cao và khó tùy biến, BKCT đã thiết kế và chế tạo thành công bo mạch điện tử hạt nhân trên nền tảng FPGA tốc độ cao.",
        "Mạch sử dụng bộ chuyển đổi ADC 100 MSPS kết hợp bộ lọc xung hình thang số hóa (Trapezoidal DPP), giúp duy trì độ phân giải năng lượng ổn định ngay cả khi tốc độ đếm xung bức xạ tăng cao.",
        "Module dễ dàng tích hợp vào cả đầu dò cầm tay, trạm đo phổ phòng thí nghiệm lẫn mạng lưới cảm biến giám sát an toàn bức xạ LoRaWAN/RS485 trong công nghiệp.",
      ],
      bodyEn: [
        "Instead of relying on costly imported spectroscopy modules, BKCT engineered and manufactured a custom nuclear pulse-processing board built on high-speed FPGA architecture.",
        "Featuring a 100 MSPS ADC and digital trapezoidal pulse shaping (DPP), the system preserves energy resolution even under high radiation count rates.",
        "The module integrates seamlessly into laboratory gamma spectrometers, portable probes, and industrial LoRaWAN/RS485 radiation safety networks.",
      ],
    },
  ];

  return (
    <section id="news" className="py-20 bg-[#F5F8FB] border-b border-slate-200">
      <div className="container-fluid">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="space-y-2.5 max-w-3xl">
            <div className="font-mono text-sm font-semibold uppercase tracking-[1.2px] text-[#008DEB]">
              {lang === "vi" ? "Tin tức & Giải pháp" : "Newsroom & Solutions"}
            </div>
            <h2 className="text-3xl sm:text-4xl xl:text-[44px] font-bold tracking-tight text-[#0A2540] font-[family-name:var(--font-space-grotesk)] leading-[1.15]">
              {lang === "vi"
                ? "Công nghệ, Sản phẩm & Giải pháp Tiên tiến"
                : "Technology, Product Updates & Advanced Solutions"}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#5A6A7E] max-w-md">
            {lang === "vi"
              ? "Cập nhật các nghiên cứu, dòng thiết bị mới và giải pháp ứng dụng bức xạ công nghiệp từ BKCT."
              : "Latest research highlights, product releases, and industrial radiation solutions from BKCT."}
          </p>
        </div>

        {/* 3-Column Bruker-style Flat News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {articles.map((art) => (
            <article
              key={art.id}
              className="bg-white border border-slate-200 p-7 flex flex-col justify-between gap-6 hover:border-[#008DEB] transition-colors"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="font-bold uppercase tracking-wider text-[#008DEB]">
                    {lang === "vi" ? art.tagVi : art.tagEn}
                  </span>
                  <span className="text-[#5A6A7E] font-tabular">{art.date}</span>
                </div>

                <h3 className="text-xl font-bold text-[#0A2540] leading-snug font-[family-name:var(--font-space-grotesk)]">
                  {lang === "vi" ? art.titleVi : art.titleEn}
                </h3>

                <p className="text-sm sm:text-base text-[#333333] leading-relaxed">
                  {lang === "vi" ? art.excerptVi : art.excerptEn}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setSelectedArticle(art)}
                  className="font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.8px] text-[#008DEB] hover:text-[#0A2540] transition-colors"
                >
                  {lang === "vi" ? "Đọc bài viết →" : "Read more →"}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Clean Article Reader Modal */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 bg-[#0A2540]/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="bg-white border border-slate-200 max-w-3xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-10 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <div className="font-mono text-xs sm:text-sm flex items-center gap-3">
                <span className="font-bold uppercase text-[#008DEB]">
                  {lang === "vi" ? selectedArticle.tagVi : selectedArticle.tagEn}
                </span>
                <span className="text-slate-300">|</span>
                <span className="text-[#5A6A7E] font-tabular">{selectedArticle.date}</span>
              </div>

              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                className="px-4 py-1.5 rounded-full border border-slate-200 text-xs font-bold uppercase text-[#0A2540] hover:border-[#008DEB] hover:text-[#008DEB]"
              >
                {lang === "vi" ? "Đóng ✕" : "Close ✕"}
              </button>
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold text-[#0A2540] font-[family-name:var(--font-space-grotesk)] leading-tight">
              {lang === "vi" ? selectedArticle.titleVi : selectedArticle.titleEn}
            </h3>

            <div className="space-y-4 text-base sm:text-lg text-[#333333] leading-relaxed">
              {(lang === "vi" ? selectedArticle.bodyVi : selectedArticle.bodyEn).map(
                (para, idx) => (
                  <p key={idx}>{para}</p>
                )
              )}
            </div>

            <div className="pt-6 border-t border-slate-200 flex justify-end">
              <a
                href="#contact"
                onClick={() => setSelectedArticle(null)}
                className="btn-press px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-[1.2px] bg-[#008DEB] text-white hover:bg-[#0A2540]"
              >
                {lang === "vi" ? "Trao đổi với Kỹ sư BKCT" : "Consult BKCT Engineers"}
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
