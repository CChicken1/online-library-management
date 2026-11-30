# Tiến độ theo WBS (đối chiếu với mã nguồn)

Cập nhật: 30/11/2026. Trạng thái dựa trên mã nguồn trong `main`.

| WBS | Nội dung | Trạng thái | Căn cứ |
|---|---|---|---|
| 1.1.1 | Đăng ký, đăng nhập | Xong | `signInAction`, `signUpAction`, kiểm tra bằng zod |
| 1.1.2 | Đặt lại mật khẩu | Xong | `/forgot-password`, `/auth/callback`, `/reset-password` |
| 1.1.3 | Phân quyền | Một phần | Chỉ có vai trò `librarian` (RLS `is_librarian()`) |
| 1.1.4 | Quản lý tài khoản (admin) | Chưa làm | |
| 1.2.1 | Thêm, sửa sách | Có hàm | `createBook`, `updateBook` trong `actions.ts` |
| 1.2.2 | Danh mục, tác giả, NXB | Chưa làm | `books` chỉ có cột chữ `author`, `subject`, `publisher` |
| 1.2.3 | Bản sao | Có hàm | `addBookCopies`, bảng `book_copies` |
| 1.3.1 | Hồ sơ độc giả | Có hàm | `createMember`, `updateMember` |
| 1.3.2, 1.3.3 | Thẻ và trạng thái | Xong phần lõi | `isMembershipValid`, `members.status` (active/suspended) |
| 1.3.4 | Lịch sử mượn | Cần kiểm tra | `members/[id]` |
| 1.4.1 | Lập phiếu mượn | Xong | `issueLoan`, `remainingQuota` |
| 1.4.2 | Trả sách, tính phí | Xong | `returnLoan`, `computeFine`, `daysLate` |
| 1.4.3 | Gia hạn | Có hàm | `renewLoan` (giới hạn lần gia hạn: cần kiểm tra) |
| 1.5 | Tìm kiếm, lọc | Cần kiểm tra | `books/page.tsx` |
| 1.6 | Thông báo | Chưa làm | Chỉ có `audit_log` |
| 1.7.1-1.7.3 | Báo cáo | Một phần | `reports/page.tsx` |
| 1.7.4 | Xuất báo cáo | Chưa làm | |

## Hạ tầng và chất lượng
- Kiểm thử đơn vị (vitest) cho `validation`, `action-result` và các hàm thuần trong `types`.
- CI chạy `tsc --noEmit` và `npm test` cho mỗi pull request.
