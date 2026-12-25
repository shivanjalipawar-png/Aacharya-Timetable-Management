
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/Navbar.css";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();

  const pageTitles = {
    "/dashboard": "Dashboard",
    "/teachers": "Teachers",
    "/students": "Students",
    "/batches": "Batches",
    "/subjects": "Subjects",
    "/timetable": "Timetable",
    "/notifications": "Notices",
    "/settings": "Settings",
  };

  const currentTitle = pageTitles[location.pathname] || "Dashboard";

  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

  return (
    <div className="navbar">
      <h2>{currentTitle}</h2>

      <div className="profile">
        <span>Admin</span>

        <button
          type="button"
          className="navbar-logout-btn"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Navbar;
