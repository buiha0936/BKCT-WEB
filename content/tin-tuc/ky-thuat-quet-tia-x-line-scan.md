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

Trên dây chuyền sản xuất chạy liên tục, doanh nghiệp không thể dừng băng tải lại sau mỗi vài giây để chụp từng khung ảnh bằng tấm cảm biến phẳng 2D. Kỹ thuật quét tia X tuyến tính (X-Ray Line Scan) được thiết kế riêng cho bài toán đó. Thay vì chụp trọn cả khung hình một lúc, hệ thống dùng đầu dò mảng tuyến tính (Linear Array Detector) để ghi ảnh từng dòng nối tiếp nhau khi sản phẩm lướt qua khe tia X.

## 1. Nguyên lý hoạt động

Quá trình tạo ảnh trong X-Ray Line Scan vẫn tuân theo định luật suy giảm bức xạ (định luật Beer-Lambert), nhưng hình học chùm tia được thu gọn tối đa.

Nguồn phát tia X đi qua bộ chuẩn trực khe hẹp để tạo thành một chùm tia hình quạt (Fan-Beam) mỏng, đặt vuông góc với hướng chạy của băng tải. Nhờ khe chuẩn trực hẹp này, phần lớn bức xạ tán xạ Compton bị chặn lại, giúp biên ảnh sắc nét hơn hẳn so với chùm tia mở rộng.

Đối diện nguồn phát là một hàng đơn các phần tử cảm biến thuộc Linear Array Detector, thường ghép tinh thể nhấp nháy CsI hoặc CdWO₄ với điốt quang. Tại mỗi thời điểm, hàng cảm biến này chỉ ghi nhận một dòng cường độ tia X truyền qua lát cắt hẹp của vật thể. Khi mẫu vật chuyển động đều qua khe tia, Linear Array Detector đọc liên tiếp hàng nghìn dòng tín hiệu mỗi giây để phần mềm ghép thành bức ảnh X-quang 2D liền mạch, không bị méo hình học góc rộng.

Ở các hệ thống thế hệ mới, kỹ sư còn xếp chồng hai lớp Linear Array Detector để phân biệt vật liệu hai mức năng lượng (Dual-Energy). Tầng trên thu dải năng lượng thấp, tầng dưới thu dải năng lượng cao. Từ tỷ lệ suy giảm giữa hai dải phổ này, thuật toán ước lượng số hiệu nguyên tử hiệu dụng (Z_eff) nhằm tách biệt vật liệu hữu cơ như thực phẩm, nhựa, chất nổ với nhóm hỗn hợp hoặc kim loại và chất vô cơ như sắt, thủy tinh, đá.

![Hệ thống quét tia X tuyến tính soi chiếu hành lý tại khu vực kiểm tra an ninh](/images/news/xray-linescan-baggage.jpg)

## 2. Ưu điểm kỹ thuật của X-Ray Line Scan

Lợi thế rõ nhất của cấu hình X-Ray Line Scan là khả năng chạy đồng bộ trực tiếp trên băng tải công nghiệp mà không làm gián đoạn nhịp sản xuất.

Do chỉ thu nhận qua khe Fan-Beam hẹp, nhiễu tán xạ giảm xuống rất thấp, giữ tỷ lệ tín hiệu trên nhiễu (SNR) cao và bảo đảm tỷ lệ kích thước đồng nhất dọc theo chiều dài băng tải. Bên cạnh đó, phương pháp quét dòng gần như không bị giới hạn chiều dài vật thể. Những đối tượng kéo dài liên tục như đường ống, mối hàn dài hay kiện hàng lớn vẫn được chụp trọn vẹn trong một tấm ảnh duy nhất, điều mà tấm cảm biến phẳng 2D khó đáp ứng với chi phí hợp lý.

![Ảnh chụp X-quang công nghiệp kiểm tra cấu trúc bên trong linh kiện vi mạch](/images/news/xray-ic-inspection.png)

## 3. Các lĩnh vực ứng dụng tiêu biểu

