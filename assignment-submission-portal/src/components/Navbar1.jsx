import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <h2>Assignment Portal</h2>

      <div className="nav-links">
        <Link to="/" className={location.pathname === "/" ? "active" : ""}>
          Dashboard
        </Link>
        <Link
          to="/assignments"
          className={location.pathname === "/assignments" ? "active" : ""}
        >
          Assignments
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;