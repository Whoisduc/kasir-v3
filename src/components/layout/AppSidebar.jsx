import { NavLink } from "react-router-dom";

export default function AppSidebar({ menu = [], title = "POS SaaS" }) {
  return (
    <aside className="app-sidebar">
      <div className="app-sidebar-brand">
        <div className="brand-logo">P</div>
        <div>
          <h2>{title}</h2>
          <p>Sistem POS Modern</p>
        </div>
      </div>

      <nav className="app-sidebar-nav">
        {menu.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active" : ""}`
            }
          >
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}