import { useState } from "react";
import Sidebar from "../Components/Side";
import Header from "../Components/Header";
import Dashboard from "./Dashboard";
import All from ".//All";
import Add from "./Add"
import "../styles/Admin.css";

export default function AdminPage() {
  const [activeSection, setActiveSection] = useState("Dashboard");

  return (
    <div className="admin-page">
      <Header />

      <div className="admin-container">
        <Sidebar setActiveSection={setActiveSection} />

        <main className="admin-main">
          {activeSection === "Dashboard" && <Dashboard />}
          {activeSection === "All" && <All />}
          {activeSection === "Add" && <Add />}
        </main>
      </div>
    </div>
  );
}

