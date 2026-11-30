import { describe, it, expect } from "vitest";
import { remainingQuota, type Member } from "./types";

const member = (maxBooks: number) => ({ maxBooks }) as Member;

describe("remainingQuota", () => {
  it("trả số sách còn được mượn", () => {
    expect(remainingQuota(member(5), 2)).toBe(3);
  });
  it("trả 0 khi đã mượn đủ", () => {
    expect(remainingQuota(member(5), 5)).toBe(0);
  });
  it("không trả số âm khi mượn vượt hạn mức", () => {
    expect(remainingQuota(member(3), 4)).toBe(0);
  });
  it("hạn mức 0 thì không được mượn", () => {
    expect(remainingQuota(member(0), 0)).toBe(0);
  });
});
