import { Navigate, useLocation } from "react-router-dom";
import useAuth from "../hooks/useAuth";

export default function ProtectedRoute({ children }) {
  const { loading, isAuthenticated, profil } = useAuth();
  const location = useLocation();

  if (loading) {
    return <div className="halaman-loading">Memuat sesi...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (!profil) {
    return <Navigate to="/login" replace />;
  }

  if (profil.isActive === false) {
    return <Navigate to="/akses-ditolak" replace />;
  }

  return children;
}