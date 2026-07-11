// src/pages/Finance.jsx
import { useEffect, useState } from "react";
import Layout from "../components/Layout";

const NavItems = ({ tab, setTab }) => (
  <>
    <div className="nav-section">Finance</div>
    <div
      className={`nav-item ${tab === "status" ? "active" : ""}`}
      onClick={() => setTab("status")}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
      <span>Machine Status</span>
    </div>
    <div
      className={`nav-item ${tab === "report" ? "active" : ""}`}
      onClick={() => setTab("report")}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
      </svg>
      <span>Reports</span>
    </div>
  </>
);

export default function Finance() {
  const [machines, setMachines] = useState([]);
  const [selectedMachine, setSelectedMachine] = useState(null);
  const [parts, setParts] = useState([]);
  const [selectedPart, setSelectedPart] = useState(null);
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState("status");

  useEffect(() => {
    fetch("http://localhost:5000/api/admin/machines", {
      headers: {
        Authorization: localStorage.getItem("token"),
      },
    })
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setMachines(data);
        } else {
          console.error(data);
          setMachines([]);
        }
      })
      .catch(console.error);
  }, []);

  useEffect(() => {
    if (!selectedMachine) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true);
    setParts([]);
    setSelectedPart(null);
    fetch(
      `http://localhost:5000/api/finance/machine-status/${selectedMachine.id}`,
      {
        headers: {
          Authorization: localStorage.getItem("token"),
        },
      },
    )
      .then((r) => r.json())
      .then(setParts)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [selectedMachine]);

  const okCount = parts.filter(
    (p) => Number(p.available_quantity) >= Number(p.quantity_required),
  ).length;
  const lowCount = parts.length - okCount;

  return (
    <Layout
      role="FINANCE"
      title="Finance"
      badge="Machine Status"
      nav={<NavItems tab={tab} setTab={setTab} />}
    >
      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card c-blue">
          <div className="stat-label">Machines</div>
          <div className="stat-value">{machines.length || "—"}</div>
          <div className="stat-sub">registered</div>
        </div>
        <div className="stat-card c-green">
          <div className="stat-label">Parts OK</div>
          <div className="stat-value">{selectedMachine ? okCount : "—"}</div>
          <div className="stat-sub">sufficient stock</div>
        </div>
        <div className="stat-card c-red">
          <div className="stat-label">Parts Low</div>
          <div className="stat-value">{selectedMachine ? lowCount : "—"}</div>
          <div className="stat-sub">need restocking</div>
        </div>
      </div>

      {/* Machine selector */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          background: "var(--bg-card)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius-lg)",
          padding: "14px 20px",
          marginBottom: 22,
        }}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--text-muted)"
          strokeWidth="2"
        >
          <rect x="3" y="3" width="7" height="7" />
          <rect x="14" y="3" width="7" height="7" />
          <rect x="3" y="14" width="7" height="7" />
          <rect x="14" y="14" width="7" height="7" />
        </svg>
        <label style={{ whiteSpace: "nowrap" }}>Select Machine</label>
        <select
          style={{ flex: 1 }}
          onChange={(e) => {
            const m = machines.find((m) => m.id == e.target.value);
            setSelectedMachine(m || null);
          }}
        >
          <option value="">Choose a machine to inspect…</option>
          {machines.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name}
            </option>
          ))}
        </select>
      </div>

      {selectedMachine && (
        <div className="two-col-3">
          {/* Left: machine image + parts grid */}
          <div>
            {selectedMachine.image_url && (
              <div
                className="machine-img-wrap"
                style={{ marginBottom: 20, height: 180 }}
              >
                <img
                  src={selectedMachine.image_url}
                  alt={selectedMachine.name}
                />
              </div>
            )}

            <div className="section-header">
              <h2 className="section-title">Part Status</h2>
              {loading && (
                <span style={{ fontSize: 11, color: "var(--text-muted)" }}>
                  Loading…
                </span>
              )}
            </div>

            {!loading && parts.length === 0 && (
              <div
                style={{
                  color: "var(--text-muted)",
                  fontSize: 13,
                  padding: "20px 0",
                }}
              >
                No parts configured for this machine.
              </div>
            )}

            <div className="part-grid">
              {parts.map((part) => {
                const ok =
                  Number(part.available_quantity) >=
                  Number(part.quantity_required);
                return (
                  <div
                    key={part.id}
                    className={`part-card ${ok ? "ok" : "low"} ${selectedPart?.id === part.id ? "selected" : ""}`}
                    onClick={() =>
                      setSelectedPart(
                        selectedPart?.id === part.id ? null : part,
                      )
                    }
                  >
                    <div className={`part-dot ${ok ? "ok" : "low"}`} />
                    <div className="part-name">{part.part_name}</div>
                    <div className="part-meta">
                      {Number(part.available_quantity || 0).toLocaleString()} /{" "}
                      {Number(part.quantity_required).toLocaleString()} units
                    </div>
                    <div style={{ marginTop: 8 }}>
                      <span
                        className={`badge ${ok ? "badge-green" : "badge-red"}`}
                      >
                        {ok ? "Available" : "Short"}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: detail panel */}
          <div>
            {selectedPart ? (
              <div
                className="detail-panel"
                style={{ position: "sticky", top: 74 }}
              >
                <h3>{selectedPart.part_name}</h3>
                <div className="detail-row">
                  <span className="dk">Required Qty</span>
                  <span className="dv">
                    {Number(selectedPart.quantity_required).toLocaleString()}
                  </span>
                </div>
                <div className="detail-row">
                  <span className="dk">Available Qty</span>
                  <span
                    className={`dv ${Number(selectedPart.available_quantity || 0) >= Number(selectedPart.quantity_required) ? "ok" : "missing"}`}
                  >
                    {Number(
                      selectedPart.available_quantity || 0,
                    ).toLocaleString()}
                  </span>
                </div>
                {Number(selectedPart.available_quantity || 0) <
                  Number(selectedPart.quantity_required) && (
                  <div className="detail-row">
                    <span className="dk">Deficit</span>
                    <span className="dv missing">
                      −
                      {(
                        Number(selectedPart.quantity_required) -
                        Number(selectedPart.available_quantity || 0)
                      ).toLocaleString()}
                    </span>
                  </div>
                )}
                <div style={{ marginTop: 16 }}>
                  <span
                    className={`badge ${Number(selectedPart.available_quantity || 0) >= Number(selectedPart.quantity_required) ? "badge-green" : "badge-red"}`}
                  >
                    {Number(selectedPart.available_quantity || 0) >=
                    Number(selectedPart.quantity_required)
                      ? "✓ Sufficient Stock"
                      : "⚠ Restock Required"}
                  </span>
                </div>
              </div>
            ) : (
              <div
                style={{
                  background: "var(--bg-card)",
                  border: "1px dashed var(--border)",
                  borderRadius: "var(--radius-lg)",
                  padding: "40px 24px",
                  textAlign: "center",
                  color: "var(--text-muted)",
                  fontSize: 13,
                }}
              >
                <div style={{ fontSize: 28, marginBottom: 10, opacity: 0.4 }}>
                  ◈
                </div>
                Select a part to view details
              </div>
            )}
          </div>
        </div>
      )}
    </Layout>
  );
}
