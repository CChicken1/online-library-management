# Vai trò và quyền hạn

## Hiện tại
- Mọi bảng bật RLS; chỉ tài khoản có `role = librarian` (trong
  `auth.users.raw_app_meta_data`) truy cập được dữ liệu.
- Tài khoản mới đăng ký chưa có quyền cho tới khi được cấp bằng
  `supabase/promote-librarian.sql`.

## Đề xuất (chờ nhóm thống nhất)
| Vai trò | Quyền |
|---|---|
| reader | Xem danh mục sách, xem thông tin mượn của mình |
| librarian | Mượn, trả, quản lý sách và hội viên, xem báo cáo |
| admin | Mọi quyền của librarian và quản lý tài khoản |
