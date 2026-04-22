export default function Toast({ pesan, tipe = "info", onClose }) {
  return (
    <div className={`toast toast-${tipe}`}>
      <div className="toast-content">
        <strong className="toast-title">{tipe.toUpperCase()}</strong>
        <p className="toast-message">{pesan}</p>
      </div>
      <button className="toast-close" onClick={onClose}>
        ✕
      </button>
    </div>
  );
}