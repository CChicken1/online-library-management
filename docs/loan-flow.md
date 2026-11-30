# Luồng cho mượn sách

Hàm `issueLoan` kiểm tra lần lượt trước khi ghi phiếu mượn:

```mermaid
flowchart TD
  A[Thủ thư chọn độc giả và sách] --> B{Thẻ còn hạn?}
  B -- Không --> X[Từ chối: thẻ hết hạn]
  B -- Có --> C{Chưa vượt hạn mức mượn?}
  C -- Không --> X2[Từ chối: vượt hạn mức]
  C -- Có --> D{Có bản vật lý còn trong kệ?}
  D -- Không --> X3[Từ chối: hết bản]
  D -- Có --> E{Có sách trễ hạn chưa thu phí?}
  E -- Có --> X4[Từ chối: còn nợ phí]
  E -- Không --> F[Ghi phiếu mượn]
  F --> G[revalidatePath cập nhật giao diện]
```

Ràng buộc ở database: mỗi bản vật lý chỉ nằm trong một phiếu chưa trả
(unique partial trên `loans(copy_id)` khi `returned_on is null`).
