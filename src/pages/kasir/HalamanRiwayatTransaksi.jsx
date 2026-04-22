import AppLayout from "../../components/layout/AppLayout";
import TabelKosong from "../../components/umum/TabelKosong";
import useAuth from "../../hooks/useAuth";

const menuKasir = [
  { label: "Kasir", to: "/kasir" },
  { label: "Riwayat Transaksi", to: "/kasir/riwayat" },
];

export default function HalamanRiwayatTransaksi() {
  const { profil } = useAuth();

  return (
    <AppLayout
      menu={menuKasir}
      title="Riwayat Transaksi"
      namaUser={profil?.name || profil?.email}
      role="Karyawan"
    >
      <div className="panel">
        <TabelKosong
          judul="Belum ada riwayat"
          deskripsi="Data transaksi karyawan akan ditampilkan di tahap berikutnya."
        />
      </div>
    </AppLayout>
  );
}