import { NavLink } from "react-router-dom";
import Button from "../ui/Button";
import useAuth from "../../hooks/useAuth";
import useToast from "../../hooks/useToast";

export default function AppSidebar({
  menu = [],
  title = "POS SaaS",
  isOpen = false,
  onClose,
  namaUser,
  extraActions,
}) {
  const { logout } = useAuth();
  const { tampilkanToast } = useToast();

  const handleLogout = async () => {
    try {
      await logout();
      tampilkanToast("Berhasil logout", "success");
      onClose?.();
    } catch (error) {
      console.error(error);
      tampilkanToast("Gagal logout", "error");
    }
  };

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
            <p>Sistem POS Modern</p>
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

        <div className="sidebar-footer">
          {namaUser ? <div className="sidebar-user-chip">{namaUser}</div> : null}

          {extraActions ? (
            <div className="sidebar-extra-actions">
              {extraActions}
            </div>
          ) : null}

          <Button variant="secondary" className="w-full" onClick={handleLogout}>
            Logout
          </Button>
        </div>
      </aside>
    </>
  );
}