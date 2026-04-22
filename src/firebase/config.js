import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// config dari Firebase kamu (sudah benar, saya pakai yang kamu kirim)
const firebaseConfig = {
  apiKey: "AIzaSyBL7lglWE567cePjCXm7CIdXhHIBKKdJsI",
  authDomain: "kasir-v3-8c38b.firebaseapp.com",
  projectId: "kasir-v3-8c38b",
  storageBucket: "kasir-v3-8c38b.firebasestorage.app",
  messagingSenderId: "995985516656",
  appId: "1:995985516656:web:0484f3f1dfab788650ecb5",
};

// init app
const app = initializeApp(firebaseConfig);

// 🔥 INI YANG KURANG TADI
const auth = getAuth(app);
const db = getFirestore(app);

// export
export { app, auth, db };
export default app;