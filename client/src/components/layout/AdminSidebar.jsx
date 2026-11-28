import { NavLink, Link } from "react-router";
import "./AdminSidebar.css";

function AdminSidebar() {
  return (
    <aside className="admin-sidebar">
      <Link to="/" className="admin-logo">
        <i className="fa-solid fa-bag-shopping"></i>
        <span>
          Shop<span className="logo-red">Easy</span>
        </span>
      </Link>

      <p className="sidebar-label">MAIN MENU</p>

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

      <div className="sidebar-bottom">
        <NavLink to="/" className="sidebar-link">
          <i className="fa-solid fa-house"></i>
          <span>Visit Store</span>
        </NavLink>

        <button className="sidebar-link logout-link">
          <i className="fa-solid fa-right-from-bracket"></i>
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

export default AdminSidebar;
