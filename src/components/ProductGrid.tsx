"use client";

import React, { useState } from "react";

interface ProductGridProps {
  lang: "vi" | "en";
}

export default function ProductGrid({ lang }: ProductGridProps) {
  const [activeTab, setActiveTab] = useState<number>(0);

  const products = [
    {
      id: "micro-ct",
      code: "01",
      categoryVi: "Chẩn đoán 3D độ phân giải cao",
      categoryEn: "High-Resolution 3D Tomography",
      nameVi: "Hệ thiết bị Micro-CT & Cone-Beam CT",
      nameEn: "Micro-CT & Cone-Beam CT Systems",
      summaryVi: "Tái tạo ảnh cắt lớp vi tính 3D liều thấp bằng Học sâu Vật lý, phân tích vi cấu trúc và khuyết tật không phá hủy.",
      summaryEn: "Low-dose 3D computed tomography powered by Physics-Informed Deep Learning for non-destructive inspection.",
      schematicSvg: (
        <svg className="w-full h-36" viewBox="0 0 360 140" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="45" width="52" height="50" fill="#0A2540" stroke="#008DEB" strokeWidth="1.2" />
          <text x="46" y="68" fill="#FFFFFF" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">X-TUBE</text>
          <text x="46" y="80" fill="#38BDF8" fontSize="7" fontFamily="monospace" textAnchor="middle">&lt;1µm</text>

          <polygon points="72,70 160,35 160,105" fill="rgba(0, 141, 235, 0.08)" stroke="#008DEB" strokeWidth="0.8" strokeDasharray="3 2" />
          <polygon points="160,35 268,15 268,125 160,105" fill="rgba(0, 141, 235, 0.04)" stroke="#008DEB" strokeWidth="0.8" strokeDasharray="3 2" />

          <ellipse cx="160" cy="70" rx="14" ry="24" fill="#F5F8FB" stroke="#D97706" strokeWidth="1.4" />
          <circle cx="160" cy="70" r="4.5" fill="#D97706" />
          <text x="160" y="114" fill="#D97706" fontSize="8" fontFamily="monospace" textAnchor="middle">STAGE θ</text>

          <rect x="268" y="15" width="20" height="110" fill="#0A2540" stroke="#008DEB" strokeWidth="1.2" />
          <text x="278" y="135" fill="#5A6A7E" fontSize="8" fontFamily="monospace" textAnchor="middle">CMOS FPD</text>

          <path d="M 292 70 H 318" stroke="#008DEB" strokeWidth="1.4" />
          <rect x="318" y="54" width="32" height="32" fill="#F5F8FB" stroke="#0A2540" strokeWidth="1.2" />
          <text x="334" y="73" fill="#0A2540" fontSize="7.5" fontFamily="monospace" textAnchor="middle" fontWeight="bold">3D AI</text>
        </svg>
      ),
      specs: [
        {
          featureVi: "Nguồn phát tia X",
          featureEn: "X-Ray Source",
          spec: "20 – 160 kVp Microfocus (< 1.0 µm)",
          benefitVi: "Quan sát rõ chi tiết vi mô dưới 0.5 µm",
          benefitEn: "Resolves sub-0.5 µm internal features",
        },
        {
          featureVi: "Tái tạo thể tích 3D",
          featureEn: "3D Reconstruction",
          spec: "Sparse-View AI + FDK",
          benefitVi: "Giảm thời gian quét và liều chiếu mẫu",
          benefitEn: "Reduces scan time and radiation dose",
        },
        {
          featureVi: "Cơ điện tử mẫu",
          featureEn: "Sample Stage",
          specVi: "Bàn xoay chính xác đa trục",
          specEn: "Multi-axis precision rotary stage",
          benefitVi: "Định vị tâm quay ổn định ở mọi góc θ",
          benefitEn: "Stable rotational alignment across angles",
        },
        {
          featureVi: "Định dạng xuất",
          featureEn: "Data Export",
          spec: "DICOM, VGI, STL, Raw Voxel",
          benefitVi: "Tương thích phần mềm mô phỏng CAD/CAE",
          benefitEn: "Direct CAD/CAE digital twin integration",
        },
      ],
      applicationsVi: "Kiểm tra mối hàn BGA bán dẫn, phân tích mẫu vật sinh học, lõi khoan địa chất và vật liệu pin.",
      applicationsEn: "Semiconductor BGA inspection, biological specimens, geological cores, and battery electrodes.",
    },
    {
      id: "inline-xray",
      code: "02",
      categoryVi: "Kiểm định dây chuyền tự động",
      categoryEn: "Automated In-Line Inspection",
      nameVi: "Thiết bị soi chiếu tia X công nghiệp",
      nameEn: "Industrial In-Line X-Ray Systems",
      summaryVi: "Kiểm tra 100% dị vật trong thực phẩm, nông sản, thủy sản và phân loại khoáng sản tốc độ cao trên băng tải.",
      summaryEn: "100% in-line foreign body detection for food/seafood and high-speed dual-energy mineral sorting.",
      schematicSvg: (
        <svg className="w-full h-36" viewBox="0 0 360 140" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="75" width="320" height="10" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1" />
          <circle cx="32" cy="80" r="3.5" fill="#5A6A7E" />
          <circle cx="328" cy="80" r="3.5" fill="#5A6A7E" />

          <rect x="65" y="55" width="32" height="20" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1" />
          <rect x="160" y="55" width="32" height="20" fill="#FFFFFF" stroke="#008DEB" strokeWidth="1.4" />
          <circle cx="176" cy="65" r="2.5" fill="#D97706" />

          <rect x="156" y="16" width="40" height="24" fill="#0A2540" stroke="#008DEB" strokeWidth="1.2" />
          <text x="176" y="31" fill="#FFFFFF" fontSize="8" fontFamily="monospace" textAnchor="middle">FAN-BEAM</text>
          <polygon points="176,40 146,85 206,85" fill="rgba(0, 141, 235, 0.1)" stroke="#008DEB" strokeWidth="0.8" strokeDasharray="2 2" />

          <rect x="140" y="95" width="72" height="16" fill="#0A2540" stroke="#D97706" strokeWidth="1.2" />
          <text x="176" y="106" fill="#FBBF24" fontSize="7.5" fontFamily="monospace" textAnchor="middle">DUAL-ENERGY</text>

          <path d="M 270 46 V 72" stroke="#D97706" strokeWidth="1.6" strokeDasharray="3 2" />
          <rect x="255" y="24" width="32" height="20" fill="#FEF3C7" stroke="#D97706" strokeWidth="1" />
          <text x="271" y="37" fill="#92400E" fontSize="7" fontFamily="monospace" textAnchor="middle" fontWeight="bold">REJECT</text>
        </svg>
      ),
      specs: [
        {
          featureVi: "Tốc độ băng tải",
          featureEn: "Belt Speed",
          specVi: "Lên tới 90 m/phút",
          specEn: "Up to 90 m/min",
          benefitVi: "Đáp ứng dây chuyền sản xuất công suất lớn",
          benefitEn: "Matches high-throughput factory lines",
        },
        {
          featureVi: "Cảm biến tuyến tính",
          featureEn: "Linear Array",
          specVi: "Dual-Energy DEXA (Hi/Lo)",
          specEn: "Dual-Energy DEXA (Hi/Lo)",
          benefitVi: "Phân tách vật liệu theo mật độ và số hiệu nguyên tử",
          benefitEn: "Separates materials by density & atomic number",
        },
        {
          featureVi: "Độ nhạy dị vật",
          featureEn: "Sensitivity",
          specVi: "Kim loại Ø 0.2 mm · Thủy tinh Ø 0.8 mm",
          specEn: "Metal Ø 0.2 mm · Glass Ø 0.8 mm",
          benefitVi: "Phát hiện chính xác mảnh xương, đá, kim loại",
          benefitEn: "Detects fine metal, glass, and bone fragments",
        },
        {
          featureVi: "Vỏ thiết bị",
          featureEn: "Enclosure",
          specVi: "Thép không gỉ Inox 316 kháng ẩm",
          specEn: "Washdown 316 Stainless Steel",
          benefitVi: "Phù hợp môi trường chế biến thủy hải sản",
          benefitEn: "Built for washdown food processing plants",
        },
      ],
      applicationsVi: "Kiểm định 100% thủy hải sản xuất khẩu, phát hiện dị vật nông sản đóng gói, phân loại than đá/quặng.",
      applicationsEn: "Seafood export contaminant screening, packaged agri-food QA, and coal/mineral grading.",
    },
    {
      id: "radiation-detectors",
      code: "03",
      categoryVi: "Nội địa hóa phần cứng hạt nhân",
      categoryEn: "Nuclear Sensors & Electronics",
      nameVi: "Đầu dò bức xạ & Thiết bị đo lường",
      nameEn: "Radiation Detectors & Nuclear Electronics",
      summaryVi: "Chế tạo đầu dò nhấp nháy, ống đếm GM, mạch điện tử hạt nhân FPGA tốc độ cao, bộ đo thời gian TDC và MCA 16K.",
      summaryEn: "Scintillation detectors, GM tubes, high-speed FPGA nuclear electronics, TDC, and 16K-channel MCA.",
      schematicSvg: (
        <svg className="w-full h-36" viewBox="0 0 360 140" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M 15 70 Q 30 60 45 70 T 75 70" stroke="#D97706" strokeWidth="1.5" />
          <text x="45" y="55" fill="#D97706" fontSize="8" fontFamily="monospace" textAnchor="middle">γ / X-Ray</text>

          <rect x="75" y="45" width="54" height="50" fill="#F5F8FB" stroke="#008DEB" strokeWidth="1.2" />
          <text x="102" y="68" fill="#0A2540" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">NaI(Tl)</text>
          <text x="102" y="80" fill="#5A6A7E" fontSize="7" fontFamily="monospace" textAnchor="middle">Scintillator</text>

          <rect x="135" y="45" width="52" height="50" fill="#0A2540" stroke="#D97706" strokeWidth="1.2" />
          <text x="161" y="68" fill="#FFFFFF" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">SiPM/PMT</text>
          <text x="161" y="80" fill="#FBBF24" fontSize="7" fontFamily="monospace" textAnchor="middle">Sensor</text>

          <path d="M 187 70 H 212" stroke="#5A6A7E" strokeWidth="1.2" />
          <rect x="212" y="48" width="46" height="44" fill="#F5F8FB" stroke="#008DEB" strokeWidth="1.2" />
          <text x="235" y="68" fill="#008DEB" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">ADC</text>
          <text x="235" y="79" fill="#5A6A7E" fontSize="7" fontFamily="monospace" textAnchor="middle">100 MSPS</text>

          <path d="M 258 70 H 282" stroke="#008DEB" strokeWidth="1.2" />
          <rect x="282" y="42" width="64" height="56" fill="#0A2540" stroke="#008DEB" strokeWidth="1.2" />
          <text x="314" y="65" fill="#FFFFFF" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">FPGA DPP</text>
          <text x="314" y="77" fill="#38BDF8" fontSize="7" fontFamily="monospace" textAnchor="middle">16,384 CH</text>
        </svg>
      ),
      specs: [
        {
          featureVi: "Tinh thể & Đầu dò",
          featureEn: "Detector Probes",
          spec: "NaI(Tl), CsI(Tl), SiPM / PMT, GM",
          benefitVi: "Tối ưu độ nhạy theo dải năng lượng mục tiêu",
          benefitEn: "Tuned sensitivity across target energy bands",
        },
        {
          featureVi: "Phân tích phổ đa kênh",
          featureEn: "MCA Analyzer",
          specVi: "16,384 kênh (16K Channels)",
          specEn: "16,384 Channels (16K)",
          benefitVi: "Phân tách sắc nét các đỉnh đồng vị gần nhau",
          benefitEn: "Cleanly resolves adjacent isotope peaks",
        },
        {
          featureVi: "Xử lý xung số FPGA",
          featureEn: "FPGA DPP",
          specVi: "ADC 100 MSPS · Bộ lọc Trapezoidal",
          specEn: "100 MSPS ADC · Trapezoidal Filter",
          benefitVi: "Giữ độ phân giải ổn định ở tốc độ đếm cao",
          benefitEn: "Maintains resolution under high count rates",
        },
        {
          featureVi: "Đo thời gian TDC",
          featureEn: "TDC Timing",
          specVi: "Độ phân giải picosecond",
          specEn: "Picosecond resolution",
          benefitVi: "Phục vụ các bài toán đo trùng phùng hạt nhân",
          benefitEn: "Enables coincidence nuclear measurements",
        },
      ],
      applicationsVi: "Đo phổ Gamma phòng thí nghiệm, định lượng đồng vị y học hạt nhân, trạm kiểm tra an ninh nguồn phóng xạ.",
      applicationsEn: "Gamma spectroscopy labs, nuclear medicine assay, and radiation portal monitoring.",
    },
    {
      id: "radiation-safety",
      code: "04",
      categoryVi: "An toàn bức xạ 24/7",
      categoryEn: "24/7 Radiation Safety",
      nameVi: "Hệ thống giám sát an toàn bức xạ",
      nameEn: "Continuous Radiation Safety Network",
      summaryVi: "Mạng cảm biến không dây LoRaWAN/RS485 cảnh báo vượt ngưỡng 24/7 cho bệnh viện, cơ sở chiếu xạ và môi trường.",
      summaryEn: "Wireless LoRaWAN/RS485 sensor network providing 24/7 threshold alerts for hospitals and irradiation sites.",
      schematicSvg: (
        <svg className="w-full h-36" viewBox="0 0 360 140" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="24" y="30" width="60" height="36" fill="#F5F8FB" stroke="#008DEB" strokeWidth="1.2" />
          <text x="54" y="46" fill="#0A2540" fontSize="7.5" fontFamily="monospace" textAnchor="middle" fontWeight="bold">NODE 01</text>
          <text x="54" y="57" fill="#008DEB" fontSize="7" fontFamily="monospace" textAnchor="middle">0.12 µSv/h</text>

          <rect x="24" y="82" width="60" height="36" fill="#F5F8FB" stroke="#008DEB" strokeWidth="1.2" />
          <text x="54" y="98" fill="#0A2540" fontSize="7.5" fontFamily="monospace" textAnchor="middle" fontWeight="bold">NODE 02</text>
          <text x="54" y="109" fill="#008DEB" fontSize="7" fontFamily="monospace" textAnchor="middle">0.15 µSv/h</text>

          <path d="M 84 48 Q 112 52 142 70 M 84 100 Q 112 90 142 70" stroke="#008DEB" strokeWidth="1.2" strokeDasharray="3 2" />

          <rect x="142" y="45" width="68" height="50" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.4" />
          <text x="176" y="67" fill="#D97706" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">GATEWAY</text>
          <text x="176" y="79" fill="#5A6A7E" fontSize="7" fontFamily="monospace" textAnchor="middle">LoRaWAN / RS485</text>

          <path d="M 210 70 H 246" stroke="#5A6A7E" strokeWidth="1.2" />
          <rect x="246" y="36" width="96" height="68" fill="#0A2540" stroke="#008DEB" strokeWidth="1.2" />
          <text x="294" y="62" fill="#FFFFFF" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">SCADA SERVER</text>
          <text x="294" y="76" fill="#38BDF8" fontSize="7" fontFamily="monospace" textAnchor="middle">24/7 LOG &amp; ALARM</text>
        </svg>
      ),
      specs: [
        {
          featureVi: "Dải đo suất liều",
          featureEn: "Dose Rate Range",
          spec: "0.01 µSv/h – 10 Sv/h",
          benefitVi: "Bao phủ từ phông môi trường đến ngưỡng sự cố",
          benefitEn: "Covers ambient background up to incident levels",
        },
        {
          featureVi: "Dải năng lượng",
          featureEn: "Energy Response",
          spec: "20 keV – 3.0 MeV (X-Ray & Gamma)",
          benefitVi: "Phù hợp cả phòng X-quang y tế lẫn nguồn Gamma",
          benefitEn: "Suitable for medical X-ray and gamma sources",
        },
        {
          featureVi: "Truyền thông mạng",
          featureEn: "Connectivity",
          specVi: "LoRaWAN tầm xa / RS485 Modbus",
          specEn: "Long-range LoRaWAN / RS485 Modbus",
          benefitVi: "Triển khai linh hoạt không cần đi dây phức tạp",
          benefitEn: "Flexible deployment without heavy cabling",
        },
        {
          featureVi: "Cảnh báo & Lưu trữ",
          featureEn: "Alerts & Logging",
          specVi: "Còi đèn tại chỗ + Cảnh báo từ xa 24/7",
          specEn: "Local beacon + 24/7 remote alerting",
          benefitVi: "Phản ứng tức thời khi suất liều vượt ngưỡng",
          benefitEn: "Immediate response upon threshold breach",
        },
      ],
      applicationsVi: "Khoa Y học hạt nhân & Xạ trị bệnh viện, cơ sở chiếu xạ công nghiệp, trạm quan trắc môi trường.",
      applicationsEn: "Hospital radiotherapy & nuclear medicine suites, industrial irradiators, environmental stations.",
    },
  ];

  const current = products[activeTab];

  return (
    <section id="products" className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mb-12 space-y-2">
          <div className="font-mono text-xs font-semibold uppercase tracking-[1.2px] text-[#008DEB]">
            {lang === "vi" ? "Giải pháp & Thiết bị" : "Systems & Solutions"}
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight text-[#0A2540] font-[family-name:var(--font-space-grotesk)] leading-[1.2]">
            {lang === "vi"
              ? "4 Dòng Hệ thống Trọng tâm của BKCT"
              : "Four Core Technology Platforms"}
          </h2>
        </div>

        {/* 4 Flat Selector Cards (Bruker 0px-radius clean teaser rhythm) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-slate-200 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 mb-10">
          {products.map((p, idx) => {
            const isActive = activeTab === idx;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setActiveTab(idx)}
                className={`p-6 text-left transition-colors flex flex-col justify-between gap-4 border-t-2 ${isActive
                  ? "bg-[#F5F8FB] border-t-[#008DEB]"
                  : "bg-white border-t-transparent hover:bg-slate-50/70"
                  }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className={isActive ? "text-[#008DEB] font-bold" : "text-[#5A6A7E]"}>
                      {p.code}
                    </span>
                    <span className="text-[#5A6A7E]">
                      {lang === "vi" ? p.categoryVi : p.categoryEn}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#0A2540] leading-snug">
                    {lang === "vi" ? p.nameVi : p.nameEn}
                  </h3>
                  <p className="text-xs text-[#5A6A7E] leading-relaxed">
                    {lang === "vi" ? p.summaryVi : p.summaryEn}
                  </p>
                </div>

                <div className="font-mono text-[11px] font-bold uppercase tracking-[0.8px] text-[#008DEB]">
                  {isActive
                    ? lang === "vi"
                      ? "Đang xem chi tiết"
                      : "Selected"
                    : lang === "vi"
                      ? "Xem thông số →"
                      : "View specs →"}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Product Detail Panel (Schematic + 3-Column Spec Table) */}
        <div className="border border-slate-200 bg-white">
          <div className="px-6 py-4 border-b border-slate-200 bg-[#F5F8FB] flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-lg sm:text-xl font-bold text-[#0A2540] font-[family-name:var(--font-space-grotesk)]">
              {lang === "vi" ? current.nameVi : current.nameEn}
            </h3>
            <a
              href="#contact"
              className="btn-press px-5 py-2 rounded-full text-[10px] font-bold uppercase tracking-[1.2px] bg-[#008DEB] text-white hover:bg-[#0A2540]"
            >
              {lang === "vi" ? "Yêu cầu Tài liệu Kỹ thuật" : "Request Technical Sheet"}
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
            {/* Left: Schematic & Applications (5 cols) */}
            <div className="lg:col-span-5 p-6 space-y-5 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#5A6A7E]">
                  {lang === "vi" ? "Sơ đồ nguyên lý cấu trúc" : "System Architecture"}
                </div>
                <div className="p-4 border border-slate-200 bg-[#F5F8FB]/60">
                  {current.schematicSvg}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#0A2540] font-bold mb-1">
                  {lang === "vi" ? "Ứng dụng điển hình" : "Typical Applications"}
                </div>
                <p className="text-xs sm:text-sm text-[#333333] leading-relaxed">
                  {lang === "vi" ? current.applicationsVi : current.applicationsEn}
                </p>
              </div>
            </div>

            {/* Right: 3-Column Specification Table (7 cols) */}
            <div className="lg:col-span-7 p-6 overflow-x-auto">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[#5A6A7E] mb-3">
                {lang === "vi" ? "Bảng thông số đặc trưng" : "Key Specifications"}
              </div>
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-[#5A6A7E] font-mono text-[11px] uppercase">
                    <th className="py-3 pr-4 font-semibold">
                      {lang === "vi" ? "Thành phần" : "Feature"}
                    </th>
                    <th className="py-3 px-4 font-semibold">
                      {lang === "vi" ? "Thông số" : "Specification"}
                    </th>
                    <th className="py-3 pl-4 font-semibold">
                      {lang === "vi" ? "Giá trị ứng dụng" : "Benefit"}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-tabular">
                  {current.specs.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-[#F5F8FB]/60">
                      <td className="py-3.5 pr-4 font-semibold text-[#0A2540] whitespace-nowrap">
                        {lang === "vi" ? row.featureVi : row.featureEn}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-[#008DEB] font-medium">
                        {"specVi" in row ? (lang === "vi" ? row.specVi : row.specEn) : row.spec}
                      </td>
                      <td className="py-3.5 pl-4 text-[#333333]">
                        {lang === "vi" ? row.benefitVi : row.benefitEn}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
