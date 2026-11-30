import { describe, it, expect } from "vitest";
import { loginSchema } from "./validation";

describe("loginSchema (trường hợp biên)", () => {
  it("từ chối mật khẩu rỗng", () => {
    expect(loginSchema.safeParse({ email: "a@b.vn", password: "" }).success).toBe(false);
  });
  it("chấp nhận mật khẩu ngắn khi đăng nhập (chỉ cần khác rỗng)", () => {
    expect(loginSchema.safeParse({ email: "a@b.vn", password: "1" }).success).toBe(true);
  });
  it("từ chối thiếu email", () => {
    expect(loginSchema.safeParse({ password: "x" }).success).toBe(false);
  });
  it("cắt khoảng trắng quanh email", () => {
    const r = loginSchema.safeParse({ email: " a@b.vn ", password: "x" });
    expect(r.success && r.data.email).toBe("a@b.vn");
  });
});
