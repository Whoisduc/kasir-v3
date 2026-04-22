import { useEffect, useState } from "react";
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
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleToggleSidebar = () => {
    setSidebarOpen((prev) => !prev);
  };

  const handleCloseSidebar = () => {
    setSidebarOpen(false);
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 861) {
        setSidebarOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="app-shell">
      <AppSidebar
        menu={menu}
        isOpen={sidebarOpen}
        onClose={handleCloseSidebar}
      />

      <div className="app-main">
        <AppTopbar
          title={title}
          namaUser={namaUser}
          role={role}
          actions={actions}
          onToggleSidebar={handleToggleSidebar}
        />
        <main className="app-content">{children}</main>
      </div>
    </div>
  );
}