import { Navigate, Route, Routes } from "react-router-dom";
import HalamanLogin from "./pages/auth/HalamanLogin";
import HalamanAksesDitolak from "./pages/auth/HalamanAksesDitolak";
import HalamanKasir from "./pages/kasir/HalamanKasir";
import HalamanRiwayatTransaksi from "./pages/kasir/HalamanRiwayatTransaksi";
import HalamanDashboardOwner from "./pages/owner/HalamanDashboardOwner";
import HalamanProduk from "./pages/owner/HalamanProduk";
import HalamanTransaksi from "./pages/owner/HalamanTransaksi";
import HalamanPersetujuanClosing from "./pages/owner/HalamanPersetujuanClosing";
import HalamanShift from "./pages/owner/HalamanShift";
import ProtectedRoute from "./routes/ProtectedRoute";
import RoleRoute from "./routes/RoleRoute";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<HalamanLogin />} />
      <Route path="/akses-ditolak" element={<HalamanAksesDitolak />} />

      <Route
        path="/kasir"
        element={
          <ProtectedRoute>
            <RoleRoute role="employee">
              <HalamanKasir />
            </RoleRoute>
          </ProtectedRoute>
        }
      />

      <Route
        path="/kasir/riwayat"
        element={
          <ProtectedRoute>
            <RoleRoute role="employee">
              <HalamanRiwayatTransaksi />
            </RoleRoute>
          </ProtectedRoute>
        }
      />

      <Route
        path="/owner"
        element={
          <ProtectedRoute>
            <RoleRoute role="owner">
              <HalamanDashboardOwner />
            </RoleRoute>
          </ProtectedRoute>
        }
      />

      <Route
        path="/owner/produk"
        element={
          <ProtectedRoute>
            <RoleRoute role="owner">
              <HalamanProduk />
            </RoleRoute>
          </ProtectedRoute>
        }
      />

      <Route
        path="/owner/transaksi"
        element={
          <ProtectedRoute>
            <RoleRoute role="owner">
              <HalamanTransaksi />
            </RoleRoute>
          </ProtectedRoute>
        }
      />

      <Route
        path="/owner/closing"
        element={
          <ProtectedRoute>
            <RoleRoute role="owner">
              <HalamanPersetujuanClosing />
            </RoleRoute>
          </ProtectedRoute>
        }
      />

      <Route
        path="/owner/shift"
        element={
          <ProtectedRoute>
            <RoleRoute role="owner">
              <HalamanShift />
            </RoleRoute>
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}