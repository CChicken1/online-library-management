# Luồng xác thực

## Đăng nhập, đăng ký
Biểu mẫu gọi `signInAction` hoặc `signUpAction`. Cả hai kiểm tra dữ liệu bằng
`loginSchema` hoặc `registerSchema` trong `src/lib/validation.ts`, lỗi trả về theo
từng ô qua `fieldErrors`.

## Quên và đặt lại mật khẩu

```mermaid
sequenceDiagram
  participant U as Người dùng
  participant F as /forgot-password
  participant S as Supabase Auth
  participant C as /auth/callback
  participant R as /reset-password
  U->>F: Nhập email
  F->>S: resetPasswordForEmail
  S-->>U: Gửi email chứa liên kết
  U->>C: Mở liên kết (kèm code)
  C->>S: exchangeCodeForSession
  C-->>R: Chuyển hướng
  U->>R: Nhập mật khẩu mới
  R->>S: updateUser
  R-->>U: Chuyển về trang chủ
```

## Route công khai
`src/proxy.ts` cho phép `/login`, `/join`, `/forgot-password`, `/auth/*` khi chưa
đăng nhập. `/reset-password` cần phiên đăng nhập do `/auth/callback` tạo ra.

## Cấu hình Supabase
Authentication → URL Configuration: Site URL và Redirect URLs phải chứa
`http://localhost:3000/**` (và địa chỉ triển khai thật).
