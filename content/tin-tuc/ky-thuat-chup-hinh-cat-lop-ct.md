---
title: "Kỹ thuật Chụp hình Cắt lớp CT: Lịch sử Hình thành, Nguyên lý và Ứng dụng"
titleEn: "Computed Tomography (CT): History, Operating Principles and Multi-Field Applications"
tag: "Kiến thức Khoa học"
tagEn: "Technical Brief"
date: "2026-12-01"
image: "/images/news/ct-history-emi-scanner.jpg"
summary: "Tổng quan lịch sử phát triển từ biến đổi Radon (1917), công trình đoạt giải Nobel 1979 của Allan Cormack và Godfrey Hounsfield, nguyên lý tái tạo ảnh từ sinogram đến các ứng dụng trong y học, công nghiệp và khoa học vật liệu."
summaryEn: "A verified technical overview of Computed Tomography from Johann Radon (1917) and the 1979 Nobel-winning work of Allan Cormack and Godfrey Hounsfield to sinogram reconstruction and applications across medicine, NDT, and materials science."
---

**Chụp cắt lớp điện toán (Computed Tomography — CT)** là một trong những bước ngoặt quan trọng nhất của vật lý ứng dụng và kỹ thuật chẩn đoán hình ảnh hiện đại. Kỹ thuật này giải quyết triệt để hạn chế cố hữu của chụp X-quang quy ước: sự chồng lấp các cấu trúc ba chiều lên một mặt phẳng ảnh hai chiều.

## 1. Lịch sử hình thành và phát triển các hệ thống CT

- **Nền tảng toán học của Johann Radon (1917):** Trước khi máy CT ra đời hơn nửa thế kỷ, nhà toán học người Áo **Johann Radon** đã công bố công trình chứng minh rằng một hàm hai chiều hoặc ba chiều bất kỳ có thể được tái tạo chính xác nếu biết tích phân đường của nó theo mọi góc chiếu (sau này gọi là **Biến đổi Radon**). Tuy nhiên, vào thời điểm đó chưa có máy tính đủ mạnh để thực hiện khối lượng tính toán khổng lồ này.
- **Đóng góp lý thuyết của Allan MacLeod Cormack (1963–1964):** Nhà vật lý gốc Nam Phi làm việc tại Đại học Tufts (Hoa Kỳ) đã độc lập xây dựng mô hình toán học cho phép tính toán hệ số hấp thụ tia X tại từng điểm trên lát cắt ngang từ các phép đo suy giảm bên ngoài.
- **Nguyên mẫu thực nghiệm của Godfrey Newbold Hounsfield (1967–1971):** Kỹ sư điện người Anh tại phòng thí nghiệm EMI đã độc lập thiết kế hệ thống quét tia X dạng chùm bút chì (pencil beam) kết hợp chuyển động tịnh tiến – quay và máy tính xử lý số liệu để dựng lại lát cắt ngang.
- **Ca chụp CT lâm sàng đầu tiên (01/10/1971):** Tại Bệnh viện Atkinson Morley (London, Vương quốc Anh), nguyên mẫu máy CT đầu tiên do Hounsfield chế tạo cùng bác sĩ chẩn đoán hình ảnh thần kinh James Ambrose đã thực hiện thành công ca chụp não người đầu tiên, phát hiện rõ khối u thùy trán mà không cần can thiệp xâm lấn. Năm **1979**, Allan Cormack và Godfrey Hounsfield cùng được trao **Giải Nobel Sinh lý học hoặc Y học**.
- **Sự tiến hóa qua các thế hệ máy CT:** Từ thế hệ thứ nhất quét chùm tia bút chì tịnh tiến – quay mất nhiều phút cho một lát cắt, công nghệ CT đã phát triển lên quét chùm tia hình quạt (fan-beam), quét xoắn ốc liên tục (helical/spiral CT), CT đa dãy đầu dò (multi-slice CT), CT hai mức năng lượng (Dual-Energy CT), CT đếm photon (Photon-Counting CT), **CT chùm tia hình nón (CBCT)** và **Micro-CT** độ phân giải dưới micromet.

![Nguyên mẫu hệ thống chụp cắt lớp CT đầu tiên do Godfrey Hounsfield phát triển tại phòng thí nghiệm EMI](/images/news/ct-history-emi-scanner.jpg)

## 2. Nguyên lý hoạt động và tái tạo ảnh cắt lớp

Một chu trình chụp cắt lớp CT gồm bốn bước cơ bản:

- **Thu nhận dữ liệu đa góc chiếu:** Nguồn phát tia X và hệ thống đầu dò quay quanh mẫu vật (hoặc mẫu vật quay trên bàn xoay chính xác trong các hệ thống CT công nghiệp và Micro-CT). Tại hàng trăm đến hàng nghìn góc chiếu, đầu dò đo cường độ tia X suy giảm sau khi đi xuyên qua vật thể theo định luật Beer-Lambert.
- **Lập biểu đồ Sinogram:** Toàn bộ dữ liệu suy giảm đo được ở mọi góc chiếu được sắp xếp thành một ma trận hai chiều gọi là **sinogram** (biểu diễn của dữ liệu trong miền biến đổi Radon).
- **Thuật toán tái tạo ảnh cắt lớp:** Máy tính giải bài toán ngược của biến đổi Radon bằng các thuật toán như **Chiếu ngược có lọc (Filtered Back-Projection — FBP)**, thuật toán **FDK** (cho chùm tia hình nón 3D), hoặc **tái tạo lặp (Iterative Reconstruction)** kết hợp học sâu để dựng lại lát cắt 2D và thể tích 3D.
- **Thang đơn vị Hounsfield (HU):** Trong CT y học và định lượng mật độ, giá trị suy giảm tuyến tính tại mỗi điểm ảnh (voxel) được chuẩn hóa theo thang đơn vị Hounsfield, lấy nước cất làm mốc 0 HU và không khí là −1000 HU.

![Biểu đồ Sinogram từ biến đổi Radon của mẫu chuẩn Shepp-Logan trong tái tạo ảnh CT](/images/news/ct-radon-sinogram.png)

## 3. Ứng dụng của cắt lớp CT trong các lĩnh vực

- **Y học và chẩn đoán hình ảnh:** Phát hiện nhanh đột quỵ cấp, xuất huyết nội sọ, chấn thương đa cơ quan, thuyên tắc phổi, tầm soát và đánh giá giai đoạn khối u, cũng như chụp CT nha khoa và lập kế hoạch xạ trị.
- **Kiểm tra không phá hủy (NDT) và đo lường công nghiệp:** Kiểm tra khuyết tật bên trong vật đúc kim loại, mối hàn, linh kiện hàng không, pin lithium-ion và bo mạch điện tử (PCB/BGA) với độ chính xác đo lường hình học 3D.
- **Khoa học vật liệu, địa chất và cổ sinh vật học:** Phân tích cấu trúc lỗ rỗng 3D của vật liệu xốp, vật liệu composite, mẫu lõi đá dầu khí và khảo sát hóa thạch hoặc cổ vật quý hiếm mà không làm hư hại mẫu.

![Ảnh tái tạo cấu trúc vi mô 3D bằng kỹ thuật chụp cắt lớp Micro-CT](/images/hero/micro-ct-3d-real.jpg)
