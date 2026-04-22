import { Navigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

export default function RoleRoute({ children, role }) {
  const { loading, profil } = useAuth();

  if (loading) {
    return <div className="halaman-loading">Memuat role...</div>;
  }

  if (!profil) {
    return <Navigate to="/login" replace />;
  }

  if (profil.isActive === false) {
    return <Navigate to="/akses-ditolak" replace />;
  }

  if (profil.role !== role) {
    if (profil.role === "owner") {
      return <Navigate to="/owner" replace />;
    }

    if (profil.role === "employee") {
      return <Navigate to="/kasir" replace />;
    }

    return <Navigate to="/akses-ditolak" replace />;
  }

  return children;
}