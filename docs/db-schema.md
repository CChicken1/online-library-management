# Lược đồ cơ sở dữ liệu

Nguồn chính xác: `supabase/migrations/202611150001_init_library.sql`.

| Bảng | Vai trò |
|---|---|
| `members` | Hồ sơ thẻ đọc |
| `books` | Đầu sách |
| `book_copies` | Bản vật lý, mỗi dòng một cuốn |
| `loans` | Phiếu mượn |
| `reservations` | Đặt trước |
| `fines` | Phí trễ hạn |
| `audit_log` | Nhật ký thao tác |
| `library_settings` | Cấu hình một dòng: số ngày mượn, đơn giá phí |

View `book_stock` gộp số bản tổng và số bản sẵn có.

## Ràng buộc quan trọng
- Unique partial trên `loans(copy_id)` khi `returned_on is null`: một bản vật lý không
  thể nằm trong hai phiếu chưa trả.
- `library_settings` chỉ có một dòng.
- Mọi bảng bật RLS, chính sách dùng hàm `is_librarian()`.

## Quan hệ chính
```mermaid
erDiagram
  books ||--o{ book_copies : "có"
  book_copies ||--o{ loans : "được mượn trong"
  members ||--o{ loans : "mượn"
  books ||--o{ reservations : "được đặt"
  members ||--o{ reservations : "đặt"
```
