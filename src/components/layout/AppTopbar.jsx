export default function AppTopbar({
  title,
  role,
  onToggleSidebar,
}) {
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

        <div className="app-topbar-heading">
          <h1>{title}</h1>
          <p className="app-topbar-subtitle">
            {role ? `Masuk sebagai ${role}` : "Dashboard sistem"}
          </p>
        </div>
      </div>
    </header>
  );
}