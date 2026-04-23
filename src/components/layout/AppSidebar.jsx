import { NavLink } from "react-router-dom";

export default function AppSidebar({
  menu = [],
  title = "Sistem Kasir",
  isOpen = false,
  onClose,
}) {
  return (
    <>
      <div
        className={`sidebar-overlay ${isOpen ? "show" : ""}`}
        onClick={onClose}
      />

      <aside className={`app-sidebar ${isOpen ? "open" : ""}`}>
        <div className="app-sidebar-brand">
          <div className="brand-logo">P</div>
          <div>
            <h2>{title}</h2>
            <p>Sistem Kasir</p>
          </div>

          <button className="sidebar-close" onClick={onClose} type="button">
            ✕
          </button>
        </div>

        <nav className="app-sidebar-nav">
          {menu.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onClose}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
            >
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}