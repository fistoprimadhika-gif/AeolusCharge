export default function StatusChip({ status, label }) {
  const styles = {
    available: 'bg-emerald-wind/15 text-emerald-wind border-emerald-wind/30',
    full: 'bg-error/15 text-error border-error/30',
    busy: 'bg-amber-400/15 text-amber-400 border-amber-400/30',
  };

  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${styles[status] || styles.available}`}>
      {status === 'available' && (
        <span className="w-2 h-2 rounded-full bg-emerald-wind animate-pulse-dot" />
      )}
      {status === 'full' && (
        <span className="w-2 h-2 rounded-full bg-error" />
      )}
      {status === 'busy' && (
        <span className="w-2 h-2 rounded-full bg-amber-400" />
      )}
      {label}
    </span>
  );
}
