import { NavLink, useNavigate } from "react-router-dom";
import { LayoutDashboard, MapPin, LogOut, ShieldCheck, X } from "lucide-react";
import { logout } from "../services/authService.js";
import "./Sidebar.css";

export default function Sidebar({ isOpen, onClose }) {
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <aside className={`sidebar ${isOpen ? "open" : ""}`}>
      <div className="sidebar-brand">
        <ShieldCheck size={26} />
        <span>Family Alert</span>
        <button className="close-btn" onClick={onClose} aria-label="Close menu">
          <X size={20} />
        </button>
      </div>

      <nav className="sidebar-nav">
        <NavLink to="/dashboard" className="nav-link" onClick={onClose}>
          <LayoutDashboard size={18} /> Dashboard
        </NavLink>
        <NavLink to="/locations" className="nav-link" onClick={onClose}>
          <MapPin size={18} /> Locations
        </NavLink>
      </nav>

      <button className="nav-link logout-btn" onClick={handleLogout}>
        <LogOut size={18} /> Logout
      </button>
    </aside>
  );
}
