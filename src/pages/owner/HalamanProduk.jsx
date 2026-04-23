import { useEffect, useMemo, useState } from "react";
import AppLayout from "../../components/layout/AppLayout";
import Button from "../../components/ui/Button";
import Modal from "../../components/ui/Modal";
import Input from "../../components/ui/Input";
import TabelProduk from "../../components/umum/TabelProduk";
import KartuStat from "../../components/umum/KartuStat";
import useAuth from "../../hooks/useAuth";
import useToast from "../../hooks/useToast";
import {
  ambilSemuaProduk,
  tambahProduk,
  updateProduk,
  hapusProduk,
  updateStatusProduk,
  updateStokProduk,
  seedProdukDefault,
} from "../../firebase/firestore";
import formatRupiah from "../../utils/formatRupiah";

const menuOwner = [
  { label: "Dashboard", to: "/owner" },
  { label: "Produk", to: "/owner/produk" },
  { label: "Transaksi", to: "/owner/transaksi" },
  { label: "Closing", to: "/owner/closing" },
  { label: "Shift", to: "/owner/shift" },
];

const initialForm = {
  name: "",
  price: "",
  category: "",
  desc: "",
  icon: "",
  stock: "",
  isActive: true,
};

export default function HalamanProduk() {
  const { profil } = useAuth();
  const { tampilkanToast } = useToast();

  const [produk, setProduk] = useState([]);
  const [loading, setLoading] = useState(true);

  const [modalFormOpen, setModalFormOpen] = useState(false);
  const [modalStokOpen, setModalStokOpen] = useState(false);
  const [modalHapusOpen, setModalHapusOpen] = useState(false);

  const [form, setForm] = useState(initialForm);
  const [produkDipilih, setProdukDipilih] = useState(null);
  const [stokBaru, setStokBaru] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const loadProduk = async () => {
    try {
      setLoading(true);
      const hasil = await ambilSemuaProduk();
      setProduk(hasil);
    } catch (error) {
      console.error(error);
      tampilkanToast("Gagal memuat data produk", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProduk();
  }, []);

  const ringkasan = useMemo(() => {
    const totalProduk = produk.length;
    const totalAktif = produk.filter((item) => item.isActive).length;
    const totalStok = produk.reduce((acc, item) => acc + (item.stock || 0), 0);
    const totalNilaiStok = produk.reduce(
      (acc, item) => acc + (item.stock || 0) * (item.price || 0),
      0
    );

    return {
      totalProduk,
      totalAktif,
      totalStok,
      totalNilaiStok,
    };
  }, [produk]);

  const resetForm = () => {
    setForm(initialForm);
    setProdukDipilih(null);
  };

  const handleOpenTambah = () => {
    resetForm();
    setModalFormOpen(true);
  };

  const handleOpenEdit = (item) => {
    setProdukDipilih(item);
    setForm({
      name: item.name || "",
      price: item.price || "",
      category: item.category || "",
      desc: item.desc || "",
      icon: item.icon || "",
      stock: item.stock ?? "",
      isActive: item.isActive ?? true,
    });
    setModalFormOpen(true);
  };

  const handleOpenStok = (item) => {
    setProdukDipilih(item);
    setStokBaru(item.stock ?? 0);
    setModalStokOpen(true);
  };

  const handleOpenHapus = (item) => {
    setProdukDipilih(item);
    setModalHapusOpen(true);
  };

  const handleChangeForm = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validasiForm = () => {
    if (!form.name.trim()) {
      tampilkanToast("Nama produk wajib diisi", "warning");
      return false;
    }

    if (!form.category.trim()) {
      tampilkanToast("Kategori wajib diisi", "warning");
      return false;
    }

    if (Number(form.price) <= 0) {
      tampilkanToast("Harga harus lebih dari 0", "warning");
      return false;
    }

    if (Number(form.stock) < 0) {
      tampilkanToast("Stok tidak boleh minus", "warning");
      return false;
    }

    return true;
  };

  const handleSubmitForm = async (e) => {
    e.preventDefault();

    if (!validasiForm()) return;

    try {
      setSubmitting(true);

      const payload = {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
      };

      if (produkDipilih?.id) {
        await updateProduk(produkDipilih.id, payload);
        tampilkanToast("Produk berhasil diperbarui", "success");
      } else {
        await tambahProduk(payload);
        tampilkanToast("Produk berhasil ditambahkan", "success");
      }

      setModalFormOpen(false);
      resetForm();
      await loadProduk();
    } catch (error) {
      console.error(error);
      tampilkanToast("Gagal menyimpan produk", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleHapus = async () => {
    if (!produkDipilih) return;

    try {
      setSubmitting(true);
      await hapusProduk(produkDipilih.id);
      tampilkanToast("Produk berhasil dihapus", "success");
      setModalHapusOpen(false);
      setProdukDipilih(null);
      await loadProduk();
    } catch (error) {
      console.error(error);
      tampilkanToast("Gagal menghapus produk", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleStatus = async (item) => {
    try {
      await updateStatusProduk(item.id, !item.isActive);
      tampilkanToast(
        `Produk berhasil ${item.isActive ? "dinonaktifkan" : "diaktifkan"}`,
        "success"
      );
      await loadProduk();
    } catch (error) {
      console.error(error);
      tampilkanToast("Gagal mengubah status produk", "error");
    }
  };

  const handleSubmitStok = async (e) => {
    e.preventDefault();

    if (!produkDipilih) return;

    if (Number(stokBaru) < 0) {
      tampilkanToast("Stok tidak boleh minus", "warning");
      return;
    }

    try {
      setSubmitting(true);
      await updateStokProduk(produkDipilih.id, Number(stokBaru));
      tampilkanToast("Stok berhasil diperbarui", "success");
      setModalStokOpen(false);
      setProdukDipilih(null);
      setStokBaru("");
      await loadProduk();
    } catch (error) {
      console.error(error);
      tampilkanToast("Gagal memperbarui stok", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleSeedProduk = async () => {
    try {
      setSubmitting(true);
      await seedProdukDefault();
      tampilkanToast("Seed produk default berhasil", "success");
      await loadProduk();
    } catch (error) {
      console.error(error);
      tampilkanToast("Gagal seed produk", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AppLayout
        menu={menuOwner}
        title="Manajemen Produk"
        namaUser={profil?.name || profil?.email}
        role="Owner"
        sidebarActions={
          <div className="topbar-actions">
            <Button
              variant="secondary"
              onClick={handleSeedProduk}
              disabled={submitting}
            >
              Seed Produk
            </Button>
            <Button onClick={handleOpenTambah}>Tambah Produk</Button>
          </div>
        }
      >
      <div className="grid-stat">
        <KartuStat judul="Total Produk" nilai={ringkasan.totalProduk} />
        <KartuStat judul="Produk Aktif" nilai={ringkasan.totalAktif} />
        <KartuStat judul="Total Stok" nilai={ringkasan.totalStok} />
        <KartuStat
          judul="Nilai Stok"
          nilai={formatRupiah(ringkasan.totalNilaiStok)}
        />
      </div>

      <div className="panel">
        <div className="panel-header">
          <div>
            <h3>Daftar Produk</h3>
            <p>Kelola katalog produk dan stok untuk operasional kasir.</p>
          </div>
        </div>

        {loading ? (
          <div className="tabel-kosong">
            <h3>Memuat produk...</h3>
          </div>
        ) : (
          <TabelProduk
            data={produk}
            onEdit={handleOpenEdit}
            onDelete={handleOpenHapus}
            onToggleStatus={handleToggleStatus}
            onUpdateStok={handleOpenStok}
          />
        )}
      </div>

      <Modal
        open={modalFormOpen}
        title={produkDipilih ? "Edit Produk" : "Tambah Produk"}
        onClose={() => {
          setModalFormOpen(false);
          resetForm();
        }}
      >
        <form className="form-grid" onSubmit={handleSubmitForm}>
          <Input
            label="Nama Produk"
            name="name"
            placeholder="Contoh: Americano"
            value={form.name}
            onChange={handleChangeForm}
          />

          <Input
            label="Kategori"
            name="category"
            placeholder="Contoh: Minuman"
            value={form.category}
            onChange={handleChangeForm}
          />

          <Input
            label="Harga"
            name="price"
            type="number"
            min="0"
            placeholder="Contoh: 18000"
            value={form.price}
            onChange={handleChangeForm}
          />

          <Input
            label="Stok"
            name="stock"
            type="number"
            min="0"
            placeholder="Contoh: 20"
            value={form.stock}
            onChange={handleChangeForm}
          />

          <Input
            label="Icon"
            name="icon"
            placeholder="Contoh: ☕"
            value={form.icon}
            onChange={handleChangeForm}
          />

          <div className="input-group full-span">
            <label className="input-label">Deskripsi</label>
            <Input
              as="textarea"
              name="desc"
              placeholder="Deskripsi singkat produk"
              value={form.desc}
              onChange={handleChangeForm}
            />
          </div>

          <div className="modal-footer full-span">
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setModalFormOpen(false);
                resetForm();
              }}
            >
              Batal
            </Button>
            <Button type="submit" disabled={submitting}>
              {submitting
                ? "Menyimpan..."
                : produkDipilih
                ? "Simpan Perubahan"
                : "Tambah Produk"}
            </Button>
          </div>
        </form>
      </Modal>

      <Modal
        open={modalStokOpen}
        title="Update Stok"
        onClose={() => {
          setModalStokOpen(false);
          setProdukDipilih(null);
          setStokBaru("");
        }}
      >
        <form className="form-grid" onSubmit={handleSubmitStok}>
          <div className="full-span">
            <p className="modal-note">
              Produk: <strong>{produkDipilih?.name || "-"}</strong>
            </p>
          </div>

          <Input
            label="Stok Baru"
            name="stock"
            type="number"
            min="0"
            value={stokBaru}
            onChange={(e) => setStokBaru(e.target.value)}
          />

          <div className="modal-footer full-span">
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setModalStokOpen(false);
                setProdukDipilih(null);
                setStokBaru("");
              }}
            >
              Batal
            </Button>
            <Button type="submit" disabled={submitting}>
              {submitting ? "Menyimpan..." : "Update Stok"}
            </Button>
          </div>
        </form>
      </Modal>

      <Modal
        open={modalHapusOpen}
        title="Konfirmasi Hapus Produk"
        onClose={() => {
          setModalHapusOpen(false);
          setProdukDipilih(null);
        }}
        footer={
          <>
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setModalHapusOpen(false);
                setProdukDipilih(null);
              }}
            >
              Batal
            </Button>
            <Button type="button" onClick={handleHapus} disabled={submitting}>
              {submitting ? "Menghapus..." : "Ya, Hapus"}
            </Button>
          </>
        }
      >
        <p className="modal-note">
          Produk <strong>{produkDipilih?.name || "-"}</strong> akan dihapus dari
          daftar. Tindakan ini tidak bisa dibatalkan.
        </p>
      </Modal>
    </AppLayout>
  );
}