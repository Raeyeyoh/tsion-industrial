// src/pages/Login.jsx
import { useState } from "react";

export default function Login({ onLogin }) {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "Invalid credentials");
        return;
      }
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data));
      onLogin(data);
    } catch {
      setError("Server unreachable. Check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-panel">
        <div className="login-logo">Tsion Industrial Management System</div>

        {error && <div className="login-error">⚠ {error}</div>}

        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: 16 }}
        >
          <div className="form-group">
            <label>Username</label>
            <input
              name="username"
              placeholder="Enter your username"
              value={form.username}
              onChange={handleChange}
              required
              autoComplete="username"
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              name="password"
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={handleChange}
              required
              autoComplete="current-password"
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{
              marginTop: 8,
              width: "100%",
              justifyContent: "center",
              padding: "11px 16px",
              fontSize: 13,
            }}
            disabled={loading}
          >
            {loading ? "Authenticating…" : "Sign In"}
          </button>
        </form>

        <div
          style={{
            marginTop: 24,
            fontSize: 11,
            color: "var(--text-muted)",
            textAlign: "center",
            letterSpacing: "0.05em",
          }}
        >
          ACCESS CONTROLLED — AUTHORIZED PERSONNEL ONLY
        </div>
      </div>
    </div>
  );
}
