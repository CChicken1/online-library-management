import { describe, it, expect } from "vitest";
import { isMembershipValid } from "./types";

describe("isMembershipValid", () => {
  it("còn hiệu lực khi hạn thẻ ở tương lai", () => {
    expect(isMembershipValid("2027-01-01", "2026-11-15")).toBe(true);
  });
  it("còn hiệu lực đúng ngày hết hạn", () => {
    expect(isMembershipValid("2026-11-15", "2026-11-15")).toBe(true);
  });
  it("hết hiệu lực khi hạn thẻ đã qua", () => {
    expect(isMembershipValid("2026-11-14", "2026-11-15")).toBe(false);
  });
});
