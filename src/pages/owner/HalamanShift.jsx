import { useEffect, useState } from "react";
import AppLayout from "../../components/layout/AppLayout";
import Button from "../../components/ui/Button";
import KartuInfoShift from "../../components/umum/KartuInfoShift";
import useAuth from "../../hooks/useAuth";
import useToast from "../../hooks/useToast";
import {
  ambilShiftAktif,
  bukaShift,
  tutupShift,
  resetShiftNotStarted,
} from "../../firebase/firestore";

const menuOwner = [
  { label: "Dashboard", to: "/owner" },
  { label: "Produk", to: "/owner/produk" },
  { label: "Transaksi", to: "/owner/transaksi" },
  { label: "Closing", to: "/owner/closing" },
  { label: "Shift", to: "/owner/shift" },
];

export default function HalamanShift() {
  const { profil, userAuth } = useAuth();
  const { tampilkanToast } = useToast();

  const [shift, setShift] = useState({ status: "NOT_STARTED" });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const loadShift = async () => {
    try {
      setLoading(true);
      const data = await ambilShiftAktif();
      setShift(data);
    } catch (error) {
      console.error(error);
      tampilkanToast("Gagal memuat status shift", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadShift();
  }, []);

  const handleBukaShift = async () => {
    try {
      setSubmitting(true);
      await bukaShift({
        ownerId: userAuth?.uid,
        ownerName: profil?.name || profil?.email || "Owner",
      });
      tampilkanToast("Shift berhasil dibuka", "success");
      await loadShift();
    } catch (error) {
      console.error(error);
      tampilkanToast("Gagal membuka shift", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleTutupShift = async () => {
    try {
      setSubmitting(true);
      await tutupShift({
        ownerId: userAuth?.uid,
        ownerName: profil?.name || profil?.email || "Owner",
      });
      tampilkanToast("Shift berhasil ditutup", "success");
      await loadShift();
    } catch (error) {
      console.error(error);
      tampilkanToast("Gagal menutup shift", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetShift = async () => {
    try {
      setSubmitting(true);
      await resetShiftNotStarted();
      tampilkanToast("Shift berhasil direset", "success");
      await loadShift();
    } catch (error) {
      console.error(error);
      tampilkanToast("Gagal reset shift", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AppLayout
      menu={menuOwner}
      title="Manajemen Shift"
      namaUser={profil?.name || profil?.email}
      role="Owner"
    >
      <div className="panel">
        {loading ? (
          <p>Memuat status shift...</p>
        ) : (
          <KartuInfoShift shift={shift} />
        )}
      </div>

      <div className="panel">
        <div className="panel-header">
          <div>
            <h3>Aksi Shift</h3>
            <p>Owner mengontrol status operasional shift kasir dari sini.</p>
          </div>
        </div>

        <div className="aksi-shift-grid">
          <Button onClick={handleBukaShift} disabled={submitting}>
            {submitting ? "Memproses..." : "Buka Shift"}
          </Button>

          <Button variant="secondary" onClick={handleTutupShift} disabled={submitting}>
            {submitting ? "Memproses..." : "Tutup Shift"}
          </Button>

          <Button variant="secondary" onClick={handleResetShift} disabled={submitting}>
            {submitting ? "Memproses..." : "Reset ke NOT_STARTED"}
          </Button>
        </div>
      </div>
    </AppLayout>
  );
}