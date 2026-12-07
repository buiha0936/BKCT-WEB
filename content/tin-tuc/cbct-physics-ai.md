---
title: Ứng dụng Học sâu Vật lý trong Tái tạo ảnh Chụp cắt lớp Chùm tia Hình nón (CBCT)
titleEn: Physics-Informed Deep Learning for Cone-Beam CT Reconstruction
tag: Công nghệ Lõi
tagEn: Core Technology
author: "BKCT Co"
date: 2026-11-20
summary: Kết hợp mô phỏng tương tác photon với mạng nơ-ron sâu giúp giảm số góc chiếu mà vẫn giữ được độ sắc nét của cấu trúc vi mô.
summaryEn: Pairing photon-transport physics with deep neural networks cuts projection count without sacrificing sub-micron structural detail.
---

Muốn chụp cắt lớp điện toán chùm tia hình nón (CBCT) nhanh hơn và giảm liều tia X, cách đơn giản nhất là giảm số góc chiếu. Thế nhưng khi thiếu dữ liệu góc chiếu, ảnh tái tạo lập tức xuất hiện nhiễu sọc và bị mờ biên chi tiết.

Để xử lý bài toán ngược này, đội ngũ kỹ sư Công ty Cổ phần BKCT đưa thẳng phương trình truyền bức xạ vật lý vào bên trong kiến trúc mạng Học sâu. Nhờ ràng buộc vật lý ngay trong quá trình suy luận, thuật toán vẫn dựng lại được bản đồ mật độ 3D sắc nét khi chỉ thu nhận một phần tư số góc chiếu so với quy trình CBCT thông thường.

Thời gian quét được rút ngắn đáng kể. Điều này cho phép kiểm tra 100% mẫu vật công nghiệp nhạy cảm và linh kiện bán dẫn ngay trên dây chuyền sản xuất.

<!-- en -->

Cutting the number of projection views in Cone-Beam Computed Tomography (CBCT) speeds up scanning and lowers radiation dose. The trade-off is severe: sparse-angle reconstruction typically leaves streak artifacts and washes out fine boundaries.

Engineers at BKCT Joint Stock Company addressed this inverse problem by embedding the physical radiation transport equation directly inside a deep neural network. With physics constraints guiding the reconstruction, the model recovers accurate 3D density maps using only one quarter of the projections required by standard CBCT workflows.

Scan times drop sharply as a result. Sensitive industrial components and semiconductor assemblies can now go through 100% in-line inspection without bottlenecking production.
