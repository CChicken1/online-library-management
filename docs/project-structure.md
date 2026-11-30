# Cấu trúc dự án

Ứng dụng Next.js (App Router) + Supabase cho thủ thư.

| Thư mục / file | Vai trò |
|---|---|
| `src/app/` | Các trang và server action |
| `src/app/actions.ts` | Server action: đăng nhập, đăng ký, mượn, trả, gia hạn, thẻ, phí |
| `src/components/` | Thành phần giao diện dùng chung |
| `src/lib/api.ts` | Toàn bộ truy vấn Supabase |
| `src/lib/types.ts` | Kiểu dữ liệu chung và hàm thuần khiết |
| `src/lib/action-result.ts` | Kiểu `ActionResult` và hàm `hasError`, `isSuccess` |
| `src/lib/validation.ts` | Schema zod kiểm tra dữ liệu biểu mẫu |
| `src/lib/supabase/` | Supabase client cho trình duyệt và máy chủ |
| `src/proxy.ts` | Bảo vệ route, làm mới phiên đăng nhập |
| `supabase/migrations/` | SQL schema và dữ liệu mẫu |
| `prototype/` | Bản HTML gốc, giữ làm tham chiếu thiết kế |

## Nguyên tắc phân lớp
- Giao diện chỉ gọi hàm trong `lib/api.ts` hoặc server action, không tự tạo truy vấn.
- Kiểm tra nghiệp vụ nằm ở server.
- Mọi thao tác ghi đi qua server action và gọi `revalidatePath`.
