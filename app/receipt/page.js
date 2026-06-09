'use client';
import { useRouter } from 'next/navigation';
import GlassCard from '@/components/GlassCard';
import { chargingSession, user } from '@/lib/data';

export default function ReceiptPage() {
  const router = useRouter();
  const co2Prevented = (chargingSession.energyAdded * 0.7).toFixed(1);

  return (
    <div className="min-h-screen flex flex-col items-center px-5 py-12 relative">
      {/* Background glow */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-48 h-48 rounded-full bg-emerald-wind/5 blur-3xl" />

      {/* Header */}
      <div className="relative z-10 flex flex-col items-center mb-6 animate-fade-in">
        <div className="w-16 h-16 rounded-full bg-emerald-wind/10 flex items-center justify-center mb-3">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4edea3" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h1 className="text-2xl font-semibold gradient-text">Sesi Selesai</h1>
      </div>

      {/* Receipt Card */}
      <div className="relative z-10 w-full max-w-sm animate-slide-up" style={{ animationDelay: '0.2s' }}>
        <GlassCard className="!rounded-2xl overflow-hidden">
          {/* Dashed top border for receipt feel */}
          <div className="border-b-2 border-dashed border-white/10 -mx-4 -mt-4 mb-4 pb-4 pt-4 px-4">
            <div className="flex items-center justify-between">
              <span className="text-xs text-on-surface-variant font-medium uppercase tracking-wider">Struk Digital</span>
              <span className="text-xs text-outline">#{Math.floor(Math.random() * 9000 + 1000)}</span>
            </div>
          </div>

          <div className="space-y-3">
            {[
              { label: 'Stasiun', value: chargingSession.station },
              { label: 'Slot', value: `${chargingSession.slot} — ${chargingSession.slotType}` },
              { label: 'Durasi', value: chargingSession.duration },
              { label: 'Energi', value: `${chargingSession.energyAdded} kWh`, highlight: true },
              { label: 'Biaya', value: `Rp ${chargingSession.cost.toLocaleString('id-ID')}`, highlight: true },
              { label: 'Metode', value: 'e-kWh Token' },
              { label: 'Mulai', value: chargingSession.startTime },
              { label: 'Selesai', value: chargingSession.endTime },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between">
                <span className="text-xs text-on-surface-variant">{item.label}</span>
                <span className={`text-sm font-medium ${item.highlight ? 'text-emerald-wind' : 'text-on-surface'}`}>
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Green Impact Box */}
      <div className="relative z-10 w-full max-w-sm mt-4 animate-slide-up" style={{ animationDelay: '0.4s' }}>
        <div className="glass-card-gradient !bg-emerald-wind/5 border border-emerald-wind/20 p-4 text-center">
          <p className="text-sm font-medium text-emerald-wind mb-1">
            💨 Kamu baru saja mencegah {co2Prevented} kg CO₂ masuk atmosfer
          </p>
          <p className="text-xs text-on-surface-variant">
            Total CO₂ dicegah: <span className="text-emerald-wind font-semibold">{user.co2SavedTotal} kg</span>
          </p>
        </div>
      </div>

      {/* Buttons */}
      <div className="relative z-10 w-full max-w-sm mt-6 space-y-3 animate-slide-up" style={{ animationDelay: '0.6s' }}>
        <button className="w-full py-3.5 border border-emerald-wind/30 text-emerald-wind font-semibold rounded-xl haptic-press hover:bg-emerald-wind/10 transition-all flex items-center justify-center gap-2">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          Unduh Struk PDF
        </button>
        <button className="w-full py-3.5 border border-cyber-blue/30 text-cyber-blue font-semibold rounded-xl haptic-press hover:bg-cyber-blue/10 transition-all flex items-center justify-center gap-2">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
          Bagikan ke Sosial Media
        </button>
        <button
          onClick={() => router.push('/home')}
          className="w-full py-3.5 glass-card text-on-surface font-semibold rounded-xl haptic-press hover:border-white/15 transition-all"
        >
          Kembali ke Beranda
        </button>
      </div>
    </div>
  );
}
