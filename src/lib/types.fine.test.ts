import { describe, it, expect } from "vitest";
import { computeFine } from "./types";

describe("computeFine", () => {
  it("nhân số ngày trễ với đơn giá mỗi ngày", () => {
    expect(computeFine(3, 2000)).toBe(6000);
  });
  it("không phạt khi không trễ", () => {
    expect(computeFine(0, 2000)).toBe(0);
  });
  it("không phạt khi số ngày trễ âm", () => {
    expect(computeFine(-2, 2000)).toBe(0);
  });
  it("đơn giá 0 thì phí bằng 0", () => {
    expect(computeFine(5, 0)).toBe(0);
  });
});
