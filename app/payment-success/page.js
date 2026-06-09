'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import GlassCard from '@/components/GlassCard';

export default function PaymentSuccessPage() {
  const router = useRouter();
  const [showCheck, setShowCheck] = useState(false);

  useEffect(() => {
    setTimeout(() => setShowCheck(true), 300);
  }, []);

  const now = new Date();
  const timestamp = now.toLocaleString('id-ID', {
    day: 'numeric', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-5 relative">
      {/* Background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-emerald-wind/10 animate-pulse-orb blur-3xl" />

      {/* Checkmark animation */}
      <div className="relative z-10 mb-6">
        <svg width="100" height="100" viewBox="0 0 100 100" className="neon-glow">
          {/* Circle */}
          <circle
            cx="50" cy="50" r="45"
            fill="none"
            stroke="#4edea3"
            strokeWidth="3"
            strokeDasharray="283"
            strokeDashoffset={showCheck ? '0' : '283'}
            style={{ transition: 'stroke-dashoffset 1s ease-out' }}
          />
          {/* Checkmark */}
          <path
            d="M30 50 L45 65 L70 35"
            fill="none"
            stroke="#4edea3"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="50"
            strokeDashoffset={showCheck ? '0' : '50'}
            style={{ transition: 'stroke-dashoffset 0.8s ease-out 0.8s' }}
          />
        </svg>
      </div>

      {/* Title */}
      <h1 className="relative z-10 text-2xl font-semibold text-on-surface mb-2 animate-fade-in" style={{ animationDelay: '1s' }}>
        Pembayaran Berhasil! 🎉
      </h1>

      {/* Token amount */}
      <p className="relative z-10 text-3xl font-bold text-emerald-wind neon-text mb-6 animate-fade-in" style={{ animationDelay: '1.2s' }}>
        +50,000 e-kWh
      </p>

      {/* Summary card */}
      <GlassCard className="relative z-10 w-full max-w-sm animate-slide-up" style={{ animationDelay: '1.4s' }}>
        <div className="space-y-3">
          {[
            { label: 'Nominal Bayar', value: 'Rp 42.500' },
            { label: 'Token Ditambahkan', value: '50.000 kWh' },
            { label: 'Metode', value: 'GoPay' },
            { label: 'Waktu', value: timestamp },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between">
              <span className="text-xs text-on-surface-variant">{item.label}</span>
              <span className="text-sm font-medium text-on-surface">{item.value}</span>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Green fact */}
      <div className="relative z-10 mt-4 w-full max-w-sm glass-card-gradient !bg-emerald-wind/5 p-3 text-center animate-fade-in" style={{ animationDelay: '1.6s' }}>
        <p className="text-xs text-emerald-wind">🌬️ 50 kWh dari angin = mencegah 35 kg CO₂</p>
      </div>

      {/* Buttons */}
      <div className="relative z-10 w-full max-w-sm mt-6 space-y-3 animate-fade-in" style={{ animationDelay: '1.8s' }}>
        <button
          onClick={() => router.push('/charging')}
          className="w-full py-3.5 bg-emerald-wind text-on-emerald font-semibold rounded-xl neon-box haptic-press hover:brightness-110 transition-all"
        >
          Mulai Pengisian Sekarang
        </button>
        <button
          onClick={() => router.push('/home')}
          className="w-full py-3.5 border border-emerald-wind/30 text-emerald-wind font-semibold rounded-xl haptic-press hover:bg-emerald-wind/10 transition-all"
        >
          Kembali ke Beranda
        </button>
      </div>
    </div>
  );
}
