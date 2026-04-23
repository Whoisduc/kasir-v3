import BadgeStatus from "./BadgeStatus";
import formatTanggal from "../../utils/formatTanggal";

export default function KartuInfoShift({ shift }) {
  return (
    <div className="kartu-info-shift">
      <div className="kartu-info-shift-header">
        <div>
          <p className="kartu-info-shift-label">Status Shift Saat Ini</p>
          <h3 className="kartu-info-shift-title">{shift?.status || "NOT_STARTED"}</h3>
        </div>
        <BadgeStatus status={shift?.status || "NOT_STARTED"} />
      </div>

      <div className="kartu-info-shift-grid">
        <div className="kartu-info-item">
          <span>Dibuka Oleh</span>
          <strong>{shift?.openedByName || "-"}</strong>
        </div>

        <div className="kartu-info-item">
          <span>Waktu Dibuka</span>
          <strong>{formatTanggal(shift?.openedAt?.toDate?.() || shift?.openedAt || null)}</strong>
        </div>

        <div className="kartu-info-item">
          <span>Aksi Terakhir</span>
          <strong>{shift?.lastAction || "-"}</strong>
        </div>

        <div className="kartu-info-item">
          <span>Terakhir Diperbarui</span>
          <strong>{formatTanggal(shift?.updatedAt?.toDate?.() || shift?.updatedAt || null)}</strong>
        </div>
      </div>
    </div>
  );
}