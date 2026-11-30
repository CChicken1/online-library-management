# Quy trình làm việc với Git

1. Cập nhật main: `git checkout main && git pull`
2. Tạo nhánh theo mục WBS: `git checkout -b feat/1.2-catalog`
3. Làm từng việc nhỏ, mỗi việc một commit.
4. Trước khi đẩy: `npx tsc --noEmit` và `npm test`
5. Đẩy nhánh: `git push -u origin <tên nhánh>`
6. Mở Pull Request, điền mẫu PR, nhờ một thành viên xem.
7. Merge bằng **Create a merge commit** để giữ nguyên lịch sử commit.

## Quy ước đặt tên commit
`loại(phạm vi): mô tả ngắn`, với loại là `feat`, `fix`, `docs`, `test`, `refactor`, `chore`, `ci`.

## Tránh xung đột
- `actions.ts` và `lib/api.ts` là file dùng chung: sửa nhỏ, đẩy sớm, thông báo cho nhóm.
- Thêm tính năng mới ưu tiên tạo file mới thay vì dồn vào file cũ.
- Trước khi đẩy: `git pull --rebase origin main`.
