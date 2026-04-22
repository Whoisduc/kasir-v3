import { Link } from "react-router-dom";
import Button from "../../components/ui/Button";

export default function HalamanAksesDitolak() {
  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-heading">
          <h2>Akses Ditolak</h2>
          <p>
            Akun Anda tidak memiliki izin untuk membuka halaman ini atau sedang
            tidak aktif.
          </p>
        </div>

        <Link to="/login">
          <Button className="w-full">Kembali ke Login</Button>
        </Link>
      </div>
    </div>
  );
}