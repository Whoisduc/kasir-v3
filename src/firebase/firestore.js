import { doc, getDoc } from "firebase/firestore";
import { db } from "./config";

export async function ambilUserByUid(uid) {
  console.log("[firestore] ambilUserByUid uid:", uid);

  const userRef = doc(db, "users", uid);
  const snapshot = await getDoc(userRef);

  console.log("[firestore] snapshot.exists:", snapshot.exists());

  if (!snapshot.exists()) return null;

  const data = {
    id: snapshot.id,
    ...snapshot.data(),
  };

  console.log("[firestore] data user:", data);

  return data;
}