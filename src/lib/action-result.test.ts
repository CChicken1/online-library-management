import { describe, it, expect } from "vitest";
import { EMPTY_RESULT, hasError, isSuccess } from "./action-result";

describe("hasError", () => {
  it("không coi trạng thái ban đầu là lỗi", () => {
    expect(hasError(EMPTY_RESULT)).toBe(false);
  });
  it("coi ok=false kèm thông báo là lỗi", () => {
    expect(hasError({ ok: false, message: "Sai mật khẩu" })).toBe(true);
  });
  it("không coi thành công là lỗi", () => {
    expect(hasError({ ok: true, message: "Xong" })).toBe(false);
  });
  it("chấp nhận null và undefined", () => {
    expect(hasError(null)).toBe(false);
    expect(hasError(undefined)).toBe(false);
  });
});

describe("isSuccess", () => {
  it("đúng khi ok=true", () => {
    expect(isSuccess({ ok: true, message: "" })).toBe(true);
  });
  it("sai khi ok=false", () => {
    expect(isSuccess({ ok: false, message: "Lỗi" })).toBe(false);
  });
  it("sai với null", () => {
    expect(isSuccess(null)).toBe(false);
  });
});
