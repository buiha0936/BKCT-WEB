---
title: Nội địa hóa Mạch Điện tử Hạt nhân FPGA và Bộ Phân tích Phổ Đa kênh 16,384 Kênh
titleEn: Sovereign Nuclear FPGA Electronics and 16,384-Channel MCA Spectrometer
tag: Sản phẩm Mới
tagEn: Product Release
author: "BKCT Co"
date: 2026-11-02
summary: Làm chủ phần cứng thu nhận xung ADC tốc độ cao và xử lý xung số thời gian thực cho đầu dò nhấp nháy và mạng giám sát bức xạ.
summaryEn: In-house high-speed ADC pulse digitization and real-time DSP filtering for scintillation detectors and radiation monitoring networks.
---

Các module phân tích phổ hạt nhân nhập khẩu thường có giá cao và khó sửa đổi firmware khi cần tích hợp vào hệ thống riêng. Trước thực tế đó, Công ty Cổ phần BKCT đã tự thiết kế và chế tạo bo mạch điện tử hạt nhân trên nền tảng FPGA tốc độ cao.

Trọng tâm của mạch là bộ chuyển đổi ADC 100 MSPS đi kèm bộ lọc xung hình thang số hóa (DPP). Ngay cả khi tốc độ đếm xung bức xạ tăng mạnh, bộ lọc vẫn tách xung gọn và giữ độ phân giải năng lượng ổn định trên 16,384 kênh phổ.

Bo mạch được thiết kế theo dạng module gọn để gắn vào nhiều cấu hình khác nhau. Kỹ thuật viên có thể lắp cho đầu dò cầm tay, trạm đo phổ trong phòng thí nghiệm hoặc đấu nối trực tiếp vào mạng cảm biến giám sát an toàn bức xạ qua chuẩn LoRaWAN và RS485.

<!-- en -->

Imported nuclear spectroscopy modules are expensive and difficult to adapt when a project requires custom firmware integration. To remove that bottleneck, BKCT Joint Stock Company designed and built its own nuclear pulse-processing board on a high-speed FPGA platform.

At the core of the hardware is a 100 MSPS ADC paired with a digital Trapezoidal Pulse Processing (DPP) filter. Even under high radiation count rates, the filter isolates overlapping pulses cleanly and maintains stable energy resolution across 16,384 channels.

The board is compact enough to fit multiple deployments. It works inside handheld survey probes, laboratory gamma spectrometers, and industrial radiation safety networks linked over LoRaWAN or RS485.
