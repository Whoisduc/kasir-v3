export default function TabelKosong({ judul = "Belum ada data", deskripsi = "" }) {
  return (
    <div className="tabel-kosong">
      <h3>{judul}</h3>
      {deskripsi && <p>{deskripsi}</p>}
    </div>
  );
}