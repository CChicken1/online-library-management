import { afterEach, describe, it, expect, vi } from "vitest";
import { todayISO } from "./types";

afterEach(() => {
  vi.useRealTimers();
});

describe("todayISO", () => {
  it("trả về đúng định dạng YYYY-MM-DD", () => {
    expect(todayISO()).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
  it("dùng ngày địa phương dù đã gần nửa đêm", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 10, 15, 23, 30));
    expect(todayISO()).toBe("2026-11-15");
  });
  it("dùng ngày địa phương dù mới qua nửa đêm", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 10, 16, 0, 15));
    expect(todayISO()).toBe("2026-11-16");
  });
});
