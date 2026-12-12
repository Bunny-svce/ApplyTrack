export default function StatusBadge({ status }) {
  const cls = status?.toLowerCase() || 'applied';
  return <span className={`status-badge status-${cls}`}>{status}</span>;
}
