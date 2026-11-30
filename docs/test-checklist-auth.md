# Danh sách kiểm thử thủ công: xác thực (WBS 1.1)

## Đăng ký (/join)
- [ ] Để trống họ tên: hiện lỗi dưới ô họ tên
- [ ] Email sai định dạng (ví dụ `abc`): hiện lỗi dưới ô email
- [ ] Mật khẩu dưới 8 ký tự: hiện lỗi dưới ô mật khẩu
- [ ] Email đã đăng ký: hiện "Email này đã được đăng ký."
- [ ] Dữ liệu hợp lệ: tạo được tài khoản và chuyển về trang chủ

## Đăng nhập (/login)
- [ ] Để trống ô: hiện lỗi dưới từng ô
- [ ] Sai mật khẩu: hiện "Email hoặc mật khẩu không đúng."
- [ ] Đúng thông tin: chuyển về bàn làm việc
- [ ] Có liên kết "Quên mật khẩu?"

## Quên mật khẩu (/forgot-password)
- [ ] Email sai định dạng: hiện lỗi
- [ ] Email hợp lệ: hiện thông báo đã gửi (không tiết lộ email có tồn tại hay không)
- [ ] Email nhận được, bấm liên kết trong cùng trình duyệt: vào /reset-password

## Đặt mật khẩu mới (/reset-password)
- [ ] Hai mật khẩu khác nhau: hiện "Hai mật khẩu không khớp."
- [ ] Mật khẩu dưới 8 ký tự: hiện lỗi
- [ ] Đổi thành công: chuyển về trang chủ, đăng nhập lại được bằng mật khẩu mới
- [ ] Gõ trực tiếp /reset-password khi chưa đăng nhập: bị chuyển về /login

## Bảo vệ route
- [ ] Chưa đăng nhập, mở /books: bị chuyển về /login
- [ ] /login, /join, /forgot-password truy cập được khi chưa đăng nhập
