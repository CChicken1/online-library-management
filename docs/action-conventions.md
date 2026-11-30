# Quy ước viết server action

Mọi action dùng với `useActionState` có dạng:

```ts
export async function xxxAction(
  _prev: ActionResult,
  formData: FormData,
): Promise<ActionResult>
```

## ActionResult
| Trường | Ý nghĩa |
|---|---|
| `ok` | Thao tác thành công hay không |
| `message` | Thông báo hiển thị cho người dùng |
| `fieldErrors` | Lỗi theo từng ô, khóa là tên trường |
| `id` | Mã bản ghi vừa tạo, dùng để chuyển hướng |

## Quy tắc
- Giá trị ban đầu của form là `EMPTY_RESULT`.
- Kiểm tra lỗi bằng `hasError(state)`, không so sánh `!state.ok` trực tiếp, vì trạng
  thái ban đầu cũng có `ok: false`.
- Kiểm tra dữ liệu đầu vào bằng schema zod, đổi lỗi sang `fieldErrors` bằng
  `zodFieldErrors(error)`.
- Sau khi ghi dữ liệu, gọi `revalidatePath` rồi `redirect` nếu cần.
- Không tiết lộ thông tin nhạy cảm trong thông báo (ví dụ email có tồn tại hay không).
