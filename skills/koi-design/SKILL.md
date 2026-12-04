---
name: koi-design
description: Thiết kế ấn phẩm đúng nhận diện KOI Fitness & Wellness. Dùng NGAY khi người dùng gõ "design ...", "thiết kế ...", hoặc nhờ làm poster, banner, bài đăng Facebook / Instagram, story, ảnh bìa fanpage, standee, backdrop, tờ rơi, thiệp, voucher, ảnh khuyến mãi, ấn phẩm in cho KOI. Hỏi ngắn, góp ý, làm 2-3 hướng ra ảnh thật, chữ tiếng Việt đặt bằng code (không sai dấu), luật thương hiệu KOI tự áp, ảnh club thật, kèm trang sửa tay. KHÔNG dùng cho slide, video, văn bản hành chính (quyết định / thông báo là văn bản thuần, không thiết kế), hợp đồng.
---

# KOI Design

Skill thiết kế ấn phẩm cho nhân viên KOI. Trả lời tiếng Việt, xưng em, gọi "anh / chị", hỏi bằng lời thường.

`<CC>` dưới đây = thư mục `cong-cu` nằm cạnh file SKILL.md này (base directory của skill + `/cong-cu`). Luôn dùng đường dẫn tuyệt đối, đặt trong ngoặc kép.

## Bước 0: chuẩn bị máy (chỉ lần đầu, tự làm)

1. `node -v` phải từ 18 trở lên. Chưa có thì hướng dẫn cài Node bản LTS ở https://nodejs.org rồi mở lại Claude Code.
2. Chưa có thư mục `<CC>/node_modules` thì chạy trong `<CC>`: `npm install` rồi `npx playwright install chromium` (tải ~150 MB một lần). Báo người dùng đang tải, đợi vài phút.

## Luật KOI áp cho mọi thiết kế

- Màu: đen #221F20, giấy #F6F1E8, beige #E2D2B4, nâu đất #7D3F0F, **một** màu nhấn cam #DC6E2D (mỗi ấn phẩm 1 điểm nhấn), trắng. Đã có sẵn trong `<CC>/mau/koi.css`.
- Chữ: Be Vietnam Pro (400 / 600 / 700), đã kèm trong plugin.
- Ảnh: ưu tiên ảnh club thật. Không vẽ linh vật / nhân vật hoạt hình. Ảnh AI chỉ làm nền / hình khối (cảnh có người do AI vẽ trông giả).
- **Chữ luôn đặt bằng HTML, không bao giờ để AI vẽ chữ** (AI vẽ sai dấu tiếng Việt).
- Nội dung:
  - Hotline KOI: **0703 602 602**.
  - Giá, gói, khuyến mãi, quyền lợi: tra bằng connector KOI (`tra_so_tay`) trước khi đưa lên ấn phẩm; Sổ tay không có thì hỏi lại người dùng, không tự đặt số.
  - Koicash là điểm thưởng đổi trong Koi Store, không phải tiền mặt, không ghi VND.
  - Không ghi tên câu lạc bộ khác (đối thủ); cần thì ghi "quy đổi hội viên câu lạc bộ khác".
  - Không dùng gạch dài (em dash). Khẩu hiệu: "Thân Khỏe - Trí Sáng - Tâm An".
- Không "mùi AI": không gradient tím xanh, kính mờ, hình 3D minh hoạ, emoji thay icon, thẻ lồng thẻ.
- Dịp lễ: được thêm bộ màu mùa bên cạnh màu KOI. Noel thêm đỏ #C8312B, xanh thông #1E6B46, vàng kim #E6BE6E (kim tuyến, viền, nơ); cam vẫn là điểm nhấn chính. Ảnh trang trí dùng ảnh thật, không vẽ ông già Noel / linh vật. Hiệu ứng trang trí (tuyết, kim tuyến lấp lánh, pháo giấy) chỉ dùng trong dịp lễ.

## Bước 1: hỏi ngắn (chỉ câu chưa rõ, tối đa 4, gộp 1 lượt)

1. Đăng / in ở đâu? (quyết định khổ, bảng cuối file)
2. Ai xem: khách mới, hội viên, nhân viên?
3. Thông điệp chính 1 câu + người xem cần làm gì (gọi hotline, quét QR, tới club, mở app KOI)?
4. Ảnh: ảnh club thật (club nào, môn gì), ảnh tự gửi, hay AI vẽ nền?

Yêu cầu đã đủ ý, hoặc chỉ sửa nhỏ thiết kế có sẵn (đổi chữ, đổi màu) thì không hỏi, làm luôn.

## Bước 2: góp ý + 2-3 hướng

