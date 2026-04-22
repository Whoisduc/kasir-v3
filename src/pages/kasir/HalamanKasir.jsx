import AppLayout from "../../components/layout/AppLayout";
import KartuStat from "../../components/umum/KartuStat";
import useAuth from "../../hooks/useAuth";

const menuKasir = [
  { label: "Kasir", to: "/kasir" },
  { label: "Riwayat Transaksi", to: "/kasir/riwayat" },
];

export default function HalamanKasir() {
  const { profil } = useAuth();

  return (
    <AppLayout
      menu={menuKasir}
      title="Dashboard Kasir"
      namaUser={profil?.name || profil?.email}
      role="Karyawan"
    >
      <div className="grid-stat">
        <KartuStat judul="Status Shift" nilai="Belum aktif" />
        <KartuStat judul="Total Hari Ini" nilai="Rp0" />
        <KartuStat judul="Jumlah Transaksi" nilai="0" />
      </div>

      <div className="panel">
        <h3>Area kasir</h3>
        <p>
          Auth dan role sudah aktif. Tahap berikutnya kita isi halaman ini dengan
          daftar produk, keranjang, checkout, dan validasi shift.
        </p>
      </div>
    </AppLayout>
  );
}