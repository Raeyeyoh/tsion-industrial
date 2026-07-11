import { useEffect, useState } from "react";

export default function AddPartMaterial({ part }) {
  const [materials, setMaterials] = useState([]);
  const [assigned, setAssigned] = useState([]);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    processed_material_id: "",
    quantity_required: "",
  });

  useEffect(() => {
    loadMaterials();
  }, []);

  useEffect(() => {
    if (part) {
      loadAssignedMaterials();
    }
  }, [part]);

  const loadMaterials = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/processed-materials", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      const data = await res.json();
      setMaterials(data);
    } catch (err) {
      console.error(err);
    }
  };

  const loadAssignedMaterials = async () => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/admin/machine-part-materials/${part.id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        },
      );

      const data = await res.json();
      setAssigned(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) =>
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const res = await fetch(
        "http://localhost:5000/api/admin/machine-part-materials",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            machine_part_id: part.id,
            processed_material_id: form.processed_material_id,
            quantity_required: form.quantity_required,
          }),
        },
      );

      if (!res.ok) {
        throw new Error("Unable to add material");
      }

      await loadAssignedMaterials();

      setForm({
        processed_material_id: "",
        quantity_required: "",
      });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card" style={{ marginTop: 24 }}>
      <div className="card-header">
        <span className="card-title">
          Configure Materials - {part.part_name}
        </span>

        <span className="badge badge-blue">{assigned.length} Materials</span>
      </div>

      <div className="card-body">
        <form
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 16,
            marginBottom: 24,
          }}
        >
          <div className="form-grid cols-2">
            <div className="form-group">
              <label>Processed Material</label>

              <select
                name="processed_material_id"
                value={form.processed_material_id}
                onChange={handleChange}
                required
              >
                <option value="">Select Material...</option>

                {materials.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name} ({m.unit})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Quantity Required</label>

              <input
                type="number"
                min="1"
                name="quantity_required"
                value={form.quantity_required}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-actions">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? "Adding..." : "+ Add Material"}
            </button>
          </div>
        </form>

        {assigned.length > 0 && (
          <table className="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Material</th>
                <th>Unit</th>
                <th>Quantity Required</th>
              </tr>
            </thead>

            <tbody>
              {assigned.map((m, i) => (
                <tr key={m.id}>
                  <td className="mono">{String(i + 1).padStart(2, "0")}</td>

                  <td>{m.name}</td>

                  <td>{m.unit}</td>

                  <td className="mono">{m.quantity_required}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
