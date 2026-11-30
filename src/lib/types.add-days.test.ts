import { describe, it, expect } from "vitest";
import { addDays } from "./types";

describe("addDays", () => {
  it("cộng ngày trong cùng tháng", () => {
    expect(addDays("2026-11-15", 14)).toBe("2026-11-29");
  });
  it("sang tháng mới", () => {
    expect(addDays("2026-11-30", 1)).toBe("2026-12-01");
  });
  it("sang năm mới", () => {
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
  });
  it("xử lý năm nhuận", () => {
    expect(addDays("2028-02-28", 1)).toBe("2028-02-29");
  });
  it("hỗ trợ số ngày âm", () => {
    expect(addDays("2026-03-01", -1)).toBe("2026-02-28");
  });
  it("cộng 0 ngày giữ nguyên", () => {
    expect(addDays("2026-11-15", 0)).toBe("2026-11-15");
  });
});
