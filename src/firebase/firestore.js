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
} from "firebase/firestore";
import { db } from "./config";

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