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

Trên một tấm phim X-quang thông thường, toàn bộ cấu trúc ba chiều của vật thể bị ép xuống một mặt phẳng hai chiều duy nhất. Xương, mô mềm hay khuyết tật nằm chồng lên nhau khiến bác sĩ và kỹ sư khó xác định vị trí chính xác theo chiều sâu. Chụp cắt lớp điện toán (CT) ra đời để giải quyết đúng điểm nghẽn này bằng cách tái tạo từng lát cắt ngang và dựng lại thể tích 3D từ nhiều góc chiếu.

## 1. Lịch sử hình thành và phát triển các hệ thống CT

Nền tảng toán học của CT thực tế xuất hiện sớm hơn máy chụp hơn nửa thế kỷ. Năm 1917, nhà toán học người Áo Johann Radon công bố bài toán chứng minh rằng một hàm hai chiều hoặc ba chiều bất kỳ có thể được khôi phục chính xác nếu biết tích phân đường của nó trên mọi góc chiếu, phép biến đổi này về sau mang tên Biến đổi Radon. Thời điểm đó chưa có máy tính đủ khả năng giải khối lượng phép tính khổng lồ này nên công trình chủ yếu nằm trên giấy.

Đến giai đoạn 1963–1964, nhà vật lý gốc Nam Phi Allan MacLeod Cormack tại Đại học Tufts (Hoa Kỳ) độc lập xây dựng mô hình toán học tính hệ số hấp thụ tia X tại từng điểm trên mặt cắt ngang từ các phép đo suy giảm bên ngoài. Vài năm sau, từ 1967 đến 1971, kỹ sư điện người Anh Godfrey Newbold Hounsfield tại phòng thí nghiệm EMI tự thiết kế nguyên mẫu máy quét đầu tiên dùng chùm tia X dạng bút chì (pencil beam), kết hợp chuyển động tịnh tiến – quay và máy tính xử lý số liệu để dựng lát cắt.

Cột mốc quyết định diễn ra vào ngày 01/10/1971 tại Bệnh viện Atkinson Morley (London, Vương quốc Anh). Nguyên mẫu máy CT của Hounsfield cùng bác sĩ chẩn đoán hình ảnh thần kinh James Ambrose đã thực hiện ca chụp não người đầu tiên và chỉ rõ một khối u thùy trán mà không cần phẫu thuật thăm dò. Năm 1979, Cormack và Hounsfield cùng nhận Giải Nobel Sinh lý học hoặc Y học cho công trình này.

Từ những máy thế hệ đầu mất nhiều phút chỉ để quét một lát cắt bằng pencil beam tịnh tiến – quay, phần cứng CT đã thay đổi rất nhanh. Các hệ thống chuyển dần sang quét chùm tia hình quạt, quét xoắn ốc liên tục, CT đa dãy đầu dò, CT hai mức năng lượng, CT đếm photon, CT chùm tia hình nón (CBCT) và Micro-CT có độ phân giải dưới micromet.

![Nguyên mẫu hệ thống chụp cắt lớp CT đầu tiên do Godfrey Hounsfield phát triển tại phòng thí nghiệm EMI](/images/news/ct-history-emi-scanner.jpg)

## 2. Nguyên lý hoạt động và tái tạo ảnh

Một chu trình chụp và dựng ảnh CT đi qua bốn giai đoạn nối tiếp nhau.

Đầu tiên là khâu thu nhận dữ liệu đa góc chiếu. Nguồn phát tia X và đầu dò quay quanh mẫu vật, hoặc trong các máy CT công nghiệp và Micro-CT thì mẫu vật được đặt trên bàn xoay chính xác. Qua hàng trăm đến hàng nghìn góc chiếu, đầu dò đo cường độ tia X còn lại sau khi xuyên qua vật thể dựa trên định luật suy giảm bức xạ (định luật Beer-Lambert).

Toàn bộ các dải dữ liệu suy giảm thu được theo từng góc chiếu sau đó được xếp thành một ma trận hai chiều gọi là sinogram. Có thể hình dung sinogram như bản đồ lưu trữ dữ liệu thô của vật thể trong miền Biến đổi Radon trước khi đưa vào tính toán.

Ở bước tái tạo, máy tính giải bài toán ngược của Biến đổi Radon để đưa dữ liệu từ sinogram trở về không gian ảnh thực. Các thuật toán phổ biến hiện nay gồm Chiếu ngược có lọc (FBP) cho quét lát cắt chuẩn, thuật toán FDK cho CBCT 3D, hoặc các phương pháp tái tạo lặp kết hợp học sâu nhằm giảm nhiễu và liều tia.

Cuối cùng, với CT y học và các bài toán định lượng mật độ, hệ số suy giảm tuyến tính tại từng điểm ảnh (voxel) được quy đổi sang thang đơn vị Hounsfield (HU). Trong thang chuẩn này, nước cất được gán mốc 0 HU và không khí là −1000 HU.

![Biểu đồ Sinogram từ biến đổi Radon của mẫu chuẩn Shepp-Logan trong tái tạo ảnh CT](/images/news/ct-radon-sinogram.png)

## 3. Ứng dụng của CT trong các lĩnh vực

Trong y học, CT là công cụ tuyến đầu khi cần quyết định nhanh. Bác sĩ dựa vào ảnh lát cắt để phát hiện đột quỵ cấp, xuất huyết nội sọ, chấn thương đa cơ quan, thuyên tắc phổi hoặc đánh giá giai đoạn khối u. Ngoài chẩn đoán tổng quát, CBCT nha khoa và hệ thống CT mô phỏng còn phục vụ trực tiếp cho việc lập kế hoạch xạ trị.

