import { useState } from "react";

export default function Register() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [form, setForm] = useState({
    name: "",
    username: "",
    password: "",
    role: "",
  });

  const handleChange = (e) => {
    setError("");
    setSuccess("");

    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    setSuccess("");
    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },

        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Failed to create user.");
        return;
      }
      setSuccess("User created successfully.");

      setForm({
        name: "",
        username: "",
        password: "",
        role: "",
      });
    } catch (err) {
      setError("Unable to connect to the server.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Register User</h2>

      {error && <div className="login-error">⚠ {error}</div>}
      {success && <div className="success-message">✓ {success}</div>}

      <form onSubmit={handleSubmit}>
        {" "}
        <input
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          required
          minLength={3}
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
          minLength={8}
        />
        <select name="role" value={form.role} onChange={handleChange} required>
          <option value="">Select Role</option>

          <option value="ADMIN">Admin</option>

          <option value="STORE_KEEPER">Store Keeper</option>

          <option value="PRODUCTION_MANAGER">Production Manager</option>

          <option value="FINANCE">Finance</option>
        </select>
        <button type="submit" disabled={loading}>
          {loading ? "Creating..." : "Create User"}
        </button>{" "}
      </form>
    </div>
  );
}
