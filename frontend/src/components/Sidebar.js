import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "./Sidebar.css";

export default function Sidebar() {
  const navigate = useNavigate();
  const { user, logoutUser } = useContext(AuthContext);
  const role = user?.role || localStorage.getItem("role");

  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

  return (
    <div className="sidebar">
      <h2>Bike Service</h2>

      <nav>
        {role === "OWNER" && (
          <>
            <Link to="/owner">Owner Dashboard</Link>
            <Link to="/owner">My Bikes</Link>
            <Link to="/owner">Appointments</Link>
          </>
        )}

        {role === "MANAGER" && (
          <>
            <Link to="/manager-dashboard">Manager Dashboard</Link>
            <Link to="/create-bill">Create Bill</Link>
            <Link to="/billing">Billing</Link>
          </>
        )}

        {role === "STAFF" && <Link to="/staff">Staff Dashboard</Link>}

        {role && (
          <>
            <button type="button" onClick={handleLogout} className="sidebar-logout-btn">
              Logout
            </button>
            <button type="button" onClick={() => navigate("/login")} className="sidebar-logout-btn secondary">
              Change Account
            </button>
          </>
        )}
      </nav>
    </div>
  );
}
