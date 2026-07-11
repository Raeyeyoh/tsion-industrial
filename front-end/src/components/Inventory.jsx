import { useEffect, useState } from "react";
import { toEthiopian } from "ethiopian-date";

export default function Inventory() {
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadInventory = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/raw-materials", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      const data = await response.json();
      setMaterials(data);
    } catch {
      setError("Unable to load inventory.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInventory();
    const interval = setInterval(loadInventory, 5000);

    return () => clearInterval(interval);
  }, []);

  const ethDate = (iso) => {
    try {
      const d = new Date(iso);
      const [y, m, day] = toEthiopian(
        d.getFullYear(),
        d.getMonth() + 1,
        d.getDate(),
      );
      return `${day}/${m}/${y} EC`;
    } catch {
      return "—";
    }
  };

  return (
    <div className="card">
      {error && <div className="login-error">⚠ {error}</div>}

      <div className="card-header">
        <span className="card-title">Raw Materials Inventory</span>
        <span className="badge badge-blue">{materials.length} items</span>
      </div>

      {loading ? (
        <div
          style={{
            padding: "40px 20px",
            textAlign: "center",
            color: "var(--text-muted)",
            fontSize: 13,
          }}
        >
          Loading inventory…
        </div>
      ) : materials.length === 0 ? (
        <div
          style={{
            padding: "40px 20px",
            textAlign: "center",
            color: "var(--text-muted)",
            fontSize: 13,
          }}
        >
          No materials in stock
        </div>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Material Name</th>
                <th>Quantity</th>
                <th>Unit</th>
                <th>Gregorian Date</th>
                <th>Ethiopian Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {materials.map((m, i) => {
                const qty = Number(m.quantity);
                const statusClass =
                  qty > 50
                    ? "badge-green"
                    : qty > 10
                      ? "badge-amber"
                      : "badge-red";
                const statusLabel =
                  qty > 50 ? "In Stock" : qty > 10 ? "Low" : "Critical";
                return (
                  <tr key={m.id}>
                    <td className="mono">{String(i + 1).padStart(2, "0")}</td>
                    <td style={{ fontWeight: 600 }}>{m.name}</td>
                    <td className="mono">{qty.toLocaleString()}</td>
                    <td>
                      <span className="badge badge-gray">{m.unit}</span>
                    </td>
                    <td className="mono">
                      {m.created_at?.slice(0, 10) || "—"}
                    </td>
                    <td className="mono" style={{ fontSize: 11 }}>
                      {m.created_at ? ethDate(m.created_at) : "—"}
                    </td>
                    <td>
                      <span className={`badge ${statusClass}`}>
                        {statusLabel}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
