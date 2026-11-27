# Hướng dẫn quản lý bài viết theo thư mục (BKCT)

Bạn chỉ cần viết bài viết (file `.md` hoặc `.txt`, hoặc copy file Word `.docx` kèm ảnh vào) rồi đặt vào đúng thư mục tương ứng với thanh điều hướng bên dưới. Khi xong, bạn nhắn tôi **"cập nhật"**, tôi sẽ xử lý, kiểm tra và đẩy lên `https://bkct.vn`.

## Cấu trúc thư mục

- `content/home/` — Bài viết nổi bật / thông báo chung ở trang **Home**
- `content/san-pham/thiet-bi-chup-hinh-cat-lop-ct/` — Bài viết cho **Sản phẩm → Thiết bị chụp hình cắt lớp CT**
- `content/san-pham/thiet-bi-chup-anh-buc-xa/` — Bài viết cho **Sản phẩm → Thiết bị chụp ảnh bức xạ**
- `content/san-pham/dau-do-buc-xa/` — Bài viết cho **Sản phẩm → Đầu dò bức xạ**
- `content/san-pham/thiet-bi-do-luong-dieu-khien-buc-xa/` — Bài viết cho **Sản phẩm → Thiết bị đo lường điều khiển bức xạ trong công nghiệp**
- `content/san-pham/thiet-bi-dao-tao-va-nghien-cuu/` — Bài viết cho **Sản phẩm → Thiết bị đào tạo và nghiên cứu**
- `content/tin-tuc/` — Các bài viết trong mục **Tin tức** (công nghệ, sản phẩm, giải pháp tiên tiến)
- `content/ve-bkct/company-profile/` — Tài liệu / bài viết bổ sung cho **Về BKCT → Company Profile**
- `content/ve-bkct/factory/` — Bài viết / hình ảnh cơ sở sản xuất cho **Về BKCT → Factory**
- `content/ve-bkct/certificate/` — Chứng nhận / tiêu chuẩn cho **Về BKCT → Certificate**

## Mẫu file bài viết chuẩn (`.md`)

Bạn có thể tạo file mới theo mẫu đơn giản sau (hoặc chỉ cần gõ văn bản thuần, dòng đầu tiên bắt đầu bằng `# Tiêu đề`):

```markdown
---
title: Tiêu đề bài viết tiếng Việt
titleEn: English Article Title (tùy chọn)
tag: Công nghệ Lõi
tagEn: Core Technology
date: 2026-11-27
summary: Tóm tắt ngắn 1–2 câu hiển thị ngoài thẻ bài viết.
summaryEn: Short 1-2 sentence summary (optional).
---

Đoạn nội dung thứ nhất...

## Tiêu đề mục con

- Ý chính 1
- Ý chính 2
```
