// src/pages/ShopKeeper.jsx

import { useState } from "react";

import Layout from "../components/Layout";

import Inventory from "../components/Inventory";
import ProcessedInventory from "../components/ProcessedInventory";

import AddMaterialForm from "../components/AddMaterialForm";

import StoreReport from "../components/StoreReport";

const NavItems = ({ tab, setTab }) => (
  <>
    <div className="nav-section">Store</div>

    <div
      className={`nav-item ${tab === "inventory" ? "active" : ""}`}
      onClick={() => setTab("inventory")}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M20 7H4a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2z" />
        <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" />
      </svg>

      <span>Inventory</span>
    </div>

    <div
      className={`nav-item ${tab === "reports" ? "active" : ""}`}
      onClick={() => setTab("reports")}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />

        <rect x="9" y="3" width="6" height="4" rx="2" />
      </svg>

      <span>Reports</span>
    </div>
  </>
);

export default function ShopKeeper() {
  const [showForm, setShowForm] = useState(false);

  const [tab, setTab] = useState("inventory");

  return (
    <Layout
      role="STORE_KEEPER"
      title="Store Keeper"
      badge="Inventory Control"
      nav={<NavItems tab={tab} setTab={setTab} />}
    >
      {/* INVENTORY PAGE */}
      {tab === "inventory" && (
        <>
          <div className="section-header">
            <h2 className="section-title">Inventory</h2>

            <button
              className="btn btn-primary"
              onClick={() => setShowForm(true)}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <line x1="12" y1="5" x2="12" y2="19" />

                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Add Material
            </button>
          </div>
          <ProcessedInventory />
          <Inventory />

          {showForm && <AddMaterialForm onClose={() => setShowForm(false)} />}
        </>
      )}

      {/* REPORTS PAGE */}
      {tab === "reports" && (
        <>
          <div className="section-header">
            <h2 className="section-title">Store Reports</h2>
          </div>

          <StoreReport />
        </>
      )}
    </Layout>
  );
}
