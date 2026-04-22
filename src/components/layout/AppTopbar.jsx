import Button from "../ui/Button";
import useAuth from "../../hooks/useAuth";
import useToast from "../../hooks/useToast";

export default function AppTopbar({
  title,
  namaUser,
  role,
  actions,
  onToggleSidebar,
}) {
  const { logout } = useAuth();
  const { tampilkanToast } = useToast();

  const handleLogout = async () => {
    try {
      await logout();
      tampilkanToast("Berhasil logout", "success");
    } catch (error) {
      console.error(error);
      tampilkanToast("Gagal logout", "error");
    }
  };

  return (
    <header className="app-topbar">
      <div className="app-topbar-left">
        <button
          className="sidebar-toggle"
          onClick={onToggleSidebar}
          type="button"
        >
          ☰
        </button>

        <div>
          <h1>{title}</h1>
          <p className="app-topbar-subtitle">
            {role ? `Overthinking sebagai ${role}` : "Dashboard sistem"}
          </p>
        </div>
      </div>

      <div className="app-topbar-right">
        {actions}
        <div className="app-user-chip">{namaUser || "Pengguna"}</div>
        <Button variant="secondary" onClick={handleLogout}>
          Logout
        </Button>
      </div>
    </header>
  );
}