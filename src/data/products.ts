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
    image: "/images/articles/bkct-cbct-desk-front.png",
    images: [
      "/images/articles/bkct-cbct-desk-front.png",
      "/images/articles/bkct-cbct-desk-left.png",
      "/images/articles/bkct-cbct-desk-right.png",
    ],
    summaryVi:
      "Hệ thống chụp cắt lớp CT hình nón để bàn BKCT-CT70D (70 kV, tiêu điểm 50 µm, FPD 100 µm) phục vụ đào tạo, nghiên cứu vật liệu và kiểm tra không phá hủy.",
    summaryEn:
      "BKCT-CT70D desktop cone-beam CT and X-ray system (70 kV, 50 µm focal spot, 100 µm FPD) for training, materials research, and NDT.",
    overviewVi:
      "Model BKCT-CT70D là hệ thống chụp cắt lớp điện toán chùm tia hình nón (CBCT) và X-quang để bàn khép kín do BKCT phát triển. Kết hợp nguồn phát tia X 70 kV tiêu điểm 50 µm, tấm cảm biến phẳng kỹ thuật số 100 µm và cửa sổ kính chì quan sát trực quan, thiết bị đáp ứng đồng thời nhu cầu đào tạo thực hành đại học, nghiên cứu vật liệu 3D và kiểm tra không phá hủy (NDT).",
    overviewEn:
      "Model BKCT-CT70D is a compact, self-shielded desktop Cone-Beam Computed Tomography (CBCT) and X-ray system developed by BKCT. Combining a 70 kV (50 µm) X-ray source, a 100 µm flat-panel detector, and a transparent leaded-glass observation window, it serves university training, 3D materials research, and non-destructive testing.",
    highlightsVi: [
      "Model BKCT-CT70D thiết kế để bàn nhỏ gọn (683 × 450 × 580 mm), không cần phòng chì riêng.",
      "Cửa sổ kính chì trong suốt có đèn khoang mẫu giúp quan sát trực tiếp mẫu song song với ảnh X-quang.",
      "Bàn xoay trên ray trượt tuyến tính thay đổi độ phóng đại hình học linh hoạt.",
      "Tích hợp cụm 8 cổng giao tiếp mở rộng bên hông phục vụ đo lường ngoại vi và thí nghiệm hạt nhân.",
    ],
    highlightsEn: [
      "Compact desktop BKCT-CT70D chamber (683 × 450 × 580 mm) requiring no dedicated lead room.",
      "Transparent leaded-glass window with chamber lighting for parallel optical and X-ray observation.",
      "Linear-rail rotary stage for flexible geometric magnification adjustment.",
      "Built-in 8-port side expansion interface for peripheral nuclear and dosimetry experiments.",
    ],
    applicationsVi:
      "Đào tạo kỹ thuật X-quang và CT tại trường đại học, phân tích cấu trúc 3D vật liệu xốp và composite, soi chiếu bo mạch PCB/BGA, mẫu lõi đá địa chất, sinh học nông lâm và bảo tồn cổ vật.",
    applicationsEn:
      "University X-ray and CT training, 3D porous and composite materials analysis, PCB and BGA inspection, geological cores, biology and agriculture, and artifact preservation.",
    specs: [
      {
        featureVi: "Tên model",
        featureEn: "Model",
        specVi: "BKCT-CT70D (CT chùm tia hình nón để bàn)",
        specEn: "BKCT-CT70D (Desktop Cone-Beam CT)",
        benefitVi: "Thiết kế khép kín nhỏ gọn ngay trên bàn thí nghiệm tiêu chuẩn",
        benefitEn: "Compact self-shielded design for standard lab benches",
      },
      {
        featureVi: "Nguồn phát và Tiêu điểm",
        featureEn: "X-Ray Source and Spot",
        specVi: "70 kV, Tiêu điểm 50 µm",
        specEn: "70 kV, 50 µm Focal Spot",
        benefitVi: "Ảnh sắc nét cho polymer, composite, PCB, mẫu địa chất và sinh học",
        benefitEn: "Sharp edges for polymers, composites, PCBs, geo and bio samples",
      },
      {
        featureVi: "Tấm thu nhận ảnh (FPD)",
        featureEn: "Flat Panel Detector",
        specVi: "Điểm ảnh 100 µm, Quét CT 360°",
        specEn: "100 µm Pixel Pitch, 360° CT Scan",
        benefitVi: "Hỗ trợ cả soi chiếu 2D thời gian thực và tái tạo thể tích 3D",
        benefitEn: "Supports real-time 2D radiography and 3D volumetric CT",
      },
      {
        featureVi: "Kích thước buồng và Bàn trạm",
        featureEn: "Chamber and Bench Size",
        specVi: "Máy 683 × 450 × 580 mm · Bàn 1.500 × 700 × 900 mm",
        specEn: "Unit 683 × 450 × 580 mm · Bench 1,500 × 700 × 900 mm",
        benefitVi: "Có 2 quai nắm công thái học, dễ di chuyển qua cửa phòng thí nghiệm",
        benefitEn: "Ergonomic handles for easy transport through standard lab doors",
      },
      {
        featureVi: "An toàn và Kết nối mở rộng",
        featureEn: "Safety and I/O Ports",
        specVi: "Kính chì, Khóa an toàn và 8 cổng I/O bên hông",
        specEn: "Leaded glass, Safety interlock, 8 side I/O ports",
        benefitVi: "An toàn cho giảng viên, sinh viên và dễ gắn thêm cảm biến thí nghiệm",
        benefitEn: "Safe for classroom use and expandable with external lab sensors",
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
    image: "/images/articles/radguard-p45-000.png",
    images: ["/images/articles/radguard-p45-000.png"],
    summaryVi:
      "Thiết bị giám sát bức xạ P45 (Alpha, Beta, Gamma, Tia X) đầu dò Pancake Ø45 mm, lọc tia 3 vị trí tự động Hall và cổng mở rộng Smart Probe IP68.",
    summaryEn:
      "P45 Radiation Monitoring Device (Alpha, Beta, Gamma, X-Ray) with Ø45 mm Pancake GM detector, Auto-Filter Hall recognition, and IP68 Smart Probe port.",
    overviewVi:
      "Thiết bị giám sát bức xạ P45 là thiết bị đo lường, khảo sát nhiễm bẩn bề mặt và cảnh báo bức xạ thế hệ mới, tích hợp đồng thời khả năng cơ động của máy khảo sát hiện trường với sự bền bỉ của trạm giám sát bức xạ cố định 24/7. Thiết bị sử dụng đầu dò ống đếm Geiger-Müller dạng Pancake cửa sổ mica mỏng Ø45 mm độ nhạy cao, kết hợp cổng giao tiếp số RS-485 mở rộng đầu dò phổ Gamma NaI(Tl)/CsI(Tl) và đầu dò Neutron.",
    overviewEn:
      "The P45 Radiation Monitoring Device is a next-generation radiation survey, surface contamination, and warning instrument combining handheld mobility with 24/7 fixed-station durability. It features a high-sensitivity Ø45 mm thin-mica-window Pancake GM detector, Auto-Filter Hall recognition, and a 5-pin RS-485 Smart Probe port for external NaI(Tl)/CsI(Tl) gamma or neutron probes.",
    highlightsVi: [
      "Đầu dò Pancake GM cửa sổ mica mỏng Ø45 mm đo đa tia Alpha, Beta, Gamma và Tia X độ nhạy cao.",
      "Cơ cấu thanh trượt lọc tia 3 vị trí tích hợp cảm biến từ Hall tự động chuyển đổi hệ số hiệu chuẩn.",
      "Mạch chống bão hòa Anti-Saturation giữ cảnh báo kịch thang an toàn ngay cả trong trường bức xạ vượt 1 Sv/h.",
      "Cổng Smart Probe 5 chân chuẩn IP68 (RS-485) cắm nóng đầu dò NaI(Tl)/CsI(Tl) hoặc Neutron; kết hợp đế sạc Pogo-pin vận hành 24/7.",
    ],
    highlightsEn: [
      "Ø45 mm thin-mica-window Pancake GM detector for high-sensitivity Alpha, Beta, Gamma, and X-Ray measurement.",
      "3-position sliding filter shutter with Auto-Filter Hall recognition for automatic calibration switching.",
      "Anti-Saturation circuitry maintains safe full-scale alarm lock even in radiation fields exceeding 1 Sv/h.",
      "IP68 5-pin Smart Probe RS-485 port for hot-plugging NaI(Tl)/CsI(Tl) or Neutron probes, plus Pogo-pin dock for 24/7 monitoring.",
    ],
    applicationsVi:
      "Khảo sát nhiễm bẩn bề mặt và an toàn bức xạ tại phòng thí nghiệm, khoa Y học hạt nhân và Xạ trị bệnh viện; giám sát bức xạ khu vực cố định 24/7 với đế trạm Pogo-pin; tìm kiếm nguồn phóng xạ thất lạc, kiểm tra rò rỉ tia X công nghiệp và ứng phó sự cố an ninh hạt nhân.",
    applicationsEn:
      "Surface contamination survey and radiation safety in laboratories, nuclear medicine and radiotherapy suites; 24/7 fixed area monitoring via Pogo-pin dock; orphan source search, industrial X-ray leakage testing, and nuclear security response.",
    specs: [
      {
        featureVi: "Model và Đầu dò nội tại",
        featureEn: "Model and Internal Detector",
        specVi: "Thiết bị giám sát bức xạ P45 — Pancake GM Ø45 mm (mica 1.5–2.0 mg/cm²)",
        specEn: "P45 Radiation Monitoring Device — Ø45 mm Pancake GM (1.5–2.0 mg/cm² mica)",
        benefitVi: "Độ nhạy cao với đồng thời tia Alpha, Beta, Gamma và Tia X",
        benefitEn: "High sensitivity across Alpha, Beta, Gamma, and X-Ray",
      },
      {
        featureVi: "Dải đo suất liều Gamma",
        featureEn: "Gamma Dose Rate Range",
        specVi: "0.01 µSv/h đến 10 mSv/h (0.001 – 1,000 mR/h)",
        specEn: "0.01 µSv/h to 10 mSv/h (0.001 – 1,000 mR/h)",
        benefitVi: "Tự động chuyển thang đo, chống bão hòa vượt 1 Sv/h",
        benefitEn: "Auto-ranging with anti-saturation lock above 1 Sv/h",
      },
      {
        featureVi: "Tốc độ đếm và Tổng xung",
        featureEn: "Count Rate and Totalizer",
        specVi: "0 – 50,000 CPS (3,000,000 CPM); tích lũy tới 9.99 × 10⁷ xung",
        specEn: "0 – 50,000 CPS (3,000,000 CPM); up to 9.99 × 10⁷ counts",
        benefitVi: "Hiệu chỉnh thời gian chết tự động, độ chính xác ±10% (¹³⁷Cs)",
        benefitEn: "Automatic dead-time correction, ±10% accuracy (¹³⁷Cs)",
      },
      {
        featureVi: "Cơ cấu lọc tia cơ học",
        featureEn: "Mechanical Filter Shutter",
        specVi: "Thanh trượt 3 nấc Hall tự động (Mở / ABS 1.5 mm / Sn+Cu)",
        specEn: "3-position Auto-Filter Hall slide (Open / 1.5 mm ABS / Sn+Cu)",
        benefitVi: "Phân tách nhanh α, β và bù năng lượng γ, triệt tiêu sai số",
        benefitEn: "Fast α/β separation and γ energy compensation without manual mode errors",
      },
      {
        featureVi: "Hiển thị và Cảnh báo 4 kênh",
        featureEn: "Display and 4-Channel Alarm",
        specVi: "IPS TFT 2.4 inch (500 cd/m²), LED 360°, còi > 88 dBA, rung",
        specEn: "2.4\" IPS TFT (500 cd/m²), 360° LED bar, > 88 dBA buzzer, vibration",
        benefitVi: "Quan sát rõ từ mọi góc, thao tác dễ dàng khi đeo găng tay bảo hộ",
        benefitEn: "Clear all-angle visibility and glove-friendly 5-button keypad",
      },
      {
        featureVi: "Mở rộng và Kết nối dữ liệu",
        featureEn: "Expansion and Connectivity",
        specVi: "Cổng Smart Probe IP68 (RS-485), 100,000 bản ghi, USB-C, BLE 5.3",
        specEn: "IP68 Smart Probe (RS-485), 100,000 logs, USB-C, BLE 5.3",
        benefitVi: "Cắm nóng đầu dò phổ CsI(Tl)/NaI(Tl) hoặc Neutron (³He/⁶Li)",
        benefitEn: "Hot-plug support for CsI(Tl)/NaI(Tl) gamma or Neutron (³He/⁶Li) probes",
      },
      {
        featureVi: "Nguồn nuôi, Vỏ và Kích thước",
        featureEn: "Power, Enclosure and Size",
        specVi: "Pin 5,000 mAh (> 180 giờ), IP65, 155 × 80/70 × 36 mm",
        specEn: "5,000 mAh battery (> 180 h), IP65, 155 × 80/70 × 36 mm",
        benefitVi: "Vỏ gia cường sợi carbon, giáp TPU chịu rơi 1.5 m, đế sạc Pogo-pin 24/7",
        benefitEn: "Carbon-reinforced shell, 1.5 m drop TPU bumper, 24/7 Pogo-pin dock",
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
