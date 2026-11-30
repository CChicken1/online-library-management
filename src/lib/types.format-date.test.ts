import { describe, it, expect } from "vitest";
import { formatDate, formatDateShort } from "./types";

describe("formatDate", () => {
  it("đổi sang dạng ngày/tháng/năm", () => {
    expect(formatDate("2026-11-15")).toBe("15/11/2026");
  });
  it("giữ số 0 đứng đầu", () => {
    expect(formatDate("2026-01-05")).toBe("05/01/2026");
  });
  it("bỏ phần giờ nếu là chuỗi ISO đầy đủ", () => {
    expect(formatDate("2026-11-15T10:30:00Z")).toBe("15/11/2026");
  });
});

describe("formatDateShort", () => {
  it("chỉ lấy ngày và tháng", () => {
    expect(formatDateShort("2026-11-15")).toBe("15/11");
  });
});
