
import { NavLink } from "react-router-dom";
import "../styles/sidebar.css";

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <h4 className="sidebar-title">Admin Panel</h4>

      <nav className="sidebar-menu">

        <NavLink to="/" end>
          <i className="bi bi-speedometer2"></i>
          Dashboard
        </NavLink>

        <NavLink to="/users">
          <i className="bi bi-people"></i>
          Users
        </NavLink>

        <NavLink to="/settings">
          <i className="bi bi-gear"></i>
          Settings
        </NavLink>

      </nav>
    </aside>
  );
};

export default Sidebar;
