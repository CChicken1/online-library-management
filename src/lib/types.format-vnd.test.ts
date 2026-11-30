import { describe, it, expect } from "vitest";
import { formatVND } from "./types";

describe("formatVND", () => {
  it("rút gọn hàng triệu thành 'tr'", () => {
    expect(formatVND(12_400_000)).toBe("12,4tr");
  });
  it("bỏ phần thập phân khi tròn triệu", () => {
    expect(formatVND(1_000_000)).toBe("1tr");
  });
  it("rút gọn hàng nghìn thành 'ng'", () => {
    expect(formatVND(85_000)).toBe("85ng");
  });
  it("làm tròn hàng nghìn", () => {
    expect(formatVND(1_500)).toBe("2ng");
  });
  it("giữ nguyên số dưới 1000", () => {
    expect(formatVND(500)).toBe("500");
  });
});
