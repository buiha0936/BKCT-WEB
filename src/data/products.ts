export interface ProductSpecRow {
  featureVi: string;
  featureEn: string;
  specVi: string;
  specEn: string;
  benefitVi: string;
  benefitEn: string;
}

export interface ProductLine {
  slug: string;
  contentKey: "ct" | "imaging" | "detector" | "industrial" | "training";
  nameVi: string;
  nameEn: string;
  image?: string;
  images?: string[];
  summaryVi: string;
  summaryEn: string;
  overviewVi: string;
  overviewEn: string;
  highlightsVi: string[];
  highlightsEn: string[];
  applicationsVi: string;
  applicationsEn: string;
  specs: ProductSpecRow[];
}

export const PRODUCT_LINES: ProductLine[] = [
  {
    slug: "thiet-bi-chup-hinh-cat-lop-ct",
    contentKey: "ct",
    nameVi: "Thiết bị chụp hình cắt lớp CT",
    nameEn: "CT Tomography Systems",
    summaryVi:
      "Hệ thống Micro-CT và Cone-Beam CT độ phân giải cao, tái tạo ảnh 3D liều thấp bằng Học sâu Vật lý.",
    summaryEn:
      "High-resolution Micro-CT and Cone-Beam CT systems with low-dose 3D reconstruction powered by Physics-Informed AI.",
    overviewVi:
      "Dòng thiết bị chụp cắt lớp điện toán chùm tia hình nón (CBCT) và Micro-CT do đội ngũ BKCT nghiên cứu, thiết kế và chế tạo hoàn toàn tại Việt Nam. Hệ thống kết hợp nguồn phát tia X vi tiêu điểm, bàn xoay chính xác đa trục và thuật toán tái tạo ảnh 3D kết hợp Học sâu Vật lý.",
    overviewEn:
      "Cone-Beam Computed Tomography (CBCT) and Micro-CT systems fully researched, designed, and manufactured by BKCT. Combining microfocus X-ray sources, precision multi-axis stages, and Physics-Informed Deep Learning 3D reconstruction.",
    highlightsVi: [
      "Tái tạo ảnh cắt lớp 3D độ phân giải dưới micromet không cần phá hủy mẫu.",
      "Thuật toán Học sâu Vật lý giảm số góc chiếu và giảm liều bức xạ.",
      "Xuất trực tiếp dữ liệu DICOM, STL và RAW phục vụ mô phỏng Digital Twin.",
    ],
    highlightsEn: [
      "Non-destructive sub-micron 3D tomographic reconstruction.",
      "Physics-Informed Deep Learning reduces projection count and dose.",
      "Direct DICOM, STL, and RAW export for Digital Twin simulation.",
    ],
    applicationsVi:
      "Kiểm tra mối hàn BGA bán dẫn, phân tích mẫu vật sinh học, lõi khoan địa chất và vật liệu pin.",
    applicationsEn:
      "Semiconductor BGA inspection, biological specimens, geological cores, and battery electrodes.",
    specs: [
      {
        featureVi: "Nguồn phát tia X",
        featureEn: "X-Ray Source",
        specVi: "20 – 160 kVp Microfocus (< 1.0 µm)",
        specEn: "20 – 160 kVp Microfocus (< 1.0 µm)",
        benefitVi: "Quan sát rõ chi tiết vi mô dưới 0.5 µm",
        benefitEn: "Resolves sub-0.5 µm internal features",
      },
      {
        featureVi: "Tái tạo thể tích 3D",
        featureEn: "3D Reconstruction",
        specVi: "Sparse-View AI và FDK",
        specEn: "Sparse-View AI and FDK",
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
        specVi: "DICOM, VGI, STL, Raw Voxel",
        specEn: "DICOM, VGI, STL, Raw Voxel",
        benefitVi: "Tương thích phần mềm mô phỏng CAD và CAE",
        benefitEn: "Direct CAD and CAE digital twin integration",
      },
    ],
  },
  {
    slug: "thiet-bi-chup-anh-buc-xa",
    contentKey: "imaging",
    nameVi: "Thiết bị chụp ảnh bức xạ",
    nameEn: "Radiation Imaging Systems",
    image: "/images/articles/xray-soi-chieu-main.png",
    images: [
      "/images/articles/xray-soi-chieu-main.png",
      "/images/articles/xray-soi-chieu-quy-trinh.png",
      "/images/articles/xray-soi-chieu-kich-thuoc.png",
    ],
    summaryVi:
      "Thiết bị soi chiếu tia X công nghiệp nội địa hóa tích hợp AI lần đầu tiên được sản xuất tại Việt Nam, kết cấu Inox SUS316 tốc độ tới 2 m/s.",
    summaryEn:
      "Vietnam's first locally engineered and manufactured AI-integrated industrial X-ray inspection system, SUS316 stainless steel at up to 2 m/s.",
    overviewVi:
      "Hệ thống soi chiếu tia X công nghiệp đa năng tích hợp trí tuệ nhân tạo (AI) là thiết bị nội địa hóa lần đầu tiên được nghiên cứu, thiết kế và sản xuất hoàn toàn tại Việt Nam. Sử dụng tia X năng lượng tối ưu kết hợp AI, máy nhìn xuyên thấu dị vật và khuyết tật bên trong sản phẩm mà không cần cắt mở bao bì.",
    overviewEn:
      "Our multi-purpose AI-integrated industrial X-ray system is the first locally researched, designed, and manufactured solution in Vietnam. Combining optimized X-ray energy with AI, it detects hidden contaminants and structural defects without opening packaging.",
    highlightsVi: [
      "Thiết bị nội địa hóa tích hợp AI lần đầu tiên được sản xuất tại Việt Nam bởi kỹ sư BKCT.",
      "Kết cấu Inox SUS316 chống ăn mòn ẩm mặn, dễ dàng tích hợp vào dây chuyền QC nhà máy.",
      "Buồng chiếu bọc chì T4 kèm rèm chì và khóa liên động tự ngắt nguồn phát khi mở nắp.",
      "Ứng dụng đa ngành: Giày da và may mặc, Nông sản và trái cây, Thủy hải sản, Thực phẩm đóng gói.",
    ],
    highlightsEn: [
      "Vietnam's first locally engineered and manufactured AI-integrated X-ray inspection system.",
      "Corrosion-resistant SUS316 stainless steel chassis built for harsh factory lines.",
      "T4 lead-shielded chamber with safety curtains and interlocked X-ray shutoff.",
      "Multi-industry versatility: Footwear, Agriculture, Seafood, and Packaged Foods.",
    ],
    applicationsVi:
      "Giày da và may mặc (kim gãy, đinh ghim), nông sản và trái cây (sỏi đá, sâu rỗng), thủy hải sản (xương cá, mảnh vỏ) và thực phẩm đóng gói qua màng nhôm.",
    applicationsEn:
      "Footwear and apparel (broken needles, nails), agriculture (stones, hollow cores), seafood (fish bones, shell fragments), and foil-packaged foods.",
    specs: [
      {
        featureVi: "Kích thước tổng thể",
        featureEn: "Overall Dimensions",
        specVi: "2.000 × 800 × 1.680 mm",
        specEn: "2,000 × 800 × 1,680 mm",
        benefitVi: "Diện tích đặt máy gọn khoảng 1,6 m², tiết kiệm mặt bằng xưởng",
        benefitEn: "Compact 1.6 m² footprint saves factory floor space",
      },
      {
        featureVi: "Vùng băng tải PU",
        featureEn: "Conveyor Belt Area",
        specVi: "Dài 2.000 × Rộng 650 mm (Cao 760 mm)",
        specEn: "2,000 × 650 mm (Height 760 mm)",
        benefitVi: "Khổ rộng đáp ứng từ hộp giày, túi lớn đến nguyên liệu rời",
        benefitEn: "Fits shoe boxes, large pouches, and bulk raw produce",
      },
      {
        featureVi: "Động cơ và Tốc độ",
        featureEn: "Drive and Speed",
        specVi: "Servo 750 W – Tối đa 2 m/s",
        specEn: "750 W Servo – Up to 2 m/s",
        benefitVi: "Chạy êm, kiểm tra 100 phần trăm sản phẩm trên chuyền liên tục",
        benefitEn: "Smooth operation for 100 percent continuous in-line QC",
      },
      {
        featureVi: "Vật liệu và An toàn",
        featureEn: "Chassis and Safety",
        specVi: "Inox SUS316, Bọc chì T4, Rèm chì",
        specEn: "SUS316 Steel, T4 Lead, Safety Curtains",
        benefitVi: "Chống ăn mòn ẩm mặn và tự ngắt nguồn phát khi mở nắp",
        benefitEn: "Corrosion-resistant with interlocked X-ray shutoff",
      },
      {
        featureVi: "Cơ cấu loại bỏ",
        featureEn: "Rejection System",
        specVi: "Tùy chọn tới 64 vòi khí nén",
        specEn: "Up to 64 pneumatic air-jet nozzles",
        benefitVi: "Loại bỏ chính xác hàng lỗi hoặc phân loại đa phẩm cấp",
        benefitEn: "Accurate defect rejection and multi-grade sorting",
      },
    ],
  },
  {
    slug: "dau-do-buc-xa",
    contentKey: "detector",
    nameVi: "Đầu dò bức xạ",
    nameEn: "Radiation Detectors",
    summaryVi:
      "Chế tạo đầu dò nhấp nháy NaI(Tl), CsI(Tl), SiPM, PMT và ống đếm GM kết hợp mạch xử lý xung FPGA đa kênh.",
    summaryEn:
      "Scintillation detectors NaI(Tl), CsI(Tl), SiPM, PMT arrays, and GM probes with fast FPGA pulse processing.",
    overviewVi:
      "BKCT tự chủ chế tạo và ghép nối quang học các loại đầu dò bức xạ nhấp nháy, đầu dò khí và mạch điện tử hạt nhân tốc độ cao, phục vụ đo phổ Gamma, X-Ray và đếm xung chính xác.",
    overviewEn:
      "BKCT manufactures and optically couples scintillation detectors, gas-filled probes, and high-speed nuclear electronics for gamma and X-ray spectroscopy.",
    highlightsVi: [
      "Chế tạo đầu dò nhấp nháy NaI(Tl), CsI(Tl) ghép nối SiPM, PMT và ống đếm GM.",
      "Tích hợp mạch xử lý xung số FPGA tốc độ cao và phân tích phổ 16,384 kênh.",
      "Bộ đo thời gian số hóa TDC độ phân giải picosecond phục vụ đo trùng phùng.",
    ],
    highlightsEn: [
      "NaI(Tl), CsI(Tl) scintillation detectors coupled with SiPM, PMT, and GM tubes.",
      "High-speed FPGA digital pulse processing and 16,384-channel MCA analyzer.",
      "Picosecond Time-to-Digital Converter (TDC) for coincidence measurements.",
    ],
    applicationsVi:
      "Đo phổ Gamma phòng thí nghiệm, định lượng đồng vị y học hạt nhân, trạm kiểm tra an ninh nguồn phóng xạ.",
    applicationsEn:
      "Gamma spectroscopy labs, nuclear medicine assay, and radiation portal monitoring.",
    specs: [
      {
        featureVi: "Tinh thể và Đầu dò",
        featureEn: "Detector Probes",
        specVi: "NaI(Tl), CsI(Tl), SiPM, PMT, GM",
        specEn: "NaI(Tl), CsI(Tl), SiPM, PMT, GM",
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
        specVi: "ADC 100 MSPS, Bộ lọc Trapezoidal",
        specEn: "100 MSPS ADC, Trapezoidal Filter",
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
  },
  {
    slug: "thiet-bi-do-luong-dieu-khien-buc-xa",
    contentKey: "industrial",
    nameVi: "Thiết bị đo lường điều khiển bức xạ trong công nghiệp",
    nameEn: "Industrial Radiation Measurement and Control",
    summaryVi:
      "Mạng cảm biến đo mức, đo mật độ, giám sát suất liều LoRaWAN hoặc RS485 và điều khiển tự động quy trình 24/7.",
    summaryEn:
      "Industrial radiometric gauging, LoRaWAN or RS485 dose monitoring, and automated process control 24/7.",
    overviewVi:
      "Hệ thống đo lường bức xạ công nghiệp tích hợp chuẩn truyền thông SCADA, PLC, RS485 và mạng không dây LoRaWAN tầm xa, giám sát liên tục 24/7 cho nhà máy, bệnh viện và cơ sở chiếu xạ.",
    overviewEn:
      "Industrial radiation gauging and safety monitoring integrated with SCADA, PLC, RS485, and long-range LoRaWAN wireless mesh for continuous 24/7 operation.",
    highlightsVi: [
      "Giám sát suất liều bức xạ liên tục 24/7 trong dải 0.01 µSv/h đến 10 Sv/h.",
      "Kết nối không dây LoRaWAN tầm xa hoặc RS485 Modbus vào hệ thống SCADA và PLC.",
      "Cảnh báo âm thanh, ánh sáng tại chỗ và thông báo từ xa tức thời khi vượt ngưỡng.",
    ],
    highlightsEn: [
      "Continuous 24/7 dose rate monitoring from 0.01 µSv/h to 10 Sv/h.",
      "Long-range LoRaWAN wireless or RS485 Modbus integration with SCADA and PLC.",
      "Immediate local audio-visual beacon and remote threshold alerting.",
    ],
    applicationsVi:
      "Khoa Y học hạt nhân và Xạ trị bệnh viện, nhà máy công nghiệp nặng, cơ sở chiếu xạ và quan trắc môi trường.",
    applicationsEn:
      "Hospital radiotherapy suites, heavy industrial plants, irradiators, and environmental stations.",
    specs: [
      {
        featureVi: "Dải đo suất liều",
        featureEn: "Dose Rate Range",
        specVi: "0.01 µSv/h – 10 Sv/h",
        specEn: "0.01 µSv/h – 10 Sv/h",
        benefitVi: "Bao phủ từ phông môi trường đến ngưỡng sự cố",
        benefitEn: "Covers ambient background up to incident levels",
      },
      {
        featureVi: "Dải năng lượng",
        featureEn: "Energy Response",
        specVi: "20 keV – 3.0 MeV (X-Ray và Gamma)",
        specEn: "20 keV – 3.0 MeV (X-Ray and Gamma)",
        benefitVi: "Phù hợp cả phòng X-quang y tế lẫn nguồn Gamma",
        benefitEn: "Suitable for medical X-ray and gamma sources",
      },
      {
        featureVi: "Truyền thông mạng",
        featureEn: "Connectivity",
        specVi: "LoRaWAN tầm xa, RS485 Modbus, PLC",
        specEn: "Long-range LoRaWAN, RS485, PLC",
        benefitVi: "Kết nối trực tiếp vào hệ thống điều khiển nhà máy",
        benefitEn: "Integrates directly into factory SCADA and PLC",
      },
      {
        featureVi: "Cảnh báo và Lưu trữ",
        featureEn: "Alerts and Logging",
        specVi: "Còi đèn tại chỗ và Cảnh báo từ xa 24/7",
        specEn: "Local beacon and 24/7 remote alerting",
        benefitVi: "Phản ứng tức thời khi suất liều vượt ngưỡng",
        benefitEn: "Immediate response upon threshold breach",
      },
    ],
  },
  {
    slug: "thiet-bi-dao-tao-va-nghien-cuu",
    contentKey: "training",
    nameVi: "Thiết bị đào tạo và nghiên cứu",
    nameEn: "Training and Research Equipment",
    summaryVi:
      "Bộ thí nghiệm vật lý hạt nhân, thực hành đo phổ Gamma, suy giảm bức xạ và chụp cắt lớp mô hình cho trường đại học và viện nghiên cứu.",
    summaryEn:
      "Nuclear physics lab kits, gamma spectroscopy benches, and educational CT systems for universities and research institutes.",
    overviewVi:
      "Hệ thống thiết bị thực hành và nghiên cứu chuyên sâu được thiết kế mô-đun hóa, giúp sinh viên, học viên cao học và nghiên cứu viên trực tiếp thao tác với nguồn phát tia X an toàn, đầu dò nhấp nháy, bộ phân tích phổ đa kênh MCA và thuật toán tái tạo ảnh CT.",
    overviewEn:
      "Modular laboratory benches engineered for universities and research institutes, enabling hands-on experiments with shielded X-ray optics, scintillation detectors, 16K MCA spectroscopy, and CT reconstruction algorithms.",
    highlightsVi: [
      "Thiết kế mô-đun mở giúp sinh viên và giảng viên lắp ghép đa dạng bài thực hành.",
      "Buồng chì liên động khóa an toàn tuyệt đối cho môi trường đào tạo đại học.",
      "Xuất dữ liệu thô CSV và RAW phục vụ nghiên cứu thuật toán AI và xử lý tín hiệu.",
    ],
    highlightsEn: [
      "Modular architecture supporting diverse university physics and engineering labs.",
      "Interlocked lead-shielded chamber ensuring safe classroom operation.",
      "Open CSV and RAW data export for AI reconstruction and DSP research.",
    ],
    applicationsVi:
      "Phòng thí nghiệm Vật lý hạt nhân, Kỹ thuật Y sinh, Khoa học Vật liệu tại các trường đại học và viện nghiên cứu.",
    applicationsEn:
      "University nuclear physics, biomedical engineering, and materials science teaching and R&D laboratories.",
    specs: [
      {
        featureVi: "Cấu trúc mô-đun",
        featureEn: "Modular Design",
        specVi: "Khối nguồn, Đầu dò, FPGA MCA tách rời",
        specEn: "Modular Source, Detector, FPGA MCA",
        benefitVi: "Dễ dàng lắp ghép nhiều bài thí nghiệm khác nhau",
        benefitEn: "Supports diverse laboratory experiment setups",
      },
      {
        featureVi: "An toàn thực hành",
        featureEn: "Lab Safety",
        specVi: "Buồng chì liên động khóa an toàn",
        specEn: "Interlocked lead-shielded chamber",
        benefitVi: "Đảm bảo an toàn tuyệt đối cho sinh viên và giảng viên",
        benefitEn: "Ensures safe classroom and lab operation",
      },
      {
        featureVi: "Dữ liệu mở",
        featureEn: "Open Data Access",
        specVi: "Xuất xung thô, phổ MCA và ảnh chiếu CSV/RAW",
        specEn: "Raw pulse, MCA spectrum, projection export",
        benefitVi: "Phục vụ nghiên cứu thuật toán AI và xử lý tín hiệu",
        benefitEn: "Ideal for AI reconstruction and DSP research",
      },
      {
        featureVi: "Tài liệu hướng dẫn",
        featureEn: "Lab Manuals",
        specVi: "Giáo trình thực hành song ngữ Việt và Anh",
        specEn: "Bilingual Vietnamese and English guides",
        benefitVi: "Triển khai giảng dạy ngay theo chuẩn học phần",
        benefitEn: "Ready for immediate university coursework",
      },
    ],
  },
];

export function getProductBySlug(slug: string): ProductLine | undefined {
  return PRODUCT_LINES.find((p) => p.slug === slug);
}
