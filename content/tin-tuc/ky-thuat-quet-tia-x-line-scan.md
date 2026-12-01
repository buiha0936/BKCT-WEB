---
title: "Kỹ thuật Quét Tia X (X-Ray Line Scan): Nguyên lý và Ứng dụng Thực tiễn"
titleEn: "X-Ray Line Scan Technology: Operating Principles and Applications"
tag: "Kiến thức Khoa học"
tagEn: "Technical Brief"
date: "2026-12-01"
image: "/images/news/xray-linescan-baggage.jpg"
summary: "Tìm hiểu nguyên lý suy giảm tia X qua chùm tia hình quạt và mảng đầu dò tuyến tính 1D (Linear Array Detector), tách vật liệu hai mức năng lượng và các ứng dụng trong kiểm tra công nghiệp, an toàn thực phẩm và an ninh."
summaryEn: "An overview of X-ray line-scan radiography using collimated fan beams, 1D linear detector arrays, dual-energy material discrimination, and applications in NDT, food safety, and security screening."
---

**Kỹ thuật quét tia X tuyến tính (X-Ray Line Scan)** là phương pháp chụp ảnh bức xạ liên tục sử dụng đầu dò mảng tuyến tính (Linear Array Detector), đóng vai trò nền tảng trong kiểm tra không phá hủy (NDT), kiểm soát chất lượng thực phẩm và soi chiếu an ninh tốc độ cao. Khác với kỹ thuật chụp từng khung hình tĩnh bằng tấm cảm biến phẳng 2D, hệ thống line scan được tối ưu hóa cho các dây chuyền băng tải chuyển động liên tục.

## 1. Nguyên lý hoạt động

Quá trình tạo ảnh của hệ thống quét tia X tuyến tính dựa trên sự **suy giảm bức xạ khác biệt** (định luật Beer-Lambert) khi vật thể đi qua một chùm tia X hình quạt hẹp:

- **Phát chùm tia X hình quạt (Fan-Beam Collimation):** Nguồn phát tia X phát ra bức xạ đi qua bộ chuẩn trực (Collimator) để tạo thành một lát cắt chùm tia hình quạt mỏng, vuông góc với hướng chuyển động của băng tải. Việc chuẩn trực hẹp giúp giảm mạnh tán xạ Compton và nâng cao độ tương phản biên ảnh.
- **Thu nhận bằng mảng đầu dò tuyến tính (1D Linear Array):** Thay vì dùng ma trận cảm biến 2D lớn, hệ thống sử dụng một hàng đơn các phần tử cảm biến (thường kết hợp tinh thể nhấp nháy như CsI hoặc CdWO₄ với điốt quang) để ghi nhận từng "dòng" (line) cường độ tia X truyền qua tại một thời điểm.
- **Ghép ảnh liên tục theo chuyển động (Line-by-Line Stitching / TDI):** Khi mẫu vật di chuyển đều qua khe tia X với tốc độ đồng bộ, đầu dò tuyến tính ghi nhận liên tiếp hàng nghìn dòng tín hiệu mỗi giây. Phần mềm thu nhận ghép các dòng này theo thời gian thực để dựng thành bức ảnh X-quang 2D hoàn chỉnh, không bị méo hình học góc rộng như chùm tia hình nón.
- **Phân biệt vật liệu hai mức năng lượng (Dual-Energy):** Nhiều hệ thống line scan hiện đại sử dụng hai lớp đầu dò tuyến tính xếp chồng (tầng thu năng lượng thấp ở trên và tầng thu năng lượng cao ở dưới). Dựa vào tỷ lệ suy giảm ở hai dải năng lượng khác nhau, thuật toán ước lượng số hiệu nguyên tử hiệu dụng (Z_eff), từ đó phân biệt rõ vật liệu hữu cơ (thực phẩm, nhựa, chất nổ), vật liệu hỗn hợp và kim loại/vô cơ (sắt, thủy tinh, đá).

![Hệ thống quét tia X tuyến tính soi chiếu hành lý tại khu vực kiểm tra an ninh](/images/news/xray-linescan-baggage.jpg)

## 2. Ưu điểm kỹ thuật của quét tia X tuyến tính

- **Tốc độ xử lý in-line cao:** Phù hợp trực tiếp với các dây chuyền băng tải công nghiệp hoạt động liên tục mà không cần dừng sản phẩm để chụp.
- **Giảm nhiễu tán xạ và loại bỏ biến dạng hình học:** Do chỉ thu nhận qua khe chùm tia hẹp, tỷ lệ tín hiệu trên nhiễu (SNR) cao và kích thước hình học theo phương băng tải luôn đồng nhất.
- **Khả năng mở rộng linh hoạt:** Dễ dàng kiểm tra các vật thể có chiều dài lớn hoặc liên tục (như đường ống, mối hàn dài, kiện hàng lớn) mà tấm cảm biến 2D truyền thống khó bao phủ hoặc chi phí quá cao.

![Ảnh chụp X-quang công nghiệp kiểm tra cấu trúc bên trong linh kiện vi mạch](/images/news/xray-ic-inspection.png)

## 3. Các lĩnh vực ứng dụng tiêu biểu

- **An toàn thực phẩm và nông sản:** Tự động phát hiện dị vật có mật độ cao nằm bên trong bao bì kín (mảnh kim loại, thủy tinh, sỏi đá, mảnh xương vôi hóa trong thịt và thủy hải sản); đồng thời kiểm tra mức độ điền đầy, thiếu hụt sản phẩm hoặc lỗi kẹt dị vật tại mép hàn bao bì.
- **Kiểm tra không phá hủy (NDT) công nghiệp:** Soi chiếu mối hàn đường ống, bình áp lực để phát hiện rỗ khí, nứt vi mô hoặc không ngấu; kiểm tra cấu trúc bên trong cell pin lithium-ion, bo mạch điện tử nhiều lớp (PCB) và vật liệu composite hàng không.
- **An ninh hàng không và soi chiếu hàng hóa:** Các máy soi hành lý tại sân bay, cửa khẩu sử dụng công nghệ quét tuyến tính hai mức năng lượng để mã hóa màu sắc theo nhóm vật liệu (hữu cơ, vô cơ, kim loại), hỗ trợ phát hiện vũ khí, linh kiện điện tử và vật liệu cấm trong kiện hàng và xe tải container.
