// src/App.jsx
import "./index.css";
import { useState } from "react";
import Login from "./pages/Login";
import ShopKeeper from "./pages/ShopKeeper";
import ProductionManager from "./pages/ProductionManager";
import Admin from "./pages/Admin";
import Finance from "./pages/Finance";

export default function App() {
  const [user, setUser] = useState(null);

  if (!user) return <Login onLogin={setUser} />;
  if (user.role === "STORE_KEEPER") return <ShopKeeper />;
  if (user.role === "PRODUCTION_MANAGER") return <ProductionManager />;
  if (user.role === "ADMIN") return <Admin />;
  if (user.role === "FINANCE") return <Finance />;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        fontFamily: "var(--font-body)",
      }}
    >
      <div style={{ textAlign: "center", color: "var(--text-muted)" }}>
        <div style={{ fontSize: 48, marginBottom: 12 }}>⊘</div>
        <div
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 20,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          Unauthorized
        </div>
        <div style={{ fontSize: 12, marginTop: 8 }}>
          Your role does not have access to this system.
        </div>
      </div>
    </div>
  );
}
