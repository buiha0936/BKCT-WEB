---
title: "Kỹ thuật Chụp hình Cắt lớp CT: Lịch sử Hình thành, Nguyên lý và Ứng dụng"
titleEn: "Computed Tomography (CT): History, Operating Principles and Multi-Field Applications"
tag: "Kiến thức Khoa học"
tagEn: "Technical Brief"
author: "BKCT Co"
date: "2026-12-01"
image: "/images/news/ct-history-emi-scanner.jpg"
summary: "Tổng quan lịch sử phát triển từ biến đổi Radon (1917), công trình đoạt giải Nobel 1979 của Allan Cormack và Godfrey Hounsfield, nguyên lý tái tạo ảnh từ sinogram đến các ứng dụng trong y học, NDT và khoa học vật liệu."
summaryEn: "A verified technical overview of Computed Tomography from Johann Radon (1917) and the 1979 Nobel-winning work of Allan Cormack and Godfrey Hounsfield to sinogram reconstruction and applications across medicine, NDT, and materials science."
---

Chụp cắt lớp điện toán (CT) là một trong những bước ngoặt quan trọng nhất của vật lý ứng dụng và kỹ thuật chẩn đoán hình ảnh hiện đại. Kỹ thuật này giải quyết triệt để hạn chế cố hữu của chụp X-quang quy ước: sự chồng lấp các cấu trúc ba chiều lên một mặt phẳng ảnh hai chiều.

## 1. Lịch sử hình thành và phát triển các hệ thống CT

- Nền tảng toán học của Johann Radon (1917): Trước khi máy CT ra đời hơn nửa thế kỷ, nhà toán học người Áo Johann Radon đã công bố công trình chứng minh rằng một hàm hai chiều hoặc ba chiều bất kỳ có thể được tái tạo chính xác nếu biết tích phân đường của nó theo mọi góc chiếu (sau này gọi là Biến đổi Radon). Tuy nhiên, vào thời điểm đó chưa có máy tính đủ mạnh để thực hiện khối lượng tính toán khổng lồ này.
- Đóng góp lý thuyết của Allan MacLeod Cormack (1963–1964): Nhà vật lý gốc Nam Phi làm việc tại Đại học Tufts (Hoa Kỳ) đã độc lập xây dựng mô hình toán học cho phép tính toán hệ số hấp thụ tia X tại từng điểm trên lát cắt ngang từ các phép đo suy giảm bên ngoài.
- Nguyên mẫu thực nghiệm của Godfrey Newbold Hounsfield (1967–1971): Kỹ sư điện người Anh tại phòng thí nghiệm EMI đã độc lập thiết kế hệ thống quét tia X dạng chùm bút chì (pencil beam) kết hợp chuyển động tịnh tiến – quay và máy tính xử lý số liệu để dựng lại lát cắt ngang.
- Ca chụp CT lâm sàng đầu tiên (01/10/1971): Tại Bệnh viện Atkinson Morley (London, Vương quốc Anh), nguyên mẫu máy CT đầu tiên do Hounsfield chế tạo cùng bác sĩ chẩn đoán hình ảnh thần kinh James Ambrose đã thực hiện thành công ca chụp não người đầu tiên, phát hiện rõ khối u thùy trán mà không cần can thiệp xâm lấn. Năm 1979, Allan Cormack và Godfrey Hounsfield cùng được trao Giải Nobel Sinh lý học hoặc Y học.
- Sự tiến hóa qua các thế hệ máy CT: Từ thế hệ thứ nhất quét pencil beam tịnh tiến – quay mất nhiều phút cho một lát cắt, CT đã phát triển lên quét chùm tia hình quạt, quét xoắn ốc liên tục, CT đa dãy đầu dò, CT hai mức năng lượng, CT đếm photon, CT chùm tia hình nón (CBCT) và Micro-CT độ phân giải dưới micromet.

![Nguyên mẫu hệ thống chụp cắt lớp CT đầu tiên do Godfrey Hounsfield phát triển tại phòng thí nghiệm EMI](/images/news/ct-history-emi-scanner.jpg)

## 2. Nguyên lý hoạt động và tái tạo ảnh

Một chu trình chụp CT gồm bốn bước cơ bản:

- Thu nhận dữ liệu đa góc chiếu: Nguồn phát tia X và hệ thống đầu dò quay quanh mẫu vật (hoặc mẫu vật quay trên bàn xoay chính xác trong các hệ thống CT công nghiệp và Micro-CT). Tại hàng trăm đến hàng nghìn góc chiếu, đầu dò đo cường độ tia X suy giảm sau khi đi xuyên qua vật thể theo định luật suy giảm bức xạ (định luật Beer-Lambert).
- Lập biểu đồ Sinogram: Toàn bộ dữ liệu suy giảm đo được ở mọi góc chiếu được sắp xếp thành một ma trận hai chiều gọi là sinogram (biểu diễn của dữ liệu trong miền Biến đổi Radon).
- Thuật toán tái tạo ảnh: Máy tính giải bài toán ngược của Biến đổi Radon bằng các thuật toán như Chiếu ngược có lọc (FBP), thuật toán FDK cho CBCT 3D, hoặc tái tạo lặp kết hợp học sâu để dựng lại lát cắt 2D và thể tích 3D.
- Thang đơn vị Hounsfield (HU): Trong CT y học và định lượng mật độ, giá trị suy giảm tuyến tính tại mỗi điểm ảnh (voxel) được chuẩn hóa theo thang HU, lấy nước cất làm mốc 0 HU và không khí là −1000 HU.

