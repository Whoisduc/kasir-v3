import { createContext, useCallback, useMemo, useState } from "react";
import Toast from "../components/ui/Toast";

export const ToastContext = createContext(null);

let toastId = 0;

export function ToastProvider({ children }) {
  const [daftarToast, setDaftarToast] = useState([]);

  const hapusToast = useCallback((id) => {
    setDaftarToast((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const tampilkanToast = useCallback((pesan, tipe = "info") => {
    const id = ++toastId;
    setDaftarToast((prev) => [...prev, { id, pesan, tipe }]);

    setTimeout(() => {
      setDaftarToast((prev) => prev.filter((item) => item.id !== id));
    }, 3200);
  }, []);

  const value = useMemo(
    () => ({
      tampilkanToast,
      hapusToast,
    }),
    [tampilkanToast, hapusToast]
  );

  return (
    <ToastContext.Provider value={value}>
      {children}

      <div className="toast-container">
        {daftarToast.map((item) => (
          <Toast
            key={item.id}
            pesan={item.pesan}
            tipe={item.tipe}
            onClose={() => hapusToast(item.id)}
          />
        ))}
      </div>
    </ToastContext.Provider>
  );
}