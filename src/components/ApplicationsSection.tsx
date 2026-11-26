"use client";

import React from "react";

interface ApplicationsProps {
  lang: "vi" | "en";
}

export default function ApplicationsSection({ lang }: ApplicationsProps) {
  const industries = [
    {
      code: "01",
      sectorVi: "Bán dẫn & Vi điện tử",
      sectorEn: "Semiconductor & Microelectronics",
      itemsVi: [
        "Kiểm tra mối hàn BGA và tỉ lệ bọt khí voiding không phá hủy",
        "Phát hiện nứt vi mô silicon die và biến dạng dây nối vàng",
        "Đánh giá đóng gói đa lớp 2.5D / 3D IC và cảm biến MEMS",
      ],
      itemsEn: [
        "Non-destructive BGA solder ball and voiding ratio inspection",
        "Silicon die micro-crack and gold bonding wire analysis",
        "2.5D / 3D IC packaging and MEMS volumetric verification",
      ],
    },
    {
      code: "02",
      sectorVi: "Thực phẩm & Nông sản xuất khẩu",
      sectorEn: "Food & Agricultural Export",
      itemsVi: [
        "Soi chiếu 100% dị vật kim loại, thủy tinh, mảnh xương trong dây chuyền",
        "Kiểm tra khuyết tật rỗng bên trong hạt điều, cà phê và nông sản",
        "Loại bỏ tự động sản phẩm lỗi theo tốc độ băng tải công nghiệp",
      ],
      itemsEn: [
        "100% in-line detection of metal, glass, and bone fragments",
        "Internal cavity and defect screening for cashew, coffee, and nuts",
        "Automated high-speed rejection synchronized with conveyor lines",
      ],
    },
    {
      code: "03",
      sectorVi: "Y học Hạt nhân & Y tế",
      sectorEn: "Nuclear Medicine & Healthcare",
      itemsVi: [
        "Định lượng đồng vị phóng xạ phục vụ chẩn đoán và điều trị",
        "Giám sát liên tục suất liều bức xạ tại phòng X-quang và xạ trị",
        "Cảnh báo tức thời khi vượt ngưỡng an toàn cho nhân viên y tế",
      ],
      itemsEn: [
        "Radioisotope assay for nuclear medicine diagnostics and therapy",
        "Continuous ambient dose monitoring in X-ray and Linac suites",
        "Real-time threshold alerting to protect clinical personnel",
      ],
    },
    {
      code: "04",
      sectorVi: "Địa chất, Vật liệu & Năng lượng",
      sectorEn: "Geology, Materials & Energy",
      itemsVi: [
        "Chụp Micro-CT lõi khoan đá và mô hình hóa mạng lưới lỗ rỗng",
        "Phân tích cấu trúc điện cực và tách lớp bên trong pin Lithium-ion",
        "Phân loại quặng khoáng sản và than đá bằng tia X năng lượng kép",
      ],
      itemsEn: [
        "Micro-CT rock core scanning and pore-network digital twins",
        "Lithium-ion battery electrode integrity and delamination checks",
        "Dual-energy X-ray sorting for mineral ores and coal grading",
      ],
    },
  ];

  return (
    <section id="applications" className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 space-y-2">
          <div className="font-mono text-xs font-semibold uppercase tracking-[1.2px] text-[#008DEB]">
            {lang === "vi" ? "Lĩnh vực triển khai" : "Industry Domains"}
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight text-[#0A2540] font-[family-name:var(--font-space-grotesk)] leading-[1.2]">
            {lang === "vi" ? "Ứng dụng Công nghiệp Trọng yếu" : "Critical Industrial Applications"}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-slate-200 divide-y md:divide-y-0 md:divide-x divide-slate-200">
          {industries.map((ind) => (
            <div key={ind.code} className="p-6 bg-white flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div className="font-mono text-xs font-bold text-[#008DEB]">{ind.code}</div>
                <h3 className="text-base font-bold text-[#0A2540] leading-snug">
                  {lang === "vi" ? ind.sectorVi : ind.sectorEn}
                </h3>
                <ul className="space-y-2.5">
                  {(lang === "vi" ? ind.itemsVi : ind.itemsEn).map((it, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-[#333333] leading-relaxed">
                      <span className="text-[#008DEB] font-bold mt-0.5">›</span>
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
