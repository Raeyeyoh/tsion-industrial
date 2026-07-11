// src/components/AddMaterialForm.jsx
import { useState } from "react";

export default function AddMaterialForm({ onClose }) {
  const [form, setForm] = useState({ name: "", quantity: "", unit: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/raw-materials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Failed to add material");
      onClose();
      window.location.reload();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 200,
        background: "rgba(0,0,0,0.6)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div className="card" style={{ width: "100%", maxWidth: 440 }}>
        <div className="card-header">
          <span className="card-title">Add Raw Material</span>
          <button
            className="btn-ghost"
            onClick={onClose}
            style={{ fontSize: 18, lineHeight: 1 }}
          >
            ✕
          </button>
        </div>
        <div className="card-body">
          {error && (
            <div className="login-error" style={{ marginBottom: 16 }}>
              ⚠ {error}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            style={{ display: "flex", flexDirection: "column", gap: 14 }}
          >
            <div className="form-group">
              <label>Material Name</label>
              <input
                name="name"
                placeholder="e.g. Wheat Flour"
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label>Quantity</label>
                <input
                  name="quantity"
                  type="number"
                  min="0"
                  placeholder="0"
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Unit</label>
                <select name="unit" onChange={handleChange} required>
                  <option value="">Select unit</option>
                  <option value="kg">kg</option>
                  <option value="pcs">pcs</option>
                  <option value="litre">litre</option>
                  <option value="bag">bag</option>
                  <option value="ton">ton</option>
                </select>
              </div>
            </div>

            <div
              className="form-actions"
              style={{ justifyContent: "flex-end" }}
            >
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onClose}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
              >
                {loading ? "Saving…" : "Save Material"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
