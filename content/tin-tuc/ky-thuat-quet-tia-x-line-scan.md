---
title: "Kỹ thuật Quét Tia X (X-Ray Line Scan): Nguyên lý và Ứng dụng Thực tiễn"
titleEn: "X-Ray Line Scan Technology: Operating Principles and Applications"
tag: "Kiến thức Khoa học"
tagEn: "Technical Brief"
author: "BKCT Co"
date: "2026-12-01"
image: "/images/news/xray-linescan-baggage.jpg"
summary: "Tìm hiểu nguyên lý định luật suy giảm bức xạ qua chùm tia hình quạt và mảng đầu dò tuyến tính 1D, tách vật liệu hai mức năng lượng và các ứng dụng trong NDT, an toàn thực phẩm và an ninh."
summaryEn: "An overview of X-ray line-scan radiography using collimated fan beams, 1D linear detector arrays, dual-energy material discrimination, and applications in NDT, food safety, and security screening."
---

Kỹ thuật quét tia X tuyến tính (X-Ray Line Scan) là phương pháp chụp ảnh bức xạ liên tục sử dụng đầu dò mảng tuyến tính (Linear Array Detector), đóng vai trò nền tảng trong kiểm tra không phá hủy (NDT), kiểm soát chất lượng thực phẩm và soi chiếu an ninh tốc độ cao. Khác với kỹ thuật chụp từng khung hình tĩnh bằng tấm cảm biến phẳng 2D, hệ thống X-Ray Line Scan được tối ưu hóa cho các dây chuyền băng tải chuyển động liên tục.

## 1. Nguyên lý hoạt động

Quá trình tạo ảnh của hệ thống X-Ray Line Scan dựa trên định luật suy giảm bức xạ (định luật Beer-Lambert) khi vật thể đi qua một chùm tia X hình quạt hẹp:

- Phát chùm tia X hình quạt (Fan-Beam): Nguồn phát tia X phát ra bức xạ đi qua bộ chuẩn trực để tạo thành một lát cắt Fan-Beam mỏng, vuông góc với hướng chuyển động của băng tải. Việc chuẩn trực hẹp giúp giảm mạnh tán xạ Compton và nâng cao độ tương phản biên ảnh.
- Thu nhận bằng Linear Array Detector: Thay vì dùng ma trận cảm biến 2D lớn, hệ thống sử dụng một hàng đơn các phần tử cảm biến (thường kết hợp tinh thể nhấp nháy CsI hoặc CdWO₄ với điốt quang) để ghi nhận từng dòng cường độ tia X truyền qua tại một thời điểm.
- Ghép ảnh liên tục theo chuyển động: Khi mẫu vật di chuyển đều qua khe tia X với tốc độ đồng bộ, Linear Array Detector ghi nhận liên tiếp hàng nghìn dòng tín hiệu mỗi giây. Phần mềm thu nhận ghép các dòng này theo thời gian thực để dựng thành bức ảnh X-quang 2D hoàn chỉnh, không bị méo hình học góc rộng.
- Phân biệt vật liệu hai mức năng lượng (Dual-Energy): Nhiều hệ thống X-Ray Line Scan hiện đại sử dụng hai lớp Linear Array Detector xếp chồng (tầng thu năng lượng thấp ở trên và tầng thu năng lượng cao ở dưới). Dựa vào tỷ lệ suy giảm ở hai dải năng lượng khác nhau, thuật toán ước lượng số hiệu nguyên tử hiệu dụng (Z_eff), từ đó phân biệt rõ vật liệu hữu cơ (thực phẩm, nhựa, chất nổ), vật liệu hỗn hợp và kim loại hoặc vô cơ (sắt, thủy tinh, đá).

![Hệ thống quét tia X tuyến tính soi chiếu hành lý tại khu vực kiểm tra an ninh](/images/news/xray-linescan-baggage.jpg)

## 2. Ưu điểm kỹ thuật của X-Ray Line Scan

- Tốc độ xử lý in-line cao: Phù hợp trực tiếp với các dây chuyền băng tải công nghiệp hoạt động liên tục mà không cần dừng sản phẩm để chụp.
- Giảm nhiễu tán xạ và loại bỏ biến dạng hình học: Do chỉ thu nhận qua khe Fan-Beam hẹp, tỷ lệ tín hiệu trên nhiễu (SNR) cao và kích thước hình học theo phương băng tải luôn đồng nhất.
- Khả năng mở rộng linh hoạt: Dễ dàng kiểm tra các vật thể có chiều dài lớn hoặc liên tục (như đường ống, mối hàn dài, kiện hàng lớn) mà tấm cảm biến 2D truyền thống khó bao phủ hoặc chi phí quá cao.

