export default function formatTanggal(value) {
  if (!value) return "-";

  const tanggal = value instanceof Date ? value : new Date(value);

  return new Intl.DateTimeFormat("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(tanggal);
}