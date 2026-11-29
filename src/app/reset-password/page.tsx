"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { updatePasswordAction } from "@/app/actions";
import { EMPTY_RESULT, hasError } from "@/lib/action-result";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button className="btn btn-block" type="submit" disabled={pending}>
      {pending ? "Đang lưu" : "Đổi mật khẩu"}
    </button>
  );
}

export default function ResetPasswordPage() {
  const [state, formAction] = useActionState(updatePasswordAction, EMPTY_RESULT);

  return (
    <main className="auth">
      <div className="auth-card">
        <div className="wordmark dark">
          Sổ <b>Mượn</b>
        </div>
        <p className="auth-sub">Đặt mật khẩu mới</p>

        <form action={formAction}>
          <div className="field">
            <label htmlFor="password">Mật khẩu mới</label>
            <input id="password" name="password" type="password" autoComplete="new-password" required />
            {state?.fieldErrors?.password ? (
              <span className="hint is-error">{state.fieldErrors.password}</span>
            ) : null}
          </div>

          <div className="field">
            <label htmlFor="confirm">Nhập lại mật khẩu</label>
            <input id="confirm" name="confirm" type="password" autoComplete="new-password" required />
            {state?.fieldErrors?.confirm ? (
              <span className="hint is-error">{state.fieldErrors.confirm}</span>
            ) : null}
          </div>

          {hasError(state) ? (
            <p className="form-error" role="alert">{state.message}</p>
          ) : null}

          <SubmitButton />
        </form>
      </div>
    </main>
  );
}