- Thấy chỗ yếu thì nói ngắn: quá nhiều chữ cho bài đăng, không có hành động rõ, số không khớp Sổ tay, khổ không hợp nơi đăng...
- Đặt 2-3 hướng **khác nhau thật**, ví dụ: (1) ảnh club phủ kín + chữ dưới (mẫu `poster-anh`); (2) nền màu KOI + con số / ưu đãi thật to; (3) chia đôi ảnh / chữ. Nói rõ hướng em chọn + vì sao. Làm cả 2-3 hướng, không hỏi trước.

## Bước 3: dựng

- Thư mục làm việc: `<thư mục người dùng>/KOI-thiet-ke/<yyyy-mm-dd>_<ten-ngan>/huong-1`, `huong-2`, `huong-3`.
- Tạo từ mẫu: `node "<CC>/moi.mjs" "<thư mục hướng>" poster-anh` (ra `thiet-ke.html` đã gắn đúng font / logo). Hướng không theo mẫu thì vẫn chạy lệnh này rồi viết lại phần `<style>` + `<body>`, giữ dòng nạp `koi.css`.
- Đặt `<meta name="kho" content="RỘNGxCAO">`; in ấn thêm `<meta name="in" content="...">`.
- Mọi chữ có thể muốn sửa: gắn `data-sua="<tên>"`; mọi ảnh đổi được: `data-anh="<tên>"`.
- Ảnh club: `node "<CC>/anh-club.mjs" "<club> <môn>" 6 "<thư mục>/anh"` (bỏ thư mục = chỉ liệt kê). Từ khoá theo thư mục club: Sunny Plaza, Saigon Pearl, D-Homme, HomyLand, Võ Văn Ngân, Nguyễn Du, D-Joys, Võ Văn Kiệt; môn: boxing, yoga, máy tập, hồ... Xem ảnh trước khi chọn: tránh ảnh mờ, ảnh lộ rõ mặt khách.
- AI vẽ nền (chỉ khi người dùng muốn, cần khóa Gemini riêng trong biến `GEMINI_API_KEY`): viết prompt tiếng Anh vào file rồi `node "<CC>/ve-nen.mjs" prompt.txt nen.png 4:5`. Không có khóa thì dùng ảnh club.
- Logo: `<CC>/logo/logo-trang.png` (nền tối) / `logo-den.png` (nền sáng); mẫu đã gắn sẵn.
- Mã QR / link: chỉ dùng link thật người dùng đưa, không bịa.

## Bước 4: tự kiểm trước khi giao

```
node "<CC>/dung.mjs" "<thư mục hướng>/thiet-ke.html"
```
- Có "CẢNH BÁO chữ tràn khung" thì sửa rồi dựng lại.
- Xem ảnh PNG vừa ra, tự chấm: thu nhỏ cỡ màn điện thoại còn đọc được tiêu đề không; mắt nhìn vào đâu trước (phải là thông điệp chính); 1 điểm nhấn cam; chữ không đè chỗ rối của ảnh; soát chính tả từng chữ; hotline / giá / ngày đúng. Lỗi thì sửa, tối đa 2 vòng.

## Bước 5: giao

- Báo người dùng: đường dẫn PNG (+ PDF khi in) của từng hướng, mỗi hướng 1 dòng ý tưởng, hướng em chọn + vì sao, chỗ nào là giả định (giá, ngày, ảnh club nào).
- Bật trang sửa tay cho hướng em chọn: `node "<CC>/sua.mjs" "<thư mục hướng>"` chạy nền (tự mở trình duyệt ở http://127.0.0.1:5293). Mỗi lúc 1 thiết kế: bật hướng khác thì tắt cái cũ trước.
- Trên trang: bấm chọn chữ / ảnh, bấm đúp gõ sửa, bôi đen rồi bấm màu, kéo dời, chữ to / nhỏ, đổi ảnh, "Lưu + xem", "Xuất file" (ra thư mục `Downloads/KOI-thiet-ke`). Mỗi lần lưu giữ bản cũ ở `.ban-cu/`.

## Khổ hay dùng

| Nơi dùng | `kho` (px) | `in` | Ghi chú |
|---|---|---|---|
| Bài Facebook / Instagram dọc | 1080x1350 | | khổ mặc định |
| Bài vuông | 1080x1080 | | |
| Story / ảnh bìa reel | 1080x1920 | | chừa 250px trên + 300px dưới cho chữ của Facebook / TikTok |
| Ảnh bìa fanpage | 1640x624 | | điện thoại cắt 2 bên, chữ để giữa trong 1200px |
| Tờ rơi A5 | 559x794 | 3.125 | ra 300 dpi + PDF |
| Poster A4 / A3 | 794x1123 / 1123x1587 | 3.125 | ra 300 dpi + PDF |
| Standee 60x160 cm | 2268x6047 | 1.5 | xem từ xa, ~144 dpi đủ |
| Khổ khác | hỏi kích thước thật (cm) | | 1 cm = 37,8 px |

In ấn: chữ cách mép ít nhất 5 mm (19 px); nhà in cần chừa lề xén thì hỏi số mm rồi nới khổ.
