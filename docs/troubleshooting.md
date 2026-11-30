# Xử lý lỗi thường gặp

## Cảnh báo hydration mismatch với thuộc tính `data-kantu`
Do extension trình duyệt (Kantu/UI.Vision) chèn thuộc tính vào thẻ `<html>`.
Không phải lỗi code. Thử bằng cửa sổ ẩn danh hoặc tắt extension.

## Next.js báo "ignored package-lock.json"
Có file `package-lock.json` thừa ở thư mục cha. Xóa file đó hoặc đặt
`turbopack.root` trong `next.config.ts`.

## Cảnh báo Node.js 20 deprecated
`@supabase/supabase-js` khuyến nghị Node 22 trở lên. Dùng `nvm use` (repo có `.nvmrc`).

## Gõ lệnh khi `npm run dev` đang chạy
Terminal đang bị dev server chiếm. Nhấn Ctrl+C để dừng trước khi chạy lệnh khác.

## Email đặt lại mật khẩu không tới
- Kiểm tra thư mục spam.
- Supabase giới hạn số email mỗi giờ khi dùng dịch vụ mặc định.
- Redirect URLs trong Supabase phải có `http://localhost:3000/**`.
- Mở liên kết trong email bằng cùng trình duyệt đã yêu cầu đặt lại.