![Ảnh chụp X-quang công nghiệp kiểm tra cấu trúc bên trong linh kiện vi mạch](/images/news/xray-ic-inspection.png)

## 3. Các lĩnh vực ứng dụng tiêu biểu

- An toàn thực phẩm và nông sản: Tự động phát hiện dị vật có mật độ cao nằm bên trong bao bì kín (mảnh kim loại, thủy tinh, sỏi đá, mảnh xương vôi hóa trong thịt và thủy hải sản); đồng thời kiểm tra mức độ điền đầy, thiếu hụt sản phẩm hoặc lỗi kẹt dị vật tại mép hàn bao bì.
- NDT công nghiệp: Soi chiếu mối hàn đường ống, bình áp lực để phát hiện rỗ khí, nứt vi mô hoặc không ngấu; kiểm tra cấu trúc bên trong cell pin lithium-ion, bo mạch điện tử nhiều lớp (PCB) và vật liệu composite hàng không.
- An ninh hàng không và soi chiếu hàng hóa: Các máy soi hành lý tại sân bay, cửa khẩu sử dụng công nghệ X-Ray Line Scan với chế độ Dual-Energy để mã hóa màu sắc theo nhóm vật liệu (hữu cơ, vô cơ, kim loại), hỗ trợ phát hiện vũ khí, linh kiện điện tử và vật liệu cấm trong kiện hàng và xe tải container.

<!-- en -->

X-Ray Line Scan radiography is a continuous imaging technique built around a 1D Linear Array Detector, serving as a foundational method for Non-Destructive Testing (NDT), food safety inspection, and high-speed security screening. Unlike static frame capture with 2D flat-panel detectors, X-Ray Line Scan systems are engineered specifically for continuously moving conveyor lines.

## 1. Operating Principles

Image formation in an X-Ray Line Scan system is governed by the radiation attenuation law (Beer-Lambert law) as an object travels through a narrow fan-shaped X-ray beam:

- Fan-Beam Collimation: An X-ray source emits radiation through a precision collimator to form a thin Fan-Beam slice perpendicular to the conveyor travel direction. Tight collimation substantially suppresses Compton scatter and sharpens edge contrast.
- 1D Linear Array Detection: Rather than a large 2D sensor matrix, a single row of detector elements (typically CsI or CdWO₄ scintillators coupled to photodiodes) captures one transmission line at a time.
- Continuous Line-by-Line Image Stitching: As the object moves across the beam at a synchronized speed, the Linear Array Detector acquires thousands of lines per second. Acquisition software stitches these consecutive lines in real time into a complete 2D radiograph free of wide-angle cone-beam distortion.
- Dual-Energy Material Discrimination: Many modern X-Ray Line Scan systems stack two Linear Array Detector layers (low-energy layer above, high-energy layer below). From the attenuation ratio between the two energy bands, algorithms estimate effective atomic number (Z_eff) to distinguish organic matter (food, plastics, explosives), mixed materials, and metals or inorganic solids (steel, glass, stone).

![X-Ray Line Scan baggage screening system in a security checkpoint](/images/news/xray-linescan-baggage.jpg)

## 2. Technical Advantages of X-Ray Line Scan

- High-speed in-line throughput: Matches continuous industrial conveyor speeds without stopping production.
- Superior scatter rejection and zero geometric distortion: Imaging through a narrow Fan-Beam slit delivers a high Signal-to-Noise Ratio (SNR) and uniform spatial scale along the conveyor axis.
- Flexible scaling for long objects: Easily inspects continuous or oversized items such as pipelines, long welds, and cargo containers where 2D area panels are physically constrained or cost-prohibitive.

![Industrial X-ray inspection revealing internal structure of an integrated circuit package](/images/news/xray-ic-inspection.png)

## 3. Key Application Domains

- Food safety and agricultural quality control: Automatically detects high-density foreign bodies inside sealed packaging (metal fragments, glass shards, stones, and calcified bone in meat and seafood), while checking fill levels, missing items, and seal contamination.
- Industrial NDT: Inspects pipeline and pressure-vessel welds for porosity, micro-cracks, and lack of fusion, as well as internal structures in lithium-ion battery cells, multilayer Printed Circuit Boards (PCBs), and aerospace composites.
- Aviation security and cargo screening: Airport baggage and border cargo scanners use X-Ray Line Scan with Dual-Energy color coding (organic, inorganic, metal) to flag weapons, concealed electronics, and contraband in parcels and freight containers.
