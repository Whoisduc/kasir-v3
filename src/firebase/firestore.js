import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  limit,
  runTransaction,
} from "firebase/firestore";
import { db } from "./config";

/* =========================
   USER
========================= */

export async function ambilUserByUid(uid) {
  const userRef = doc(db, "users", uid);
  const snapshot = await getDoc(userRef);

  if (!snapshot.exists()) return null;

  return {
    id: snapshot.id,
    ...snapshot.data(),
  };
}

export async function simpanUser({
  uid,
  name,
  email,
  role = "employee",
  isActive = true,
}) {
  const userRef = doc(db, "users", uid);

  await setDoc(
    userRef,
    {
      name,
      email,
      role,
      isActive,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
}

/* =========================
   PRODUCTS
========================= */

const productsRef = collection(db, "products");

export async function ambilSemuaProduk() {
  const q = query(productsRef, orderBy("createdAt", "desc"));
  const snapshot = await getDocs(q);

  return snapshot.docs.map((item) => ({
    id: item.id,
    ...item.data(),
  }));
}

export async function tambahProduk(payload) {
  const data = {
    name: payload.name.trim(),
    price: Number(payload.price),
    category: payload.category.trim(),
    desc: payload.desc.trim(),
    icon: payload.icon.trim() || "📦",
    stock: Number(payload.stock),
    isActive: payload.isActive ?? true,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  const result = await addDoc(productsRef, data);
  return result.id;
}

export async function updateProduk(productId, payload) {
  const productRef = doc(db, "products", productId);

  await updateDoc(productRef, {
    name: payload.name.trim(),
    price: Number(payload.price),
    category: payload.category.trim(),
    desc: payload.desc.trim(),
    icon: payload.icon.trim() || "📦",
    stock: Number(payload.stock),
    isActive: payload.isActive ?? true,
    updatedAt: serverTimestamp(),
  });
}

export async function hapusProduk(productId) {
  const productRef = doc(db, "products", productId);
  await deleteDoc(productRef);
}

export async function updateStatusProduk(productId, isActive) {
  const productRef = doc(db, "products", productId);
  await updateDoc(productRef, {
    isActive,
    updatedAt: serverTimestamp(),
  });
}

export async function updateStokProduk(productId, stock) {
  const productRef = doc(db, "products", productId);
  await updateDoc(productRef, {
    stock: Number(stock),
    updatedAt: serverTimestamp(),
  });
}

export async function seedProdukDefault() {
  const daftarProduk = [
    {
      name: "Americano",
      price: 18000,
      category: "Minuman",
      desc: "Kopi hitam tanpa gula",
      icon: "☕",
      stock: 30,
      isActive: true,
    },
    {
      name: "Cappuccino",
      price: 22000,
      category: "Minuman",
      desc: "Kopi susu dengan foam lembut",
      icon: "🥤",
      stock: 25,
      isActive: true,
    },
    {
      name: "Croissant",
      price: 17000,
      category: "Makanan",
      desc: "Pastry renyah untuk teman kopi",
      icon: "🥐",
      stock: 15,
      isActive: true,
    },
    {
      name: "French Fries",
      price: 20000,
      category: "Makanan",
      desc: "Kentang goreng gurih",
      icon: "🍟",
      stock: 20,
      isActive: true,
    },
  ];

  const promises = daftarProduk.map((item) =>
    addDoc(productsRef, {
      ...item,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    })
  );

  await Promise.all(promises);
}

/* =========================
   SHIFT
========================= */

const shiftDocRef = doc(db, "app_settings", "shift");
const closingRequestsRef = collection(db, "closing_requests");

export async function ambilShiftAktif() {
  const snapshot = await getDoc(shiftDocRef);

  if (!snapshot.exists()) {
    return {
      status: "NOT_STARTED",
    };
  }

  return {
    id: snapshot.id,
    ...snapshot.data(),
  };
}

export async function bukaShift({ ownerId, ownerName }) {
  await setDoc(
    shiftDocRef,
    {
      status: "OPEN",
      openedById: ownerId,
      openedByName: ownerName,
      openedAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      lastAction: "OPEN_SHIFT",
    },
    { merge: true }
  );
}

export async function tutupShift({ ownerId, ownerName }) {
  await setDoc(
    shiftDocRef,
    {
      status: "CLOSED",
      closedById: ownerId,
      closedByName: ownerName,
      closedAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      lastAction: "CLOSE_SHIFT",
    },
    { merge: true }
  );
}

export async function setShiftClosingRequested() {
  await setDoc(
    shiftDocRef,
    {
      status: "CLOSING_REQUESTED",
      updatedAt: serverTimestamp(),
      lastAction: "REQUEST_CLOSING",
    },
    { merge: true }
  );
}

export async function resetShiftNotStarted() {
  await setDoc(
    shiftDocRef,
    {
      status: "NOT_STARTED",
      updatedAt: serverTimestamp(),
      lastAction: "RESET_SHIFT",
    },
    { merge: true }
  );
}

/* =========================
   CLOSING REQUESTS
========================= */

export async function ambilClosingRequests() {
  const q = query(closingRequestsRef, orderBy("createdAt", "desc"));
  const snapshot = await getDocs(q);

  return snapshot.docs.map((item) => ({
    id: item.id,
    ...item.data(),
  }));
}

export async function ambilClosingRequestPendingTerbaru() {
  const q = query(
    closingRequestsRef,
    where("status", "==", "PENDING"),
    orderBy("createdAt", "desc"),
    limit(1)
  );

  const snapshot = await getDocs(q);

  if (snapshot.empty) return null;

  const item = snapshot.docs[0];
  return {
    id: item.id,
    ...item.data(),
  };
}

export async function requestClosing({
  requestedById,
  requestedByName,
  note = "",
}) {
  await addDoc(closingRequestsRef, {
    requestedById,
    requestedByName,
    note: note.trim(),
    status: "PENDING",
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  await setShiftClosingRequested();
}

export async function approveClosingRequest(requestId, owner) {
  const requestRef = doc(db, "closing_requests", requestId);

  await updateDoc(requestRef, {
    status: "APPROVED",
    approvedById: owner.id,
    approvedByName: owner.name,
    approvedAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  await tutupShift({
    ownerId: owner.id,
    ownerName: owner.name,
  });
}

export async function rejectClosingRequest(requestId, owner, note = "") {
  const requestRef = doc(db, "closing_requests", requestId);

  await updateDoc(requestRef, {
    status: "REJECTED",
    rejectedById: owner.id,
    rejectedByName: owner.name,
    rejectedAt: serverTimestamp(),
    rejectionNote: note.trim(),
    updatedAt: serverTimestamp(),
  });

  await setDoc(
    shiftDocRef,
    {
      status: "OPEN",
      updatedAt: serverTimestamp(),
      lastAction: "REJECT_CLOSING",
    },
    { merge: true }
  );
}

/* =========================
   CASHIER / TRANSACTIONS
========================= */

export async function ambilProdukAktifUntukKasir() {
  const q = query(
    collection(db, "products"),
    where("isActive", "==", true),
    orderBy("createdAt", "desc")
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((item) => ({
    id: item.id,
    ...item.data(),
  }));
}

export async function checkoutTransaksi({
  items,
  paymentMethod,
  cashierId,
  cashierName,
}) {
  if (!items?.length) {
    throw new Error("Keranjang kosong");
  }

  const transaksiRef = doc(collection(db, "transactions"));
  const shiftRef = doc(db, "app_settings", "shift");

  await runTransaction(db, async (transaction) => {
    // =========================
    // 1) READ SEMUA DULU
    // =========================
    const shiftSnap = await transaction.get(shiftRef);

    if (!shiftSnap.exists()) {
      throw new Error("Shift belum dimulai");
    }

    const shiftData = shiftSnap.data();

    if (shiftData.status !== "OPEN") {
      throw new Error("Shift tidak OPEN");
    }

    // Ambil semua dokumen produk dulu, TANPA write
    const productEntries = [];
    for (const item of items) {
      const productRef = doc(db, "products", item.productId);
      const productSnap = await transaction.get(productRef);

      productEntries.push({
        cartItem: item,
        productRef,
        productSnap,
      });
    }

    // =========================
    // 2) VALIDASI + HITUNG
    // =========================
    let total = 0;
    let totalItems = 0;
    const finalItems = [];
    const updates = [];

    for (const entry of productEntries) {
      const { cartItem, productRef, productSnap } = entry;

      if (!productSnap.exists()) {
        throw new Error(`Produk ${cartItem.name} tidak ditemukan`);
      }

      const productData = productSnap.data();
      const stokSaatIni = Number(productData.stock || 0);
      const qty = Number(cartItem.qty || 0);

      if (!productData.isActive) {
        throw new Error(`Produk ${productData.name} sedang nonaktif`);
      }

      if (qty <= 0) {
        throw new Error(`Qty produk ${productData.name} tidak valid`);
      }

      if (stokSaatIni < qty) {
        throw new Error(`Stok ${productData.name} tidak cukup`);
      }

      const harga = Number(productData.price || 0);
      const subtotal = harga * qty;

      total += subtotal;
      totalItems += qty;

      finalItems.push({
        productId: cartItem.productId,
        name: productData.name,
        price: harga,
        qty,
        subtotal,
        icon: productData.icon || "📦",
        category: productData.category || "",
      });

      updates.push({
        ref: productRef,
        newStock: stokSaatIni - qty,
      });
    }

    // =========================
    // 3) WRITE SETELAH SEMUA READ SELESAI
    // =========================
    for (const item of updates) {
      transaction.update(item.ref, {
        stock: item.newStock,
        updatedAt: serverTimestamp(),
      });
    }

    transaction.set(transaksiRef, {
      items: finalItems,
      total,
      totalItems,
      paymentMethod,
      cashierId,
      cashierName,
      createdAt: serverTimestamp(),
    });
  });

  return transaksiRef.id;
}