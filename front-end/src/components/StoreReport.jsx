// src/pages/StoreReport.jsx

import { useEffect, useState } from "react";

export default function StoreReport() {
  const [reports, setReports] = useState([]);

  const [body, setBody] = useState("");

  // LOAD REPORTS
  useEffect(() => {
    fetch("http://localhost:5000/api/reports", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then((res) => res.json())
      .then((data) => setReports(data))
      .catch(console.error);
  }, []);

  // SAVE REPORT
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const user = JSON.parse(localStorage.getItem("user"));

      const res = await fetch("http://localhost:5000/api/reports", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",

          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },

        body: JSON.stringify({
          body,
          generated_by: user.name,
        }),
      });

      const newReport = await res.json();

      setReports([newReport, ...reports]);

      setBody("");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2>Store Reports</h2>

      {/* CREATE REPORT */}
      <form onSubmit={handleSubmit}>
        <textarea
          placeholder="Write inventory/store report..."
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows="5"
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "10px",
          }}
          required
        />

        <button type="submit">Save Report</button>
      </form>

      {/* REPORT LIST */}
      <div style={{ marginTop: "30px" }}>
        {reports.map((r) => (
          <div
            key={r.id}
            style={{
              border: "1px solid gray",
              padding: "15px",
              marginBottom: "15px",
              borderRadius: "8px",
            }}
          >
            <p>{r.body}</p>

            <small>
              By: {r.generated_by} | {new Date(r.created_at).toLocaleString()}
            </small>
          </div>
        ))}
      </div>
    </div>
  );
}
