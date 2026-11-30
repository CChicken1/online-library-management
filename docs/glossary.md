# Bảng thuật ngữ

## Hội viên (`members`)
| Trường | Giá trị | Ý nghĩa |
|---|---|---|
| `tier` | Thường, Vàng, Đọc tại chỗ | Hạng thẻ |
| `status` | active, suspended | Thẻ hoạt động hoặc bị tạm khóa |
| `max_books` | số nguyên >= 0 | Số sách được mượn cùng lúc |
| `expires_on` | ngày | Hạn thẻ; `isMembershipValid` so với ngày hiện tại |

## Bản sao (`book_copies`)
| `condition` | Ý nghĩa |
|---|---|
| Tốt | Dùng bình thường |
| Khá | Còn dùng được |
| Hư cần sửa | Cần sửa chữa |
| Hư | Không cho mượn |

## Phiếu mượn (`loans`)
| Trạng thái | Ý nghĩa |
|---|---|
| borrowed | Đang mượn |
| returned | Đã trả |
| overdue | Quá hạn |

## Đặt trước (`reservations`)
| Trạng thái | Ý nghĩa |
|---|---|
| waiting | Đang chờ |
| ready | Sách đã sẵn sàng cho người đặt |
| picked_up | Đã nhận |
| cancelled | Đã hủy |

## Hàm thuần thường dùng (`src/lib/types.ts`)
- `daysLate(dueAt, today)`: số ngày trễ, tối thiểu 0
- `daysLeft(dueAt, today)`: số ngày còn lại, âm nếu quá hạn
- `computeFine(lateDays, finePerDay)`: tiền phạt, không bao giờ âm
- `remainingQuota(member, activeLoans)`: số sách còn được mượn
- `addDays(iso, days)`: cộng ngày vào chuỗi YYYY-MM-DD