![Biểu đồ Sinogram từ biến đổi Radon của mẫu chuẩn Shepp-Logan trong tái tạo ảnh CT](/images/news/ct-radon-sinogram.png)

## 3. Ứng dụng của CT trong các lĩnh vực

- Y học và chẩn đoán hình ảnh: Phát hiện nhanh đột quỵ cấp, xuất huyết nội sọ, chấn thương đa cơ quan, thuyên tắc phổi, tầm soát và đánh giá giai đoạn khối u, cũng như chụp CBCT nha khoa và lập kế hoạch xạ trị.
- Kiểm tra không phá hủy (NDT) và đo lường công nghiệp: Kiểm tra khuyết tật bên trong vật đúc kim loại, mối hàn, linh kiện hàng không, pin lithium-ion và bo mạch điện tử (PCB/BGA) với độ chính xác đo lường hình học 3D.
- Khoa học vật liệu, địa chất và cổ sinh vật học: Phân tích cấu trúc lỗ rỗng 3D của vật liệu xốp, vật liệu composite, mẫu lõi đá dầu khí và khảo sát hóa thạch hoặc cổ vật quý hiếm mà không làm hư hại mẫu.

![Ảnh tái tạo cấu trúc vi mô 3D bằng kỹ thuật chụp cắt lớp Micro-CT](/images/hero/micro-ct-3d-real.jpg)

<!-- en -->

Computed Tomography (CT) is one of the most consequential breakthroughs in applied physics and modern diagnostic imaging. It directly overcomes the fundamental limitation of conventional projection radiography: the superposition of three-dimensional internal structures onto a single two-dimensional film or detector plane.

## 1. History and Evolution of CT Systems

- Mathematical foundation by Johann Radon (1917): More than half a century before the first scanner was built, Austrian mathematician Johann Radon proved that any 2D or 3D function can be mathematically reconstructed from the full set of its line integrals across all angles (now known as the Radon Transform). At the time, however, computing hardware did not exist to perform the required calculations.
- Theoretical framework by Allan MacLeod Cormack (1963–1964): Working at Tufts University in the United States, South African-born physicist Allan Cormack independently formulated a practical mathematical method to compute local X-ray absorption coefficients across cross-sections from external attenuation measurements.
- Experimental prototype by Godfrey Newbold Hounsfield (1967–1971): British electrical engineer Godfrey Hounsfield at EMI Laboratories independently designed a working scanner using a collimated pencil beam with translate-rotate motion paired with computer reconstruction.
- First clinical CT scan (October 1, 1971): At Atkinson Morley Hospital in London, UK, Hounsfield's prototype scanner—operated with neuroradiologist Dr. James Ambrose—performed the first human brain scan, clearly revealing a frontal-lobe tumor without invasive surgery. In 1979, Cormack and Hounsfield shared the Nobel Prize in Physiology or Medicine.
- Evolution across scanner generations: Starting from slow first-generation translate-rotate pencil-beam scanners, CT evolved into fan-beam geometries, continuous helical/spiral scanning, multi-slice detector arrays, Dual-Energy CT, Photon-Counting CT, Cone-Beam CT (CBCT), and sub-micron Micro-CT.

![Historic EMI prototype CT scanner developed by Godfrey Hounsfield](/images/news/ct-history-emi-scanner.jpg)

## 2. Operating Principles and Image Reconstruction

A CT acquisition and reconstruction cycle consists of four core steps:

- Multi-angle projection acquisition: An X-ray source and detector array rotate around the object (or the sample rotates on a precision stage in industrial CT and Micro-CT). Across hundreds to thousands of angles, detectors measure attenuated X-ray intensity governed by the radiation attenuation law (Beer-Lambert law).
- Sinogram formation: Attenuation profiles from all projection angles are organized into a 2D matrix called a sinogram, representing the object in the Radon Transform domain.
- Tomographic reconstruction: Computers invert the Radon Transform using Filtered Back-Projection (FBP), the FDK algorithm for 3D CBCT, or iterative and physics-informed deep learning reconstruction to generate 2D slices and 3D volumes.
- Hounsfield Units (HU): In clinical CT and quantitative density analysis, linear attenuation values at each voxel are normalized to the HU scale, defined with distilled water at 0 HU and air at −1000 HU.

![Radon transform sinogram of the Shepp-Logan phantom used in CT reconstruction](/images/news/ct-radon-sinogram.png)

## 3. Applications Across Fields

- Clinical medicine and diagnostics: Rapid evaluation of acute stroke, intracranial hemorrhage, trauma, pulmonary embolism, tumor staging, dental CBCT, and radiation therapy planning.
- Industrial Non-Destructive Testing (NDT) and metrology: Internal defect detection in metal castings, welds, aerospace components, lithium-ion batteries, and Printed Circuit Boards (PCBs/BGAs) with quantitative 3D dimensional metrology.
- Materials science, geology, and paleontology: 3D pore-network analysis of porous media and composites, petroleum core analysis, and non-destructive study of fossils and cultural heritage artifacts.

![3D microstructural reconstruction from Micro-CT tomographic data](/images/hero/micro-ct-3d-real.jpg)
