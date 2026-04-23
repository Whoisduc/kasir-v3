import { useEffect, useMemo, useState } from "react";
import AppLayout from "../../components/layout/AppLayout";
import KartuStat from "../../components/umum/KartuStat";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Modal from "../../components/ui/Modal";
import KartuProdukKasir from "../../components/umum/KartuProdukKasir";
import KeranjangKasir from "../../components/umum/KeranjangKasir";
import BadgeStatus from "../../components/umum/BadgeStatus";
import useAuth from "../../hooks/useAuth";
import useToast from "../../hooks/useToast";
import {
  ambilShiftAktif,
  requestClosing,
  ambilProdukAktifUntukKasir,
  checkoutTransaksi,
} from "../../firebase/firestore";
import formatRupiah from "../../utils/formatRupiah";

const menuKasir = [
  { label: "Kasir", to: "/kasir" },
  { label: "Riwayat Transaksi", to: "/kasir/riwayat" },
];

export default function HalamanKasir() {
  const { profil, userAuth } = useAuth();
  const { tampilkanToast } = useToast();

  const [shift, setShift] = useState({ status: "NOT_STARTED" });
  const [loadingShift, setLoadingShift] = useState(true);

  const [produk, setProduk] = useState([]);
  const [loadingProduk, setLoadingProduk] = useState(true);

  const [modalClosingOpen, setModalClosingOpen] = useState(false);
  const [noteClosing, setNoteClosing] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [keranjang, setKeranjang] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState("cash");

  const loadShift = async () => {
    try {
      setLoadingShift(true);
      const data = await ambilShiftAktif();
      setShift(data);
    } catch (error) {
      console.error(error);
      tampilkanToast("Gagal memuat shift", "error");
    } finally {
      setLoadingShift(false);
    }
  };

  const loadProduk = async () => {
    try {
      setLoadingProduk(true);
      const data = await ambilProdukAktifUntukKasir();
      setProduk(data);
    } catch (error) {
      console.error(error);
      tampilkanToast("Gagal memuat produk", "error");
    } finally {
      setLoadingProduk(false);
    }
  };

  useEffect(() => {
    loadShift();
    loadProduk();
  }, []);

  const bisaTransaksi = shift?.status === "OPEN";

  const totalKeranjang = useMemo(
    () => keranjang.reduce((acc, item) => acc + item.price * item.qty, 0),
    [keranjang]
  );

  const totalItemKeranjang = useMemo(
    () => keranjang.reduce((acc, item) => acc + item.qty, 0),
    [keranjang]
  );

  const handleTambahKeKeranjang = (product) => {
    if (!bisaTransaksi) {
      tampilkanToast("Shift belum OPEN. Transaksi belum diizinkan.", "warning");
      return;
    }

    setKeranjang((prev) => {
      const existing = prev.find((item) => item.productId === product.id);

      if (existing) {
        const nextQty = existing.qty + 1;

        if (nextQty > Number(product.stock || 0)) {
          tampilkanToast(`Stok ${product.name} tidak mencukupi`, "warning");
          return prev;
        }

        return prev.map((item) =>
          item.productId === product.id ? { ...item, qty: nextQty } : item
        );
      }

      if (Number(product.stock || 0) <= 0) {
        tampilkanToast(`Stok ${product.name} habis`, "warning");
        return prev;
      }

      return [
        ...prev,
        {
          productId: product.id,
          name: product.name,
          price: Number(product.price),
          qty: 1,
          icon: product.icon || "📦",
          stock: Number(product.stock || 0),
        },
      ];
    });
  };

  const handleTambahQty = (productId) => {
    setKeranjang((prev) =>
      prev.map((item) => {
        if (item.productId !== productId) return item;

        if (item.qty + 1 > item.stock) {
          tampilkanToast(`Stok ${item.name} tidak mencukupi`, "warning");
          return item;
        }

        return { ...item, qty: item.qty + 1 };
      })
    );
  };

  const handleKurangQty = (productId) => {
    setKeranjang((prev) =>
      prev
        .map((item) =>
          item.productId === productId ? { ...item, qty: item.qty - 1 } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const handleHapusItem = (productId) => {
    setKeranjang((prev) => prev.filter((item) => item.productId !== productId));
  };

  const handleCheckout = async () => {
    if (!bisaTransaksi) {
      tampilkanToast("Shift belum OPEN. Checkout ditolak.", "warning");
      return;
    }

    if (!keranjang.length) {
      tampilkanToast("Keranjang masih kosong", "warning");
      return;
    }

    try {
      setSubmitting(true);

      await checkoutTransaksi({
        items: keranjang,
        paymentMethod,
        cashierId: userAuth?.uid,
        cashierName: profil?.name || profil?.email || "Karyawan",
      });

      tampilkanToast("Transaksi berhasil disimpan", "success");
      setKeranjang([]);
      setPaymentMethod("cash");
      await Promise.all([loadProduk(), loadShift()]);
    } catch (error) {
      console.error(error);

      let pesan = "Checkout gagal";

      if (error.message === "Shift belum dimulai") {
        pesan = "Shift belum dimulai";
      } else if (error.message === "Shift tidak OPEN") {
        pesan = "Shift tidak OPEN";
      } else if (error.message?.includes("Stok")) {
        pesan = error.message;
      }

      tampilkanToast(pesan, "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleRequestClosing = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);
      await requestClosing({
        requestedById: userAuth?.uid,
        requestedByName: profil?.name || profil?.email || "Karyawan",
        note: noteClosing,
      });
      tampilkanToast("Request closing berhasil dikirim", "success");
      setModalClosingOpen(false);
      setNoteClosing("");
      await loadShift();
    } catch (error) {
      console.error(error);
      tampilkanToast("Gagal mengirim request closing", "error");
    } finally {
      setSubmitting(false);
    }
  };

    return (
    <AppLayout
      menu={menuKasir}
      title="Kasir"
      namaUser={profil?.name || profil?.email}
      role="Karyawan"
      sidebarActions={
        shift?.status === "OPEN" ? (
          <Button
            variant="secondary"
            className="w-full"
            onClick={() => setModalClosingOpen(true)}
          >
            Request Closing
          </Button>
        ) : null
      }
    >
      <div className="kasir-mobile-shift-card">
        <div>
          <p className="kasir-mobile-shift-label">Shift</p>
          <div className="kasir-mobile-shift-row">
            <strong>{loadingShift ? "Memuat..." : shift?.status || "NOT_STARTED"}</strong>
            <BadgeStatus status={shift?.status || "NOT_STARTED"} />
          </div>
        </div>
        <p className="kasir-mobile-shift-hint">
          {bisaTransaksi
            ? "Transaksi aktif"
            : "Transaksi terkunci sampai shift dibuka"}
        </p>
      </div>

      <div className="grid-stat kasir-stat-grid">
        <KartuStat judul="Status Shift" nilai={shift?.status || "NOT_STARTED"} />
        <KartuStat judul="Akses" nilai={bisaTransaksi ? "Aktif" : "Terkunci"} />
        <KartuStat judul="Item" nilai={totalItemKeranjang} />
        <KartuStat judul="Total" nilai={formatRupiah(totalKeranjang)} />
      </div>

      <div className="kasir-layout">
        <div className="kasir-produk-section">
          <div className="panel">
            <div className="panel-header panel-header-simple">
              <div>
                <h3>Produk</h3>
                <p>Pilih produk untuk ditambahkan ke keranjang.</p>
              </div>
            </div>

            {loadingProduk ? (
              <p>Memuat produk...</p>
            ) : !produk.length ? (
              <div className="tabel-kosong">
                <h3>Belum ada produk aktif</h3>
                <p>Owner perlu menambahkan atau mengaktifkan produk dulu.</p>
              </div>
            ) : (
              <div className="kasir-produk-grid compact-mobile-grid">
                {produk.map((item) => (
                  <KartuProdukKasir
                    key={item.id}
                    item={item}
                    onTambah={handleTambahKeKeranjang}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="kasir-keranjang-section">
          <KeranjangKasir
            items={keranjang}
            paymentMethod={paymentMethod}
            onChangePaymentMethod={setPaymentMethod}
            onTambahQty={handleTambahQty}
            onKurangQty={handleKurangQty}
            onHapusItem={handleHapusItem}
            onCheckout={handleCheckout}
            disabledCheckout={submitting || !bisaTransaksi || !keranjang.length}
          />
        </div>
      </div>

      <Modal
        open={modalClosingOpen}
        title="Request Closing Shift"
        onClose={() => {
          setModalClosingOpen(false);
          setNoteClosing("");
        }}
      >
        <form className="form-grid" onSubmit={handleRequestClosing}>
          <div className="full-span">
            <Input
              as="textarea"
              label="Catatan"
              name="noteClosing"
              placeholder="Contoh: kasir selesai, uang tunai sudah dihitung"
              value={noteClosing}
              onChange={(e) => setNoteClosing(e.target.value)}
            />
          </div>

          <div className="modal-footer full-span">
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setModalClosingOpen(false);
                setNoteClosing("");
              }}
            >
              Batal
            </Button>
            <Button type="submit" disabled={submitting}>
              {submitting ? "Mengirim..." : "Kirim Request"}
            </Button>
          </div>
        </form>
      </Modal>
    </AppLayout>
  );
}