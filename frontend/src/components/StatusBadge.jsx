const STATUS_TONES = {
  Nouă: 'info',
  'Necesită clarificări': 'warning',
  'Gata pentru ofertare': 'success',
  'În producție': 'info',
  Confirmată: 'success',
  'Gata de livrare': 'success',
};

function StatusBadge({ status }) {
  const tone = STATUS_TONES[status] ?? 'neutral';
  return <span className={`status-badge status-badge--${tone}`}>{status}</span>;
}

export default StatusBadge;
