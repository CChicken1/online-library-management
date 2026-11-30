import { describe, it, expect } from "vitest";
import { daysLeft } from "./types";

describe("daysLeft", () => {
  it("trả số ngày còn lại khi chưa đến hạn", () => {
    expect(daysLeft("2026-11-20", "2026-11-15")).toBe(5);
  });
  it("trả 0 vào đúng ngày đến hạn", () => {
    expect(daysLeft("2026-11-15", "2026-11-15")).toBe(0);
  });
  it("trả số âm khi đã quá hạn", () => {
    expect(daysLeft("2026-11-10", "2026-11-15")).toBe(-5);
  });
});
