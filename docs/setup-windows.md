# Cài đặt trên Windows (Git Bash)

1. Cài Node.js 22, Git và VS Code.
2. Nhờ chủ repo mời làm collaborator, chấp nhận lời mời trên GitHub.
3. Cấu hình danh tính Git (email phải được thêm và xác minh trên GitHub):
   ```
   git config --global user.name "Họ Tên"
   git config --global user.email "email@example.com"
   ```
4. Clone và cài thư viện:
   ```
   git clone https://github.com/CChicken1/online-library-management.git
   cd online-library-management
   npm install
   cp .env.example .env.local
   ```
5. Điền `NEXT_PUBLIC_SUPABASE_URL` và `NEXT_PUBLIC_SUPABASE_ANON_KEY` vào `.env.local`.
6. Kiểm tra kết nối: `npm run check:supabase`
7. Chạy: `npm run dev`, mở http://localhost:3000

## Lưu ý
- Chỉ làm việc trong thư mục clone, không dùng thư mục giải nén từ file ZIP.
- Dừng dev server bằng Ctrl+C trước khi gõ lệnh git.
- Mở dự án bằng `code .` trong đúng thư mục clone.
