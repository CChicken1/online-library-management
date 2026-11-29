"use client";

import { useActionState } from "react";
import Link from "next/link";
import { useFormStatus } from "react-dom";
import { requestPasswordResetAction } from "@/app/actions";
import { EMPTY_RESULT, hasError, isSuccess } from "@/lib/action-result";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button className="btn btn-block" type="submit" disabled={pending}>
      {pending ? "Đang gửi" : "Gửi liên kết đặt lại"}
    </button>
  );
}

export default function ForgotPasswordPage() {
  const [state, formAction] = useActionState(requestPasswordResetAction, EMPTY_RESULT);

  return (
    <main className="auth">
      <div className="auth-card">
        <div className="wordmark dark">
          Sổ <b>Mượn</b>
        </div>
        <p className="auth-sub">Nhập email để nhận liên kết đặt lại mật khẩu</p>

        <form action={formAction}>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" autoComplete="email" required />
            {state?.fieldErrors?.email ? (
              <span className="hint is-error">{state.fieldErrors.email}</span>
            ) : null}
          </div>

          {hasError(state) ? (
            <p className="form-error" role="alert">{state.message}</p>
          ) : null}
          {isSuccess(state) ? <p className="hint">{state.message}</p> : null}

          <SubmitButton />
        </form>

        <p className="auth-alt">
          <Link href="/login">Quay lại đăng nhập</Link>
        </p>
      </div>
    </main>
  );
}
