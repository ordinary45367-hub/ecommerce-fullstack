import { NavLink, Link, useNavigate } from "react-router";
import { useState } from "react";

import { useAuth } from "../../context/AuthContext";
import "./AdminSidebar.css";

function AdminSidebar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const [isLoggingOut, setIsLoggingOut] = useState(false);

  async function handleLogout() {
    try {
      setIsLoggingOut(true);
      await logout();
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setIsLoggingOut(false);
    }
  }

  return (
    <aside className="admin-sidebar">
      {/* Brand */}
      <Link to="/admin" className="admin-logo">
        <i className="fa-solid fa-bag-shopping"></i>
        <span>
          Shop<span className="logo-red">Easy</span>
        </span>
      </Link>

      <p className="sidebar-label">MAIN MENU</p>

      {/* Navigation */}
      <nav className="admin-nav">
        <NavLink to="/admin" end className="sidebar-link">
          <i className="fa-solid fa-chart-pie"></i>
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/admin/products" className="sidebar-link">
          <i className="fa-solid fa-box"></i>
          <span>Products</span>
        </NavLink>

        <NavLink to="/admin/orders" className="sidebar-link">
          <i className="fa-solid fa-cart-shopping"></i>
          <span>Orders</span>
        </NavLink>

        <NavLink to="/admin/users" className="sidebar-link">
          <i className="fa-solid fa-users"></i>
          <span>Users</span>
        </NavLink>
      </nav>

      {/* Bottom Actions */}
      <div className="sidebar-bottom">
        <Link to="/" className="sidebar-link">
          <i className="fa-solid fa-house"></i>
          <span>Visit Store</span>
        </Link>

        <button
          type="button"
          className="sidebar-link logout-link"
          onClick={handleLogout}
          disabled={isLoggingOut}
        >
          <i className="fa-solid fa-right-from-bracket"></i>
          <span>{isLoggingOut ? "Logging out..." : "Logout"}</span>
        </button>
      </div>
    </aside>
  );
}

export default AdminSidebar;
