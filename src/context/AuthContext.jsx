import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase/config";
import { ambilUserByUid } from "../firebase/firestore";
import { logoutUser } from "../firebase/auth";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [userAuth, setUserAuth] = useState(null);
  const [profil, setProfil] = useState(null);
  const [loading, setLoading] = useState(true);

  const refreshProfil = useCallback(async (uid) => {
    if (!uid) {
      setProfil(null);
      return null;
    }

    const dataUser = await ambilUserByUid(uid);
    console.log("[auth] refreshProfil:", dataUser);
    setProfil(dataUser);
    return dataUser;
  }, []);

  const logout = useCallback(async () => {
    await logoutUser();
    setProfil(null);
    setUserAuth(null);
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      try {
        setLoading(true);
        console.log("[auth] firebaseUser:", firebaseUser);

        setUserAuth(firebaseUser);

        if (!firebaseUser) {
          console.log("[auth] tidak ada user login");
          setProfil(null);
          return;
        }

        const dataUser = await ambilUserByUid(firebaseUser.uid);
        console.log("[auth] dataUser dari Firestore:", dataUser);

        if (!dataUser) {
          console.warn("[auth] dokumen users tidak ditemukan");
          setProfil(null);
          return;
        }

        if (dataUser.isActive === false) {
          console.warn("[auth] user nonaktif");
          setProfil(null);
          return;
        }

        setProfil(dataUser);
      } catch (error) {
        console.error("[auth] gagal memuat auth:", error);
        setProfil(null);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const value = useMemo(
    () => ({
      userAuth,
      profil,
      loading,
      isAuthenticated: !!userAuth,
      refreshProfil,
      logout,
    }),
    [userAuth, profil, loading, refreshProfil, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}