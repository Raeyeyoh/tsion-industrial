import { useEffect, useState } from "react";
import { toEthiopian } from "ethiopian-date";

export default function ProcessedInventory() {
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/processed-materials", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then(async (res) => {
        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.message || "Unable to load inventory.");
        }
        return res.json();
      })
      .then(setMaterials)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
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
      <div className="card-header">
        <span className="card-title">Processed Materials Inventory</span>
        <span className="badge badge-blue">{materials.length} items</span>
      </div>

      {error && <div className="login-error">⚠ {error}</div>}

      {loading ? (
        <div style={{ padding: 40, textAlign: "center" }}>
          Loading processed inventory...
        </div>
      ) : materials.length === 0 ? (
        <div style={{ padding: 40, textAlign: "center" }}>
          No processed materials found.
        </div>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Material</th>
                <th>Quantity</th>
                <th>Unit</th>
                <th>Processed Date</th>
                <th>Ethiopian Date</th>
              </tr>
            </thead>

            <tbody>
              {materials.map((m, i) => (
                <tr key={m.id}>
                  <td>{String(i + 1).padStart(2, "0")}</td>
                  <td>{m.name}</td>
                  <td>{Number(m.quantity).toLocaleString()}</td>
                  <td>
                    <span className="badge badge-gray">{m.unit}</span>
                  </td>
                  <td>{m.created_at?.slice(0, 10) || "—"}</td>
                  <td>{m.created_at ? ethDate(m.created_at) : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
