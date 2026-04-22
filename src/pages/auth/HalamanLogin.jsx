import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import useAuth from "../../hooks/useAuth";
import useToast from "../../hooks/useToast";
import { loginDenganEmail } from "../../firebase/auth";

export default function HalamanLogin() {
  const { isAuthenticated, profil, loading } = useAuth();
  const { tampilkanToast } = useToast();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    console.log("[login] state:", { loading, isAuthenticated, profil });
  }, [loading, isAuthenticated, profil]);

  if (!loading && isAuthenticated && profil?.role === "owner") {
    console.log("[login] redirect ke /owner");
    return <Navigate to="/owner" replace />;
  }

  if (!loading && isAuthenticated && profil?.role === "employee") {
    console.log("[login] redirect ke /kasir");
    return <Navigate to="/kasir" replace />;
  }

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      tampilkanToast("Email dan password wajib diisi", "warning");
      return;
    }

    try {
      setSubmitting(true);
      const user = await loginDenganEmail(form.email, form.password);
      console.log("[login] user berhasil login:", user);
      tampilkanToast("Login berhasil", "success");
    } catch (error) {
      console.error("[login] error login:", error);
      tampilkanToast("Login gagal. Periksa email atau password.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-brand">
          <div className="brand-logo besar">P</div>
          <div>
            <h1>POS SaaS</h1>
            <p>Sistem point of sale modern berbasis web</p>
          </div>
        </div>

        <div className="login-heading">
          <h2>Masuk ke sistem</h2>
          <p>Gunakan email dan password yang sudah terdaftar.</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <Input
            label="Email"
            name="email"
            type="email"
            placeholder="nama@email.com"
            value={form.email}
            onChange={handleChange}
          />

          <Input
            label="Password"
            name="password"
            type="password"
            placeholder="Masukkan password"
            value={form.password}
            onChange={handleChange}
          />

          <Button type="submit" className="w-full" disabled={submitting}>
            {submitting ? "Memproses..." : "Login"}
          </Button>
        </form>
      </div>
    </div>
  );
}