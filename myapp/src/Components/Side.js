import "../styles/Side.css";

function Sidebar({ setActiveSection }) {
  return (
    <aside className="admin-sidebar">
      <button onClick={() => setActiveSection("Dashboard")}>
        Dashboard
      </button>
      <button onClick={() => setActiveSection("All")}>
        All
      </button>
      <button onClick={() => setActiveSection("Add")}>
        Add
      </button>
    </aside>
  );
}

export default Sidebar;

