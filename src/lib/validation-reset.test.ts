import { describe, it, expect } from "vitest";
import { forgotSchema, resetSchema, zodFieldErrors } from "./validation";

describe("forgotSchema", () => {
  it("chấp nhận email hợp lệ", () => {
    expect(forgotSchema.safeParse({ email: "a@b.vn" }).success).toBe(true);
  });
  it("từ chối email sai định dạng", () => {
    expect(forgotSchema.safeParse({ email: "abc" }).success).toBe(false);
  });
});

describe("resetSchema", () => {
  it("chấp nhận hai mật khẩu giống nhau", () => {
    expect(resetSchema.safeParse({ password: "12345678", confirm: "12345678" }).success).toBe(true);
  });
  it("báo lỗi khi hai mật khẩu khác nhau", () => {
    const r = resetSchema.safeParse({ password: "12345678", confirm: "87654321" });
    expect(r.success).toBe(false);
    if (!r.success) expect(zodFieldErrors(r.error).confirm).toMatch(/không khớp/);
  });
  it("báo lỗi khi mật khẩu ngắn", () => {
    const r = resetSchema.safeParse({ password: "123", confirm: "123" });
    expect(r.success).toBe(false);
  });
});
