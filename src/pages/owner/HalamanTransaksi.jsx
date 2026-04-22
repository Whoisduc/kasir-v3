import AppLayout from "../../components/layout/AppLayout";
import TabelKosong from "../../components/umum/TabelKosong";
import useAuth from "../../hooks/useAuth";

const menuOwner = [
  { label: "Dashboard", to: "/owner" },
  { label: "Produk", to: "/owner/produk" },
  { label: "Transaksi", to: "/owner/transaksi" },
  { label: "Closing", to: "/owner/closing" },
  { label: "Shift", to: "/owner/shift" },
];

export default function HalamanTransaksi() {
  const { profil } = useAuth();

  return (
    <AppLayout
      menu={menuOwner}
      title="Manajemen Transaksi"
      namaUser={profil?.name || profil?.email}
      role="Owner"
    >
      <div className="panel">
        <TabelKosong
          judul="Belum ada transaksi"
          deskripsi="Semua transaksi toko akan muncul di halaman ini."
        />
      </div>
    </AppLayout>
  );
}