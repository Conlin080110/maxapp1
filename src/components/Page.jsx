import { useNavigate } from "react-router-dom";

export default function Page({ title, children, backTo = "/" }) {
  const nav = useNavigate();
  return (
    <div className="wrap">
      <header className="topbar">
        <button className="iconBtn" onClick={() => nav(backTo)} aria-label="back">
          <span aria-hidden>←</span>
        </button>
        <div className="topTitle">{title}</div>
        <div className="topSpacer" />
      </header>
      <main className="content">{children}</main>
    </div>
  );
}
