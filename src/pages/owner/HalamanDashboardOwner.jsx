import AppLayout from "../../components/layout/AppLayout";
import KartuStat from "../../components/umum/KartuStat";
import useAuth from "../../hooks/useAuth";

const menuOwner = [
  { label: "Dashboard", to: "/owner" },
  { label: "Produk", to: "/owner/produk" },
  { label: "Transaksi", to: "/owner/transaksi" },
  { label: "Closing", to: "/owner/closing" },
  { label: "Shift", to: "/owner/shift" },
];

export default function HalamanDashboardOwner() {
  const { profil } = useAuth();

  return (
    <AppLayout
      menu={menuOwner}
      title="Dashboard Owner"
      namaUser={profil?.name || profil?.email}
      role="Owner"
    >
      <div className="grid-stat">
        <KartuStat judul="Pendapatan" nilai="Rp0" />
        <KartuStat judul="Transaksi" nilai="0" />
        <KartuStat judul="Item Terjual" nilai="0" />
        <KartuStat judul="Shift" nilai="NOT_STARTED" />
      </div>

      <div className="panel">
        <h3>Ringkasan bisnis</h3>
        <p>
          Auth dan role sudah aktif. Tahap berikutnya dashboard owner akan mulai
          terhubung ke data produk, shift, dan transaksi.
        </p>
      </div>
    </AppLayout>
  );
}