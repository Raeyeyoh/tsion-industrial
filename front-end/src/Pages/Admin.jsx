import { useState } from "react";

import Layout from "../components/Layout";
import CreateMachine from "../components/CreateMachine";
import AddMachinePart from "../components/AddMachinePart";
import Register from "./Register";
import AddPartMaterial from "../components/AddPartMaterial";

const NavItems = ({ tab, setTab }) => (
  <>
    <div className="nav-section">Administration</div>

    <div
      className={`nav-item ${tab === "machines" ? "active" : ""}`}
      onClick={() => setTab("machines")}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
      </svg>

      <span>Machines</span>
    </div>

    <div
      className={`nav-item ${tab === "users" ? "active" : ""}`}
      onClick={() => setTab("users")}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
      </svg>

      <span>Users</span>
    </div>
  </>
);

export default function Admin() {
  const [selectedMachine, setSelectedMachine] = useState(null);
  const [selectedPart, setSelectedPart] = useState(null);

  const [tab, setTab] = useState("machines");
  const handleMachineCreated = (machine) => {
    setSelectedMachine(machine);
    setSelectedPart(null);
  };
  return (
    <Layout
      role="ADMIN"
      title="Admin Dashboard"
      badge="System Admin"
      nav={<NavItems tab={tab} setTab={setTab} />}
    >
      {/* MACHINES TAB */}
      {tab === "machines" && (
        <>
          <div className="step-indicator">
            <div className={`step ${selectedMachine ? "done" : "active"}`}>
              <div className="step-num">{selectedMachine ? "✓" : "1"}</div>
              <span>Create Machine</span>
            </div>

            <div className="step-line" />

            <div
              className={`step ${
                selectedMachine ? (selectedPart ? "done" : "active") : ""
              }`}
            >
              <div className="step-num">{selectedPart ? "✓" : "2"}</div>
              <span>Create Parts</span>
            </div>

            <div className="step-line" />

            <div className={`step ${selectedPart ? "active" : ""}`}>
              <div className="step-num">3</div>
              <span>Assign Materials</span>
            </div>
          </div>

          <CreateMachine onCreated={handleMachineCreated} />

          {selectedMachine && (
            <>
              <div className="section-header">
                <h2 className="section-title">
                  Configure: {selectedMachine.name}
                </h2>
                <span className="badge badge-amber">Step 2 of 3</span>{" "}
              </div>
              <AddMachinePart
                machine={selectedMachine}
                onPartCreated={setSelectedPart}
              />{" "}
            </>
          )}
          {selectedPart && (
            <>
              <div className="section-header">
                <h2 className="section-title">
                  Configure Materials: {selectedPart.part_name}
                </h2>

                <span className="badge badge-green">Step 3 of 3</span>
              </div>

              <AddPartMaterial part={selectedPart} />
            </>
          )}
        </>
      )}
      {/* USERS TAB */}
      {tab === "users" && (
        <div>
          <div className="section-header">
            <h2 className="section-title">Register User</h2>

            <span className="badge badge-blue">Admin Only</span>
          </div>

          <Register />
        </div>
      )}
    </Layout>
  );
}
