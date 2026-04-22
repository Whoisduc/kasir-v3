import { useState } from "react";
import BadgeStatus from "./BadgeStatus";
import formatRupiah from "../../utils/formatRupiah";

function MenuAksiProduk({
  item,
  onEdit,
  onDelete,
  onToggleStatus,
  onUpdateStok,
}) {
  const [open, setOpen] = useState(false);

  const handleAction = (callback) => {
    callback(item);
    setOpen(false);
  };

  return (
    <div className="menu-aksi-wrapper">
      <button
        type="button"
        className="menu-aksi-trigger"
        onClick={() => setOpen((prev) => !prev)}
      >
        ⋮
      </button>

      {open ? (
        <>
          <div className="menu-aksi-backdrop" onClick={() => setOpen(false)} />
          <div className="menu-aksi-dropdown">
            <button type="button" onClick={() => handleAction(onEdit)}>
              Edit Produk
            </button>
            <button type="button" onClick={() => handleAction(onUpdateStok)}>
              Update Stok
            </button>
            <button type="button" onClick={() => handleAction(onToggleStatus)}>
              {item.isActive ? "Nonaktifkan Produk" : "Aktifkan Produk"}
            </button>
            <button
              type="button"
              className="danger"
              onClick={() => handleAction(onDelete)}
            >
              Hapus Produk
            </button>
          </div>
        </>
      ) : null}
    </div>
  );
}

function TabelDesktop({
  data,
  onEdit,
  onDelete,
  onToggleStatus,
  onUpdateStok,
}) {
  return (
    <div className="produk-desktop-wrap">
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Produk</th>
              <th>Kategori</th>
              <th>Harga</th>
              <th>Stok</th>
              <th>Status</th>
              <th style={{ width: "90px" }}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr key={item.id}>
                <td>
                  <div className="produk-cell">
                    <div className="produk-icon">{item.icon || "📦"}</div>
                    <div>
                      <strong>{item.name}</strong>
                      <p>{item.desc || "-"}</p>
                    </div>
                  </div>
                </td>
                <td>{item.category}</td>
                <td>{formatRupiah(item.price || 0)}</td>
                <td>{item.stock ?? 0}</td>
                <td>
                  <BadgeStatus status={item.isActive ? "OPEN" : "CLOSED"} />
                </td>
                <td>
                  <MenuAksiProduk
                    item={item}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    onToggleStatus={onToggleStatus}
                    onUpdateStok={onUpdateStok}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function GridMobile({
  data,
  onEdit,
  onDelete,
  onToggleStatus,
  onUpdateStok,
}) {
  return (
    <div className="produk-mobile-wrap">
      <div className="produk-grid-mobile">
        {data.map((item) => (
          <div className="produk-card" key={item.id}>
            <div className="produk-card-header">
              <MenuAksiProduk
                item={item}
                onEdit={onEdit}
                onDelete={onDelete}
                onToggleStatus={onToggleStatus}
                onUpdateStok={onUpdateStok}
              />
            </div>

            <div className="produk-card-body">
              <div className="produk-card-icon">{item.icon || "📦"}</div>
              <h4 className="produk-card-nama">{item.name}</h4>
              <p className="produk-card-desc">{item.desc || "-"}</p>

              <div className="produk-card-meta">
                <div className="produk-meta-item">
                  <span>Kategori</span>
                  <strong>{item.category || "-"}</strong>
                </div>

                <div className="produk-meta-item">
                  <span>Harga</span>
                  <strong>{formatRupiah(item.price || 0)}</strong>
                </div>

                <div className="produk-meta-item">
                  <span>Stok</span>
                  <strong>{item.stock ?? 0}</strong>
                </div>

                <div className="produk-meta-item">
                  <span>Status</span>
                  <div>
                    <BadgeStatus status={item.isActive ? "OPEN" : "CLOSED"} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function TabelProduk({
  data = [],
  onEdit,
  onDelete,
  onToggleStatus,
  onUpdateStok,
}) {
  if (!data.length) {
    return (
      <div className="tabel-kosong">
        <h3>Belum ada produk</h3>
        <p>Tambahkan produk pertama untuk mulai mengelola katalog POS.</p>
      </div>
    );
  }

  return (
    <>
      <TabelDesktop
        data={data}
        onEdit={onEdit}
        onDelete={onDelete}
        onToggleStatus={onToggleStatus}
        onUpdateStok={onUpdateStok}
      />

      <GridMobile
        data={data}
        onEdit={onEdit}
        onDelete={onDelete}
        onToggleStatus={onToggleStatus}
        onUpdateStok={onUpdateStok}
      />
    </>
  );
}