export default function KartuStat({ judul, nilai, keterangan }) {
  return (
    <div className="kartu-stat">
      <p className="kartu-stat-judul">{judul}</p>
      <h3 className="kartu-stat-nilai">{nilai}</h3>
      {keterangan && <span className="kartu-stat-keterangan">{keterangan}</span>}
    </div>
  );
}