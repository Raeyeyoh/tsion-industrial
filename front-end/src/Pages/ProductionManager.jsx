// src/pages/ProductionManager.jsx
import { useState } from "react";
import Layout from "../components/Layout";
import Inventory from "../components/Inventory";
import Processing from "./Processing";

const NavItems = ({ tab, setTab }) => (
  <>
    <div className="nav-section">Production</div>
    <div
      className={`nav-item ${tab === "inventory" ? "active" : ""}`}
      onClick={() => setTab("inventory")}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
      <span>Inventory</span>
    </div>
    <div
      className={`nav-item ${tab === "process" ? "active" : ""}`}
      onClick={() => setTab("process")}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
      </svg>
      <span>Process Materials</span>
    </div>
  </>
);

export default function ProductionManager() {
  const [tab, setTab] = useState("inventory");

  return (
    <Layout
      role="PRODUCTION_MANAGER"
      title="Production Manager"
      badge="Operations"
      nav={<NavItems tab={tab} setTab={setTab} />}
    >
      {/* Tab switcher */}
      <div
        style={{
          display: "flex",
          gap: 2,
          background: "var(--bg-elevated)",
          borderRadius: "var(--radius)",
          padding: 3,
          marginBottom: 22,
          width: "fit-content",
        }}
      >
        {["inventory", "process"].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            style={{
              padding: "7px 18px",
              borderRadius: "var(--radius-sm)",
              border: "none",
              cursor: "pointer",
              background: tab === t ? "var(--bg-card)" : "transparent",
              color: tab === t ? "var(--text-primary)" : "var(--text-muted)",
              fontFamily: "var(--font-display)",
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              transition: "all 0.15s",
              borderTop:
                tab === t ? "1px solid var(--border)" : "1px solid transparent",
            }}
          >
            {t === "inventory" ? "Inventory" : "Process Materials"}
          </button>
        ))}
      </div>

      {tab === "inventory" ? (
        <>
          <div className="section-header">
            <h2 className="section-title">Raw Materials Inventory</h2>
          </div>
          <Inventory />
        </>
      ) : (
        <>
          <div className="section-header">
            <h2 className="section-title">Submit Processing Record</h2>
          </div>
          <Processing />
        </>
      )}
    </Layout>
  );
}
