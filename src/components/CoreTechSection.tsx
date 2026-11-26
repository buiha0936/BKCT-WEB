"use client";

import React from "react";

interface CoreTechProps {
  lang: "vi" | "en";
}

export default function CoreTechSection({ lang }: CoreTechProps) {
  const capabilities = [
    {
      code: "TECH-01",
      titleVi: "Điện tử Hạt nhân Tốc độ cao & Xử lý xung số (FPGA DPP)",
      titleEn: "High-Speed Nuclear Electronics & FPGA DPP",
      descVi:
        "Tự chủ thiết kế phần cứng bo mạch thu nhận tín hiệu ADC 100 - 500 MSPS, bộ lọc xung hình thang số hóa Trapezoidal, phục hồi xung chồng lấp (pile-up rejection) và bộ đo thời gian picosecond TDC.",
      descEn:
        "Autonomous board-level hardware design for 100-500 MSPS digitizers, digital trapezoidal pulse shaping, pile-up rejection, and picosecond Time-to-Digital conversion.",
      specs: ["100 MSPS 14-bit ADC", "Pile-up rejection < 20ns", "TDC jitter < 50 ps"],
    },
    {
      code: "TECH-02",
      titleVi: "Tái tạo ảnh CT Liều thấp & AI Sparse-View Reconstruction",
      titleEn: "Low-Dose CT & Deep AI Sparse-View Reconstruction",
      descVi:
        "Mô hình học sâu kết hợp vật lý (Physics-Informed Deep Learning) tái tạo thể tích 3D từ ít góc chiếu (giảm từ 1,440 xuống 180 góc chiếu), giảm 75% thời gian quét và liều bức xạ cho mẫu vật sinh học & pin Lithium.",
      descEn:
        "Physics-informed deep learning models reconstructing high-fidelity 3D volumes from sparse projections, slashing acquisition time and dose by 75% for battery cells and delicate samples.",
      specs: ["75% Dose Reduction", "Voxel Resolution < 0.5 µm", "Digital Twin Mesh Output"],
    },
    {
      code: "TECH-03",
      titleVi: "Vật lý Đầu dò Nhấp nháy & Tinh thể Quang học Phân tán",
      titleEn: "Scintillation Physics & Advanced Optical Sensing",
      descVi:
        "Tích hợp và đóng gói tinh thể NaI(Tl), CsI(Tl), LaBr₃(Ce) ghép nối mảng đi-ốt quang silicon SiPM / PMT đa cực, thiết kế buồng chắn bức xạ chì Pb mô phỏng Monte Carlo Geant4.",
      descEn:
        "Crystal packaging for NaI(Tl), CsI(Tl), LaBr₃(Ce) coupled with multi-pixel SiPM arrays, shielded with lead housings optimized via Monte Carlo Geant4 simulations.",
      specs: ["< 6.8% FWHM @ 662 keV", "SiPM Temperature Comp.", "Geant4 Shielding Verified"],
    },
    {
      code: "TECH-04",
      titleVi: "Mạng Giám sát Bức xạ Phân tán Chuẩn An toàn Quốc tế",
      titleEn: "Distributed Radiation Mesh & International Safety Standards",
      descVi:
        "Hệ thống giám sát phân tán chuẩn công nghiệp LoRaWAN/RS485 với ngưỡng cảnh báo tức thời, tuân thủ nghiêm ngặt quy định an toàn bức xạ của Cục ATBXHN và tiêu chuẩn IAEA.",
      descEn:
        "Industrial LoRaWAN/RS485 distributed radiation mesh with real-time threshold telemetry, strictly complying with IAEA nuclear standards and national regulatory authorities.",
      specs: ["LoRaWAN Range > 10 km", "Continuous 24/7 Logging", "IAEA/VARANS Compliant"],
    },
  ];

  return (
    <section id="core-tech" className="py-20 border-b border-slate-200 dark:border-white/10 bg-slate-50/60 dark:bg-[#090B10]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 border-b border-slate-200 dark:border-white/10 pb-6">
          <div className="space-y-1.5">
            <div className="font-mono text-xs text-[#0284C7] font-semibold tracking-wider uppercase">
              // LÀM CHỦ TOÀN DIỆN CÔNG NGHỆ LÕI
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0A2540] dark:text-slate-100 font-[family-name:var(--font-space-grotesk)]">
              {lang === "vi" ? "Năng lực Tự chủ Công nghệ Lõi BKCT" : "BKCT Core Technological Autonomy"}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 max-w-md font-sans">
            {lang === "vi"
              ? "Tự chủ 100% từ thiết kế vi mạch FPGA hạt nhân, quang phổ nhấp nháy đến thuật toán xử lý dữ liệu lớn 3D."
              : "End-to-end sovereignty from nuclear FPGA electronics to scintillation physics and 3D volumetric AI."}
          </p>
        </div>

        {/* 4 Architectural Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {capabilities.map((item) => (
            <div
              key={item.code}
              className="p-6 rounded-sm border border-slate-200 dark:border-white/10 bg-white dark:bg-[#111520] flex flex-col justify-between hover:border-[#0284C7] dark:hover:border-[#0284C7] transition-all group shadow-xs"
            >
              <div className="space-y-3.5">
                <div className="font-mono text-xs text-[#0284C7] font-bold tracking-wider">
                  [{item.code}]
                </div>
                <h3 className="font-bold text-sm text-[#0A2540] dark:text-slate-100 leading-snug group-hover:text-[#0284C7] transition-colors">
                  {lang === "vi" ? item.titleVi : item.titleEn}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
                  {lang === "vi" ? item.descVi : item.descEn}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-100 dark:border-white/10 space-y-1.5 font-mono text-[11px]">
                {item.specs.map((sp, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7]"></span>
                    <span>{sp}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
