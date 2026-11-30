import { describe, it, expect } from "vitest";
import { formatVNDFull } from "./types";

describe("formatVNDFull", () => {
  it("ngăn cách hàng nghìn bằng dấu chấm và thêm ký hiệu đ", () => {
    expect(formatVNDFull(85_000)).toBe("85.000 đ");
  });
  it("định dạng số lớn", () => {
    expect(formatVNDFull(1_234_567)).toBe("1.234.567 đ");
  });
  it("định dạng số 0", () => {
    expect(formatVNDFull(0)).toBe("0 đ");
  });
});
