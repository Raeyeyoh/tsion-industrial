// src/components/Layout.jsx
import LogoutButton from "./LogoutButton";
export default function Layout({ role, title, badge, nav, children }) {
  const initials =
    role
      ?.split("_")
      .map((w) => w[0])
      .join("")
      .slice(0, 2) || "U";
  const roleLabel = role?.replace(/_/g, " ") || "User";

  return (
    <div className="app-shell">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="wordmark">TsionIndustial</div>
          <div className="sub">Management System</div>
        </div>

        <nav className="sidebar-nav">{nav}</nav>

        <div className="sidebar-footer">
          <div className="user-pill">
            <div className="user-avatar">{initials}</div>
            <div className="user-info">
              <div className="name">{roleLabel}</div>
              <div className="role">Active session</div>
            </div>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <LogoutButton />
        </div>
      </aside>

      {/* MAIN */}
      <div className="main-content">
        <header className="topbar">
          <div className="topbar-title">{title}</div>
          {badge && <span className="topbar-badge">{badge}</span>}
        </header>
        <main className="page-content">{children}</main>
      </div>
    </div>
  );
}
