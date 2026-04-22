import AppLayout from "../../components/layout/AppLayout";
import BadgeStatus from "../../components/umum/BadgeStatus";
import useAuth from "../../hooks/useAuth";

const menuOwner = [
  { label: "Dashboard", to: "/owner" },
  { label: "Produk", to: "/owner/produk" },
  { label: "Transaksi", to: "/owner/transaksi" },
  { label: "Closing", to: "/owner/closing" },
  { label: "Shift", to: "/owner/shift" },
];

export default function HalamanShift() {
  const { profil } = useAuth();

  return (
    <AppLayout
      menu={menuOwner}
      title="Manajemen Shift"
      namaUser={profil?.name || profil?.email}
      role="Owner"
    >
      <div className="panel">
        <h3>Status Shift Saat Ini</h3>
        <BadgeStatus status="NOT_STARTED" />
        <p style={{ marginTop: "12px" }}>
          Flow buka shift, request closing, dan approval akan kita bangun di
          tahap shift system.
        </p>
      </div>
    </AppLayout>
  );
}