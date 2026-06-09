export default function GlassCard({ children, className = '', glow = false, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`glass-card-gradient p-4 ${glow ? 'neon-box border-emerald-wind/30' : ''} ${onClick ? 'cursor-pointer haptic-press' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
