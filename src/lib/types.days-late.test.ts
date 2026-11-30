import { describe, it, expect } from "vitest";
import { daysLate } from "./types";

describe("daysLate", () => {
  it("trả 0 khi chưa quá hạn", () => {
    expect(daysLate("2026-11-20", "2026-11-15")).toBe(0);
  });
  it("trả 0 vào đúng ngày đến hạn", () => {
    expect(daysLate("2026-11-15", "2026-11-15")).toBe(0);
  });
  it("đếm số ngày trễ", () => {
    expect(daysLate("2026-11-10", "2026-11-15")).toBe(5);
  });
  it("đếm đúng khi qua tháng", () => {
    expect(daysLate("2026-11-28", "2026-12-02")).toBe(4);
  });
});
