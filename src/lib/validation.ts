import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().trim().email("Email không hợp lệ."),
  password: z.string().min(1, "Nhập mật khẩu."),
});

export const registerSchema = loginSchema.extend({
  password: z.string().min(8, "Mật khẩu tối thiểu 8 ký tự."),
  fullName: z.string().trim().min(2, "Cần nhập họ tên."),
});

/** Đổi lỗi của zod thành dạng { tênTrường: thông báo } để khớp ActionResult.fieldErrors. */
export function zodFieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    out[key] ??= issue.message;
  }
  return out;
}
export const forgotSchema = z.object({
  email: z.string().trim().email("Email không hợp lệ."),
});

export const resetSchema = z
  .object({
    password: z.string().min(8, "Mật khẩu tối thiểu 8 ký tự."),
    confirm: z.string(),
  })
  .refine((v) => v.password === v.confirm, {
    path: ["confirm"],
    message: "Hai mật khẩu không khớp.",
  });