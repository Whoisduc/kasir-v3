import Button from "../ui/Button";
import formatRupiah from "../../utils/formatRupiah";

export default function KeranjangKasir({
  items = [],
  paymentMethod,
  onChangePaymentMethod,
  onTambahQty,
  onKurangQty,
  onHapusItem,
  onCheckout,
  disabledCheckout = false,
}) {
  const total = items.reduce((acc, item) => acc + item.price * item.qty, 0);
  const totalItems = items.reduce((acc, item) => acc + item.qty, 0);

  return (
    <div className="keranjang-panel">
      <div className="keranjang-header">
        <div>
          <h3>Keranjang</h3>
          <p>{totalItems} item dipilih</p>
        </div>
      </div>

      {!items.length ? (
        <div className="keranjang-kosong">
          <p>Belum ada produk di keranjang.</p>
        </div>
      ) : (
        <div className="keranjang-list">
          {items.map((item) => (
            <div className="keranjang-item" key={item.productId}>
              <div className="keranjang-item-main">
                <div className="keranjang-item-icon">{item.icon || "📦"}</div>
                <div>
                  <strong>{item.name}</strong>
                  <p>{formatRupiah(item.price)} / item</p>
                </div>
              </div>

              <div className="keranjang-item-row">
                    <div className="qty-control">
                        <button onClick={() => onKurangQty(item.productId)}>−</button>
                        <span>{item.qty}</span>
                        <button onClick={() => onTambahQty(item.productId)}>+</button>
                    </div>

                    <strong className="keranjang-subtotal">
                        {formatRupiah(item.price * item.qty)}
                    </strong>

                    <button
                        className="btn-hapus-item"
                        onClick={() => onHapusItem(item.productId)}
                    >
                        Hapus
                    </button>
                </div>
            </div>
          ))}
        </div>
      )}

      <div className="keranjang-payment">
        <label className="input-label">Metode Pembayaran</label>
        <div className="payment-method-group">
          <button
            type="button"
            className={`payment-method-btn ${paymentMethod === "cash" ? "active" : ""}`}
            onClick={() => onChangePaymentMethod("cash")}
          >
            Cash
          </button>
          <button
            type="button"
            className={`payment-method-btn ${paymentMethod === "qris" ? "active" : ""}`}
            onClick={() => onChangePaymentMethod("qris")}
          >
            QRIS
          </button>
        </div>
      </div>

      <div className="keranjang-summary">
        <div className="ringkasan-row">
          <span>Total Item</span>
          <strong>{totalItems}</strong>
        </div>
        <div className="ringkasan-row total">
          <span>Total</span>
          <strong>{formatRupiah(total)}</strong>
        </div>
      </div>

      <Button className="w-full" onClick={onCheckout} disabled={disabledCheckout}>
        Checkout
      </Button>
    </div>
  );
}