Sang lĩnh vực kiểm tra không phá hủy (NDT) và đo lường công nghiệp, CT giúp kỹ sư nhìn thấu bên trong chi tiết mà không cần cắt phá mẫu. Phương pháp này được dùng nhiều để tìm rỗ khí trong vật đúc kim loại, kiểm tra mối hàn, linh kiện hàng không, cấu trúc điện cực pin lithium-ion và các mối hàn ẩn trên bo mạch điện tử (PCB/BGA) với độ chính xác đo lường 3D.

Bên cạnh công nghiệp chế tạo, các nhà nghiên cứu khoa học vật liệu, địa chất và cổ sinh vật học cũng khai thác Micro-CT để đo mạng lưới lỗ rỗng 3D của vật liệu xốp, vật liệu composite hay mẫu lõi đá dầu khí. Những mẫu hóa thạch và cổ vật quý hiếm nhờ vậy có thể được khảo sát chi tiết cấu trúc bên trong mà vẫn giữ nguyên vẹn hình hài ban đầu.

![Ảnh tái tạo cấu trúc vi mô 3D bằng kỹ thuật chụp cắt lớp Micro-CT](/images/hero/micro-ct-3d-real.jpg)

<!-- en -->

On a standard X-ray film, an entire three-dimensional object is flattened onto a single two-dimensional plane. Bone, soft tissue, and internal defects overlap along the beam path, making depth localization difficult for clinicians and engineers alike. Computed Tomography (CT) solves that problem by reconstructing individual cross-sectional slices and 3D volumes from multi-angle projections.

## 1. History and Evolution of CT Systems

The mathematical foundation of CT predates the first working scanner by more than fifty years. In 1917, Austrian mathematician Johann Radon proved that any 2D or 3D function can be reconstructed from the complete set of its line integrals across all angles, a formulation now known as the Radon Transform. At the time, computing hardware did not exist to handle the sheer volume of arithmetic required, so the theory remained on paper.

During 1963–1964, South African-born physicist Allan MacLeod Cormack at Tufts University in the United States independently derived a mathematical method to calculate local X-ray absorption coefficients across a slice from external attenuation readings. A few years later, between 1967 and 1971, British electrical engineer Godfrey Newbold Hounsfield at EMI Laboratories built an experimental scanner pairing a collimated pencil beam with translate-rotate mechanical motion and computer reconstruction.

The turning point came on October 1, 1971, at Atkinson Morley Hospital in London, UK. Working alongside neuroradiologist Dr. James Ambrose, Hounsfield's prototype performed the first clinical brain scan and clearly exposed a frontal-lobe tumor without exploratory surgery. Cormack and Hounsfield shared the 1979 Nobel Prize in Physiology or Medicine.

Hardware progressed quickly after those early translate-rotate units, which needed several minutes per slice. Modern CT has branched into fan-beam geometries, continuous helical scanning, multi-slice detector arrays, Dual-Energy CT, Photon-Counting CT, Cone-Beam CT (CBCT), and sub-micron Micro-CT.

![Historic EMI prototype CT scanner developed by Godfrey Hounsfield](/images/news/ct-history-emi-scanner.jpg)

## 2. Operating Principles and Image Reconstruction

A complete CT scan and reconstruction workflow moves through four stages.

First, the system acquires projections from multiple angles. Either the X-ray tube and detectors orbit the subject, or in industrial CT and Micro-CT the sample turns on a precision rotary stage. Across hundreds to thousands of angles, the detector records how much X-ray intensity remains after passing through the object according to the radiation attenuation law (Beer-Lambert law).

All attenuation profiles measured across these angles are stacked into a 2D matrix called a sinogram. This matrix stores the raw projection data in the Radon Transform domain before image calculation begins.

Next, reconstruction software inverts the Radon Transform to map the sinogram back into spatial slices. Common solvers include Filtered Back-Projection (FBP) for standard slice scanning, the FDK algorithm for 3D CBCT, and iterative or physics-informed deep learning methods that suppress noise at lower doses.

Finally, in clinical CT and quantitative density studies, the linear attenuation value at each voxel is scaled to Hounsfield Units (HU). On this reference scale, distilled water is set to 0 HU and air to −1000 HU.

![Radon transform sinogram of the Shepp-Logan phantom used in CT reconstruction](/images/news/ct-radon-sinogram.png)

## 3. Applications Across Fields

In clinical medicine, CT is often the fastest way to get actionable answers in acute care. Physicians rely on cross-sectional imaging to assess acute stroke, intracranial hemorrhage, trauma, pulmonary embolism, and tumor staging, while dental CBCT and simulation CT support radiation therapy planning.

In industrial Non-Destructive Testing (NDT) and metrology, CT lets engineers inspect internal geometry without cutting the part open. Common tasks include spotting porosity in metal castings, checking welds, inspecting aerospace components, analyzing lithium-ion battery electrodes, and measuring hidden solder joints on Printed Circuit Boards (PCBs/BGAs) in 3D.

Researchers in materials science, geology, and paleontology also use Micro-CT to quantify 3D pore networks in porous media, composites, and petroleum core samples. Fragile fossils and museum artifacts can be studied down to microscopic internal features while remaining completely intact.

![3D microstructural reconstruction from Micro-CT tomographic data](/images/hero/micro-ct-3d-real.jpg)
