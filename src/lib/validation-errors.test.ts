import { describe, it, expect } from "vitest";
import { z } from "zod";
import { registerSchema, zodFieldErrors } from "./validation";

describe("zodFieldErrors", () => {
  it("gom lỗi theo từng trường", () => {
    const r = registerSchema.safeParse({ email: "abc", password: "1", fullName: "" });
    expect(r.success).toBe(false);
    if (!r.success) {
      const errors = zodFieldErrors(r.error);
      expect(Object.keys(errors).sort()).toEqual(["email", "fullName", "password"]);
    }
  });

  it("dùng khóa 'form' khi lỗi không thuộc trường nào", () => {
    const schema = z.object({}).refine(() => false, "Lỗi chung");
    const r = schema.safeParse({});
    expect(r.success).toBe(false);
    if (!r.success) expect(zodFieldErrors(r.error)).toEqual({ form: "Lỗi chung" });
  });

  it("chỉ giữ thông báo đầu tiên của mỗi trường", () => {
    const schema = z.object({ code: z.string().min(5, "Quá ngắn").regex(/^\d+$/, "Chỉ gồm số") });
    const r = schema.safeParse({ code: "ab" });
    expect(r.success).toBe(false);
    if (!r.success) expect(zodFieldErrors(r.error).code).toBe("Quá ngắn");
  });
});
