import { useEffect, useState } from "react";
import AppLayout from "../../components/layout/AppLayout";
import Button from "../../components/ui/Button";
import Modal from "../../components/ui/Modal";
import Input from "../../components/ui/Input";
import TabelKosong from "../../components/umum/TabelKosong";
import formatTanggal from "../../utils/formatTanggal";
import useAuth from "../../hooks/useAuth";
import useToast from "../../hooks/useToast";
import {
  ambilClosingRequests,
  approveClosingRequest,
  rejectClosingRequest,
} from "../../firebase/firestore";

const menuOwner = [
  { label: "Dashboard", to: "/owner" },
  { label: "Produk", to: "/owner/produk" },
  { label: "Transaksi", to: "/owner/transaksi" },
  { label: "Closing", to: "/owner/closing" },
  { label: "Shift", to: "/owner/shift" },
];

export default function HalamanPersetujuanClosing() {
  const { profil, userAuth } = useAuth();
  const { tampilkanToast } = useToast();

  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [modalRejectOpen, setModalRejectOpen] = useState(false);
  const [rejectionNote, setRejectionNote] = useState("");

  const loadRequests = async () => {
    try {
      setLoading(true);
      const data = await ambilClosingRequests();
      setRequests(data);
    } catch (error) {
      console.error(error);
      tampilkanToast("Gagal memuat request closing", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const handleApprove = async (item) => {
    try {
      setSubmitting(true);
      await approveClosingRequest(item.id, {
        id: userAuth?.uid,
        name: profil?.name || profil?.email || "Owner",
      });
      tampilkanToast("Request closing berhasil di-approve", "success");
      await loadRequests();
    } catch (error) {
      console.error(error);
      tampilkanToast("Gagal approve closing", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleOpenReject = (item) => {
    setSelectedRequest(item);
    setModalRejectOpen(true);
  };

  const handleReject = async (e) => {
    e.preventDefault();

    if (!selectedRequest) return;

    try {
      setSubmitting(true);
      await rejectClosingRequest(
        selectedRequest.id,
        {
          id: userAuth?.uid,
          name: profil?.name || profil?.email || "Owner",
        },
        rejectionNote
      );
      tampilkanToast("Request closing berhasil ditolak", "success");
      setModalRejectOpen(false);
      setSelectedRequest(null);
      setRejectionNote("");
      await loadRequests();
    } catch (error) {
      console.error(error);
      tampilkanToast("Gagal reject closing", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AppLayout
      menu={menuOwner}
      title="Persetujuan Closing"
      namaUser={profil?.name || profil?.email}
      role="Owner"
    >
      <div className="panel">
        <div className="panel-header">
          <div>
            <h3>Daftar Request Closing</h3>
            <p>Owner meninjau request closing dari karyawan di halaman ini.</p>
          </div>
        </div>

        {loading ? (
          <p>Memuat request closing...</p>
        ) : !requests.length ? (
          <TabelKosong
            judul="Belum ada request closing"
            deskripsi="Request closing dari karyawan akan muncul di sini."
          />
        ) : (
          <div className="closing-list">
            {requests.map((item) => (
              <div key={item.id} className="closing-card">
                <div className="closing-card-header">
                  <div>
                    <h4>{item.requestedByName}</h4>
                    <p>{formatTanggal(item.createdAt?.toDate?.() || item.createdAt)}</p>
                  </div>

                  <span className={`closing-status status-${String(item.status).toLowerCase()}`}>
                    {item.status}
                  </span>
                </div>

                <div className="closing-card-body">
                  <div className="closing-info-grid">
                    <div className="closing-info-item">
                      <span>Requester ID</span>
                      <strong>{item.requestedById}</strong>
                    </div>

                    <div className="closing-info-item">
                      <span>Status</span>
                      <strong>{item.status}</strong>
                    </div>

                    <div className="closing-info-item full-span">
                      <span>Catatan</span>
                      <strong>{item.note || "-"}</strong>
                    </div>

                    {item.rejectionNote ? (
                      <div className="closing-info-item full-span">
                        <span>Catatan Rejection</span>
                        <strong>{item.rejectionNote}</strong>
                      </div>
                    ) : null}
                  </div>

                  {item.status === "PENDING" ? (
                    <div className="closing-actions">
                      <Button onClick={() => handleApprove(item)} disabled={submitting}>
                        {submitting ? "Memproses..." : "Approve"}
                      </Button>
                      <Button
                        variant="secondary"
                        onClick={() => handleOpenReject(item)}
                        disabled={submitting}
                      >
                        Reject
                      </Button>
                    </div>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Modal
        open={modalRejectOpen}
        title="Reject Request Closing"
        onClose={() => {
          setModalRejectOpen(false);
          setSelectedRequest(null);
          setRejectionNote("");
        }}
      >
        <form className="form-grid" onSubmit={handleReject}>
          <div className="full-span">
            <Input
              as="textarea"
              label="Catatan Penolakan"
              name="rejectionNote"
              placeholder="Contoh: kasir belum setor laporan uang tunai"
              value={rejectionNote}
              onChange={(e) => setRejectionNote(e.target.value)}
            />
          </div>

          <div className="modal-footer full-span">
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setModalRejectOpen(false);
                setSelectedRequest(null);
                setRejectionNote("");
              }}
            >
              Batal
            </Button>
            <Button type="submit" disabled={submitting}>
              {submitting ? "Memproses..." : "Reject Request"}
            </Button>
          </div>
        </form>
      </Modal>
    </AppLayout>
  );
}