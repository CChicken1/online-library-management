import { describe, it, expect } from "vitest";
import { registerSchema } from "./validation";

const valid = { email: "a@b.vn", password: "12345678", fullName: "An" };

describe("registerSchema (trường hợp biên)", () => {
  it("chấp nhận mật khẩu đúng 8 ký tự", () => {
    expect(registerSchema.safeParse(valid).success).toBe(true);
  });
  it("từ chối họ tên chỉ có khoảng trắng", () => {
    expect(registerSchema.safeParse({ ...valid, fullName: "   " }).success).toBe(false);
  });
  it("từ chối họ tên 1 ký tự", () => {
    expect(registerSchema.safeParse({ ...valid, fullName: "A" }).success).toBe(false);
  });
  it("cắt khoảng trắng quanh email", () => {
    const r = registerSchema.safeParse({ ...valid, email: "  a@b.vn  " });
    expect(r.success && r.data.email).toBe("a@b.vn");
  });
  it("không cắt khoảng trắng trong mật khẩu", () => {
    const r = registerSchema.safeParse({ ...valid, password: " 1234567 " });
    expect(r.success && r.data.password).toBe(" 1234567 ");
  });
});
