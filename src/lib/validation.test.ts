import { describe, it, expect } from "vitest";
import { loginSchema, registerSchema, zodFieldErrors } from "./validation";

describe("loginSchema", () => {
  it("chấp nhận email và mật khẩu hợp lệ", () => {
    expect(loginSchema.safeParse({ email: "a@b.vn", password: "x" }).success).toBe(true);
  });
  it("từ chối email sai định dạng", () => {
    expect(loginSchema.safeParse({ email: "abc", password: "x" }).success).toBe(false);
  });
});

describe("registerSchema", () => {
  it("từ chối mật khẩu dưới 8 ký tự", () => {
    const r = registerSchema.safeParse({ email: "a@b.vn", password: "1234567", fullName: "An" });
    expect(r.success).toBe(false);
    if (!r.success) expect(zodFieldErrors(r.error).password).toMatch(/8 ký tự/);
  });
  it("cắt khoảng trắng ở họ tên", () => {
    const r = registerSchema.safeParse({ email: "a@b.vn", password: "12345678", fullName: "  An  " });
    expect(r.success && r.data.fullName).toBe("An");
  });
});
