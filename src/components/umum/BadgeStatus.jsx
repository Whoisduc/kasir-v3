export default function BadgeStatus({ status }) {
  const className = `badge-status badge-${String(status).toLowerCase()}`;

  return <span className={className}>{status}</span>;
}