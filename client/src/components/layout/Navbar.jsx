import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const admin = JSON.parse(localStorage.getItem("admin"));

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("admin");

    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm px-4">

      <Link
        to="/"
        className="navbar-brand fw-bold text-primary text-decoration-none"
      >
        LIC Agent Management System
      </Link>

      <div className="ms-auto d-flex align-items-center">

        <Link
          to="/profile"
          className="btn btn-outline-primary btn-sm me-2"
        >
          Profile
        </Link>

        <span className="me-3 fw-semibold">
          Welcome, {admin?.name}
        </span>

        <button
          className="btn btn-danger btn-sm"
          onClick={logout}
        >
          Logout
        </button>

      </div>

    </nav>
  );
}

export default Navbar;