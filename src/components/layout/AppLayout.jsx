import { useEffect, useState } from "react";
import AppSidebar from "./AppSidebar";
import AppTopbar from "./AppTopbar";

export default function AppLayout({
  menu,
  title,
  namaUser,
  role,
  children,
  sidebarActions,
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

  useEffect(() => {
    if (window.innerWidth <= 860) {
      document.body.style.overflow = sidebarOpen ? "hidden" : "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [sidebarOpen]);

  return (
    <div className="app-shell">
      <AppSidebar
        menu={menu}
        isOpen={sidebarOpen}
        onClose={handleCloseSidebar}
        namaUser={namaUser}
        extraActions={sidebarActions}
      />

      <div className="app-main">
        <AppTopbar
          title={title}
          role={role}
          onToggleSidebar={handleToggleSidebar}
        />
        <main className="app-content">{children}</main>
      </div>
    </div>
  );
}