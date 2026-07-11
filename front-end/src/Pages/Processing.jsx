// src/pages/Processing.jsx
import { useState, useEffect } from "react";

export default function Processing() {
  const [materials, setMaterials] = useState([]);
  const [form, setForm] = useState({
    raw_material_id: "",
    processed_material_name: "",
    quantity_used: "",
    quantity_produced: "",
    unit: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const loadMaterials = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/raw-materials", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      const data = await response.json();
      setMaterials(data);
    } catch (err) {
      console.error(err);
    }
  };
  useEffect(() => {
    loadMaterials();
  }, []);
  const selectedMat = materials.find(
    (m) => String(m.id) === String(form.raw_material_id),
  );

  const availableMaterials = materials.filter((m) => Number(m.quantity) > 0);
  const quantityTooHigh =
    selectedMat && Number(form.quantity_used) > Number(selectedMat.quantity);
  const handleChange = (e) => {
    setSuccess(false);
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setSuccess(false);
    setError("");

    try {
      const response = await fetch("http://localhost:5000/api/process", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(form),
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Processing failed.");
        return;
      }

      setSuccess(true);
      setForm({
        raw_material_id: "",
        processed_material_name: "",
        quantity_used: "",
        quantity_produced: "",
        unit: "",
      });
      await loadMaterials();
    } catch (err) {
      console.error(err);
      setError("Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card" style={{ marginTop: 24 }}>
      <div className="card-header">
        {error && <div className="login-error">⚠ {error}</div>}
        <span className="card-title">Process Materials</span>
        {success && <span className="badge badge-green">✓ Processed</span>}
      </div>
      <div className="card-body">
        {availableMaterials.length === 0 ? (
          <div className="login-error">No raw materials available.</div>
        ) : (
          <form
            onSubmit={handleSubmit}
            style={{ display: "flex", flexDirection: "column", gap: 16 }}
          >
            <div className="form-group">
              <label>Source Raw Material</label>
              <select
                name="raw_material_id"
                value={form.raw_material_id}
                onChange={handleChange}
                required
              >
                <option value="">Select raw material…</option>
                {availableMaterials.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name} — {m.quantity} {m.unit}
                  </option>
                ))}
              </select>
            </div>

            {selectedMat && (
              <div
                style={{
                  background: "var(--bg-elevated)",
                  borderRadius: "var(--radius)",
                  padding: "10px 14px",
                  fontSize: 12,
                  color: "var(--text-secondary)",
                }}
              >
                Available stock:{" "}
                <strong
                  style={{
                    color: "var(--text-primary)",
                    fontFamily: "var(--font-mono)",
                  }}
                >
                  {selectedMat.quantity} {selectedMat.unit}
                </strong>
              </div>
            )}
            {quantityTooHigh && (
              <div className="login-error">
                ⚠ Quantity exceeds available stock.
              </div>
            )}

            <div className="form-group">
              <label>Output Material Name</label>
              <input
                name="processed_material_name"
                placeholder="e.g. Processed Dough"
                value={form.processed_material_name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-grid cols-3">
              <div className="form-group">
                <label>Quantity Used</label>
                <input
                  name="quantity_used"
                  type="number"
                  max={selectedMat?.quantity}
                  min="1"
                  placeholder="0"
                  value={form.quantity_used}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Quantity Produced</label>
                <input
                  name="quantity_produced"
                  type="number"
                  min="1"
                  placeholder="0"
                  value={form.quantity_produced}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Output Unit</label>
                <select
                  name="unit"
                  value={form.unit}
                  onChange={handleChange}
                  required
                >
                  <option value="">Unit…</option>
                  <option value="kg">kg</option>
                  <option value="pcs">pcs</option>
                  <option value="litre">litre</option>
                  <option value="bag">bag</option>
                  <option value="ton">ton</option>
                </select>
              </div>
            </div>

            <div className="form-actions">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={
                  loading || availableMaterials.length === 0 || quantityTooHigh
                }
              >
                {loading ? "Processing…" : "Submit Process Record"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
