// src/components/CreateMachine.jsx
import { useState } from "react";

const MACHINE_OPTIONS = [
  { value: "/machines/Onion Grinder.png", label: "Onion Grinder" },
  { value: "/machines/Dough Mixer.png", label: "Dough Mixer" },
  { value: "/machines/Baking Oven.png", label: "Baking Oven" },
];

export default function CreateMachine({ onCreated }) {
  const [form, setForm] = useState({ name: "", image_url: "" });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/admin/machines", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      setDone(true);
      onCreated(data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card" style={{ marginBottom: 24 }}>
      <div className="card-header">
        <span className="card-title">Step 1 — Create Machine</span>
        {done && <span className="badge badge-green">✓ Created</span>}
      </div>
      <div className="card-body">
        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: 16 }}
        >
          <div className="form-grid">
            <div className="form-group">
              <label>Machine Name</label>
              <input
                name="name"
                placeholder="e.g. Dough Mixer #3"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Machine Image</label>
              <select
                name="image_url"
                value={form.image_url}
                onChange={handleChange}
                required
              >
                <option value="">Select machine type…</option>
                {MACHINE_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {form.image_url && (
            <div className="machine-img-wrap" style={{ height: 140 }}>
              <img
                src={form.image_url}
                alt="preview"
                style={{ maxHeight: 120 }}
              />
            </div>
          )}

          <div className="form-actions">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? "Creating…" : "Create Machine"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
