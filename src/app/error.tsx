"use client";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="auth">
      <div className="auth-card">
        <div className="wordmark dark">
          Sổ <b>Mượn</b>
        </div>
        <p className="auth-sub">Đã xảy ra lỗi khi tải trang.</p>
        <p className="form-error" role="alert">
          {error.message || "Lỗi không xác định."}
        </p>
        <button className="btn btn-block" type="button" onClick={reset}>
          Thử lại
        </button>
      </div>
    </main>
  );
}
