# KOI Design: plugin Claude Code

Thiết kế poster, banner, bài đăng, story, standee, tờ rơi đúng nhận diện KOI Fitness & Wellness, ngay trong Claude Code.

## Cài (1 lần)

Trong Claude Code gõ lần lượt:

```
/plugin marketplace add KOI-FITNESS/koi-design-plugin
```

```
/plugin install koi-design@koi
```

Máy cần Node 18 trở lên (https://nodejs.org). Lần dùng đầu, Claude tự tải bộ dựng ảnh (~150 MB).

## Dùng

Gõ `design` kèm việc cần làm, ví dụ:

- `design poster tập thử Sunny Plaza, đăng Facebook`
- `design standee 60x160 khai trương club mới`

Claude hỏi vài câu còn thiếu, làm 2-3 hướng ra ảnh, rồi mở trang sửa tay để chỉnh chữ, kéo vị trí, đổi ảnh và xuất file (vào `Downloads/KOI-thiet-ke`).

Giá, gói, khuyến mãi được tra qua connector KOI, nên nối connector KOI vào Claude trước.

## Cập nhật

```
/plugin marketplace update koi
```
