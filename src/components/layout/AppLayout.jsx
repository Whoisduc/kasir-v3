import AppSidebar from "./AppSidebar";
import AppTopbar from "./AppTopbar";

export default function AppLayout({
  menu,
  title,
  namaUser,
  role,
  children,
  actions,
}) {
  return (
    <div className="app-shell">
      <AppSidebar menu={menu} />
      <div className="app-main">
        <AppTopbar
          title={title}
          namaUser={namaUser}
          role={role}
          actions={actions}
        />
        <main className="app-content">{children}</main>
      </div>
    </div>
  );
}