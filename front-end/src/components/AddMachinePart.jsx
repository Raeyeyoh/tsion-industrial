// src/components/AddMachinePart.jsx
import { useState } from "react";

export default function AddMachinePart({ machine, onPartCreated }) {
  const [form, setForm] = useState({
    part_name: "",
  });

  const [loading, setLoading] = useState(false);
  const [parts, setParts] = useState([]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const res = await fetch(
        `http://localhost:5000/api/admin/machine-parts/${machine.id}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({
            part_name: form.part_name,
          }),
        },
      );

      const newPart = await res.json();

      setParts((prev) => [...prev, newPart]);

      onPartCreated(newPart);

      setForm({
        part_name: "",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <div className="card-header">
        <span className="card-title">Step 2 — Create Parts</span>

        <span className="badge badge-amber">{machine.name}</span>
      </div>

      <div className="card-body">
        <form
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 16,
            marginBottom: parts.length ? 24 : 0,
          }}
        >
          <div className="form-group">
            <label>Part Name</label>

            <input
              name="part_name"
              placeholder="e.g. Motor"
              value={form.part_name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-actions">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? "Creating..." : "+ Create Part"}
            </button>
          </div>
        </form>

        {parts.length > 0 && (
          <>
            <div className="divider" />

            <div
              style={{
                fontSize: 11,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "var(--text-muted)",
                marginBottom: 12,
              }}
            >
              Parts Created
            </div>

            <table className="data-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Part Name</th>
                </tr>
              </thead>

              <tbody>
                {parts.map((p, i) => (
                  <tr
                    key={p.id}
                    onClick={() => onPartCreated(p)}
                    style={{ cursor: "pointer" }}
                  >
                    <td className="mono">{String(i + 1).padStart(2, "0")}</td>

                    <td style={{ fontWeight: 600 }}>{p.part_name}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}
      </div>
    </div>
  );
}
