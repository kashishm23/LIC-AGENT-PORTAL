import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <div
      className="bg-primary text-white p-3"
      style={{
        width: "250px",
        minHeight: "100vh",
      }}
    >
      <h3 className="text-center mb-4">
        LIC Portal
      </h3>

      <NavLink
        to="/"
        className="nav-link text-white mb-2"
      >
        <i className="bi bi-speedometer2 me-2"></i>
        Dashboard
      </NavLink>

      <NavLink
        to="/policies"
        className="nav-link text-white mb-2"
      >
        <i className="bi bi-file-earmark-text me-2"></i>
        Policies
      </NavLink>

      <NavLink
        to="/add"
        className="nav-link text-white mb-2"
      >
        <i className="bi bi-plus-circle me-2"></i>
        Add Policy
      </NavLink>

      <NavLink
        to="/reminders"
        className="nav-link text-white mb-2"
      >
        <i className="bi bi-bell me-2"></i>
        Premium Reminder
      </NavLink>

      <NavLink
        to="/reports"
        className="nav-link text-white"
      >
        <i className="bi bi-bar-chart me-2"></i>
        Reports
      </NavLink>
    </div>
  );
}

export default Sidebar;