import Link from "next/link";

export default function NotFound() {
  return (
    <main className="auth">
      <div className="auth-card">
        <div className="wordmark dark">
          Sổ <b>Mượn</b>
        </div>
        <p className="auth-sub">Không tìm thấy trang bạn yêu cầu.</p>
        <Link className="btn btn-block" href="/">
          Về bàn làm việc
        </Link>
      </div>
    </main>
  );
}
