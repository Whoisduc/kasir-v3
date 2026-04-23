import Button from "../ui/Button";
import formatRupiah from "../../utils/formatRupiah";

export default function KartuProdukKasir({ item, onTambah }) {
  if (!item) return null;

  return (
    <div className="kasir-produk-card">
      <div className="kasir-produk-icon">{item.icon || "📦"}</div>

      <div className="kasir-produk-content">
        <h4>{item.name}</h4>
        <p>{item.desc || "-"}</p>

        <div className="kasir-produk-meta">
          <span>{item.category || "-"}</span>
          <span>Stok: {item.stock ?? 0}</span>
        </div>

        <div className="kasir-produk-footer">
          <strong>{formatRupiah(item.price || 0)}</strong>
          <Button onClick={() => onTambah(item)}>Tambah</Button>
        </div>
      </div>
    </div>
  );
}