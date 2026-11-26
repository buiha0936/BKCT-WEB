Thực hiện quy trình thiết kế giao diện website bkct.vn theo chuẩn mực của các tập đoàn công nghệ phần cứng & chẩn đoán hình ảnh hàng đầu thế giới (như Lumafield, Carl Zeiss, Bruker và Anduril).

BƯỚC 1: NẠP VÀ XÁC NHẬN SKILLS (BẮT BUỘC LÀM TRƯỚC)
- Dùng công cụ đọc file để đọc toàn bộ nội dung các file trong thư mục `.agents/skills/*/SKILL.md` (đặc biệt là `frontend-design`, `high-end-visual-design`, `emil-design-eng`, `web-design-guidelines`).
- Liệt kê ngắn gọn 5 nguyên tắc thiết kế cốt lõi bạn rút ra từ các skill trên trước khi viết code.

BƯỚC 2: LOẠI BỎ HOÀN TOÀN PHONG CÁCH "WEB MẪU AI"
- XÓA BỎ chữ tiêu đề tô màu gradient xanh cyan sặc sỡ và các khung viền phát sáng kiểu game/crypto.
- SỬA LẠI Thanh điều hướng (Navbar): Chỉ giữ tối đa 5 mục gọn gàng trên 1 hàng (`Sản phẩm`, `Công nghệ lõi`, `Ứng dụng`, `Về BKCT`, nút chuyển `VI / EN`, nút đổi giao diện Sáng/Tối và 1 nút CTA nhỏ gọn `Liên hệ`), tuyệt đối không để chữ bị xuống dòng hay chật chội.
- THAY ĐỔI BẢNG MÀU THEO PHONG CÁCH "SCIENTIFIC EDITORIAL & PRECISION HARDWARE":
  + Hỗ trợ cả 2 chế độ với độ hoàn thiện tương đương (ưu tiên thiết kế sắc sảo như tài liệu kỹ thuật của Zeiss/Lumafield):
    * Chế độ Sáng (Lab White): Nền `#F8FAFC`, bề mặt thẻ `#FFFFFF`, đường kẻ lưới kỹ thuật `1px solid #E2E8F0`, chữ chính `#0F172A`, màu nhấn kỹ thuật `#0284C7` (Deep Cyan) và `#D97706` (Radiation Amber cho cảnh báo/chỉ số liều).
    * Chế độ Tối (Obsidian Instrument): Nền `#090B10`, bề mặt thẻ `#111520`, đường kẻ lưới `1px solid rgba(255,255,255,0.08)`, chữ trắng ngà `#F1F5F9`, màu nhấn `#38BDF8` và `#F59E0B`.

BƯỚC 3: THIẾT KẾ LẠI HERO SECTION & TƯƠNG TÁC KỸ THUẬT THỰC CHẤT (KIỂU LUMAFIELD)
- Bố cục Hero 2 cột bất đối xứng trên nền lưới tọa độ kỹ thuật tinh tế:
  + Cột trái: Nhãn mã định danh monospace `[BKCT // R&D RADIATION & IMAGING SYSTEMS]`, tiêu đề lớn 2-3 dòng sắc nét (font `Space Grotesk` hoặc `Inter`, tracking chặt, 1 màu đồng nhất độ tương phản cao), mô tả ngắn gọn năng lực tự chủ công nghệ lõi, 2 nút CTA tối giản và dải 4 thông số kỹ thuật chuẩn xác (`< 0.5 µm` độ phân giải Micro-CT, `100%` kiểm tra In-line, `16,384` kênh phổ MCA, `24/7` giám sát an toàn bức xạ).
  + Cột phải (Thay thế vòng tròn radar sơ sài cũ bằng Component tương tác **"Interactive X-Ray & CT Slice Inspector"**): Tạo một khung mô phỏng thiết bị/mẫu vật kỹ thuật cho phép người dùng kéo thanh trượt hoặc bấm chuyển 3 chế độ xem thời gian thực:
    1. *Optical View* (Ảnh bề mặt mẫu vật/linh kiện).
    2. *X-Ray Transmission* (Ảnh xuyên thấu thang xám/giả màu mật độ, hiển thị đường đo cường độ suy giảm tia X `I/I₀`).
    3. *3D CT Cross-Section & AI Defect Map* (Lát cắt ngang tái tạo CT khoanh vùng khuyết tật vi mô với tọa độ X-Y-Z và thông số `120 kVp · 180 µA · Voxel 0.45 µm`).

BƯỚC 4: CẤU TRÚC LẠI 4 DÒNG SẢN PHẨM MŨI NHỌN & NĂNG LỰC R&D
- Trình bày 4 hệ thống sản phẩm của CÔNG TY CỔ PHẦN BKCT (MST: 0111678432, Địa chỉ: Số 7 ngách 255/3 Phố Vọng, Phường Tương Mai, TP Hà Nội, Người đại diện: Phạm Thị Diệu Linh) theo bố cục **Architectural Grid** với đường kẻ chia ô mảnh `1px` (phong cách Anduril/Bruker), mỗi khối có sơ đồ nguyên lý SVG tối giản sắc nét và bảng thông số đặc trưng:
  1. **Hệ thiết bị Micro-CT & CBCT** (Chụp cắt lớp vi tính độ phân giải cao, tái tạo ảnh liều thấp/ít góc chiếu AI, Digital Twin).
  2. **Thiết bị soi chiếu tia X công nghiệp** (Kiểm tra dị vật thực phẩm/nông sản/thủy sản, phân loại khoáng sản/than đá tốc độ cao trên băng tải).
  3. **Chế tạo & Nội địa hóa đầu dò bức xạ, thiết bị đo lường** (Đầu dò nhấp nháy, ống đếm GM, điện tử hạt nhân FPGA, bộ đo thời gian TDC, phân tích phổ đa kênh MCA).
  4. **Hệ thống giám sát an toàn bức xạ** (Mạng cảm biến không dây LoRaWAN/RS485, cảnh báo vượt ngưỡng 24/7 cho bệnh viện, cơ sở chiếu xạ và quan trắc môi trường).
- Bổ sung biểu đồ tương tác nhỏ gọn tại mục Năng lực R&D hoặc Sản phẩm: **Biểu đồ phổ năng lượng bức xạ (Gamma/X-ray Energy Spectrum)** với các đỉnh năng lượng đặc trưng có thể di chuột xem số kênh và năng lượng (keV).

BƯỚC 5: TỰ KIỂM TRA BẰNG BROWSER
- Chạy `npm run build` để đảm bảo sạch lỗi.
- Dùng `agent-browser` mở `http://localhost:3000`, chụp ảnh/kiểm tra bố cục trên cả Desktop (1440px) và Mobile (390px) ở cả 2 chế độ Sáng/Tối để đảm bảo không vỡ chữ, không tràn khung và đạt độ thẩm mỹ cao nhất.