Trong ngành thực phẩm và nông sản, X-Ray Line Scan giúp kiểm soát dị vật mật độ cao nằm bên trong bao bì kín như mảnh kim loại, thủy tinh, sỏi đá hay mảnh xương vôi hóa trong thịt và thủy hải sản. Đồng thời, hệ thống kiểm tra luôn mức độ điền đầy, phát hiện thiếu hụt sản phẩm hoặc dị vật kẹt ở mép hàn túi.

Trong kiểm tra không phá hủy (NDT) công nghiệp, kỹ thuật này phục vụ soi chiếu mối hàn đường ống và bình áp lực để tìm rỗ khí, nứt vi mô hoặc lỗi không ngấu. Nhiều nhà máy điện tử và năng lượng cũng dùng X-Ray Line Scan để kiểm tra cấu trúc bên trong cell pin lithium-ion, bo mạch điện tử nhiều lớp (PCB) và vật liệu composite hàng không.

Tại sân bay và cửa khẩu, máy soi hành lý và hàng hóa sử dụng X-Ray Line Scan kết hợp Dual-Energy để mã hóa màu theo nhóm vật liệu hữu cơ, vô cơ và kim loại. Nhờ bảng màu phân tách này, nhân viên an ninh dễ nhận diện vũ khí, linh kiện điện tử cất giấu và hàng cấm trong kiện hàng cũng như xe container.

<!-- en -->

On a continuous production line, operators cannot stop the conveyor every few seconds to capture static frames on a 2D flat panel. X-Ray Line Scan radiography is built specifically for that constraint. Rather than exposing an entire frame at once, the system uses a 1D Linear Array Detector to record image data line by line as products pass through the beam.

## 1. Operating Principles

Image formation in an X-Ray Line Scan system follows the radiation attenuation law (Beer-Lambert law), paired with tightly constrained beam geometry.

Radiation from the X-ray source passes through a narrow collimator to form a thin Fan-Beam slice perpendicular to the conveyor belt. Because the beam is collimated to a slit, Compton scatter drops sharply and edge contrast improves.

Opposite the source sits a single row of sensing elements in the Linear Array Detector, typically CsI or CdWO₄ scintillators coupled to photodiodes. At any instant, that row reads one transmission line through the object. As the conveyor moves at a synchronized speed, the Linear Array Detector samples thousands of lines per second, and acquisition software stitches them in real time into a continuous 2D radiograph free of cone-beam geometric distortion.

Many modern X-Ray Line Scan scanners stack two Linear Array Detector layers for Dual-Energy material discrimination. The upper layer captures low-energy photons while the lower layer records high-energy photons. From the attenuation ratio between the two bands, algorithms estimate effective atomic number (Z_eff) to separate organic matter such as food, plastics, and explosives from mixed materials and metals or inorganic solids like steel, glass, and stone.

![X-Ray Line Scan baggage screening system in a security checkpoint](/images/news/xray-linescan-baggage.jpg)

## 2. Technical Advantages of X-Ray Line Scan

The most practical benefit of X-Ray Line Scan is in-line throughput: inspection keeps pace with continuous industrial conveyors without halting production.

Because imaging happens through a narrow Fan-Beam slit, scatter contamination stays low, giving a high Signal-to-Noise Ratio (SNR) and consistent spatial scale along the conveyor axis. Object length is also far less restrictive. Continuous or oversized items such as pipelines, long welds, and freight pallets can be captured in a single seamless scan where 2D area panels would hit physical size or cost limits.

![Industrial X-ray inspection revealing internal structure of an integrated circuit package](/images/news/xray-ic-inspection.png)

## 3. Key Application Domains

In food safety and agricultural processing, X-Ray Line Scan automatically flags high-density contaminants inside sealed packs, including metal fragments, glass shards, stones, and calcified bone in meat and seafood. The same scan checks fill levels, missing items, and seal contamination.

In industrial Non-Destructive Testing (NDT), line-scan systems inspect pipeline and pressure-vessel welds for porosity, micro-cracks, and lack of fusion. Electronics and battery plants also rely on X-Ray Line Scan to check internal structure inside lithium-ion cells, multilayer Printed Circuit Boards (PCBs), and aerospace composites.

At airports and border checkpoints, baggage and cargo scanners pair X-Ray Line Scan with Dual-Energy color coding for organic, inorganic, and metallic groups. This color separation helps security teams spot weapons, concealed electronics, and contraband inside parcels and freight containers.
