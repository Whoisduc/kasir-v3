import { useEffect, useState } from "react";
import AppLayout from "../../components/layout/AppLayout";
import KartuStat from "../../components/umum/KartuStat";
import KartuInfoShift from "../../components/umum/KartuInfoShift";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Modal from "../../components/ui/Modal";
import useAuth from "../../hooks/useAuth";
import useToast from "../../hooks/useToast";
import {
  ambilShiftAktif,
  requestClosing,
} from "../../firebase/firestore";

const menuKasir = [
  { label: "Kasir", to: "/kasir" },
  { label: "Riwayat Transaksi", to: "/kasir/riwayat" },
];

export default function HalamanKasir() {
  const { profil, userAuth } = useAuth();
  const { tampilkanToast } = useToast();

  const [shift, setShift] = useState({ status: "NOT_STARTED" });
  const [loadingShift, setLoadingShift] = useState(true);
  const [modalClosingOpen, setModalClosingOpen] = useState(false);
  const [noteClosing, setNoteClosing] = useState("");
  const [submitting, setSubmitting] = useState(false);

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

  useEffect(() => {
    loadShift();
  }, []);

  const bisaTransaksi = shift?.status === "OPEN";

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
      title="Dashboard Kasir"
      namaUser={profil?.name || profil?.email}
      role="Karyawan"
      actions={
        shift?.status === "OPEN" ? (
          <Button variant="secondary" onClick={() => setModalClosingOpen(true)}>
            Request Closing
          </Button>
        ) : null
      }
    >
      <div className="grid-stat">
        <KartuStat judul="Status Shift" nilai={shift?.status || "NOT_STARTED"} />
        <KartuStat judul="Akses Transaksi" nilai={bisaTransaksi ? "Diizinkan" : "Terkunci"} />
        <KartuStat judul="Total Hari Ini" nilai="Rp0" />
        <KartuStat judul="Jumlah Transaksi" nilai="0" />
      </div>

      <div className="panel">
        {loadingShift ? (
          <p>Memuat shift...</p>
        ) : (
          <KartuInfoShift shift={shift} />
        )}
      </div>

      <div className="panel">
        <h3>Area kasir</h3>
        <p>
          {bisaTransaksi
            ? "Shift sedang OPEN. Pada tahap berikutnya kasir sudah bisa melakukan transaksi."
            : "Shift belum OPEN. Karyawan belum bisa melakukan transaksi sampai owner membuka shift."}
        </p>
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
              placeholder="Contoh: kasir sudah selesai, uang tunai sudah dihitung"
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