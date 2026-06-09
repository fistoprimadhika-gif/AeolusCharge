'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import GlassCard from '@/components/GlassCard';

const steps = [
  { label: 'Mendeteksi kendaraan', duration: 1500 },
  { label: 'Membaca BMS...', duration: 2500 },
  { label: 'Konfirmasi sesi', duration: 1000 },
];

const vehicleData = [
  { label: 'Target SoC', value: '90%', color: 'cyber-blue', type: 'slider' },
  { label: 'Battery Health', value: '98%', sub: 'Baik', color: 'emerald-wind' },
  { label: 'Temp Baterai', value: '27°C', sub: 'Normal', color: 'emerald-wind' },
  { label: 'Est. Range After', value: '280 km', sub: '', color: 'cyber-blue' },
];

export default function HandshakePage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [showData, setShowData] = useState([false, false, false, false]);
  const [targetSoC, setTargetSoC] = useState(90);

  useEffect(() => {
    let timeout;
    if (currentStep < steps.length) {
      timeout = setTimeout(() => {
        if (currentStep < steps.length - 1) {
          setCurrentStep(currentStep + 1);
        } else {
          setCompleted(true);
        }
      }, steps[currentStep].duration);
    }
    return () => clearTimeout(timeout);
  }, [currentStep]);

  useEffect(() => {
    if (currentStep >= 1) {
      vehicleData.forEach((_, idx) => {
        setTimeout(() => {
          setShowData(prev => {
            const next = [...prev];
            next[idx] = true;
            return next;
          });
        }, 500 + idx * 300);
      });
    }
  }, [currentStep]);

  return (
    <div className="min-h-screen flex flex-col relative">
      {/* Top bar */}
      <header className="fixed top-0 left-0 right-0 glass-topbar z-50">
        <div className="max-w-md mx-auto flex items-center justify-between h-14 px-5">
          <button onClick={() => router.back()} className="text-sm text-error font-medium haptic-press">Batal</button>
          <span className="text-lg font-bold gradient-text">AeolusCharge</span>
          <div className="w-12" />
        </div>
      </header>

      <main className="flex-1 pt-14 pb-6 max-w-md mx-auto w-full px-5 flex flex-col items-center">
        {/* Animated Connection Visual */}
        <div className="relative w-56 h-56 flex items-center justify-center mt-8 mb-6">
          {/* Outer ring */}
          <div className="absolute inset-0 rounded-full border-2 border-emerald-wind/20 animate-rotate-slow" />
          <div className="absolute inset-3 rounded-full border border-cyber-blue/15 animate-rotate-fast" style={{ animationDirection: 'reverse' }} />
          <div className="absolute inset-6 rounded-full border border-emerald-wind/10 animate-rotate-slow" style={{ animationDelay: '1s' }} />

          {/* Connecting dots */}
          <div className="absolute top-1/2 left-0 right-0 flex items-center justify-between px-8 -translate-y-1/2">
            {[0, 1, 2, 3, 4].map(i => (
              <div
                key={i}
                className="w-1.5 h-1.5 rounded-full bg-emerald-wind"
                style={{ animation: `connecting-dots 1.5s ease-in-out infinite`, animationDelay: `${i * 0.2}s` }}
              />
            ))}
          </div>

          {/* Center car icon */}
          <div className="relative z-10 w-20 h-20 rounded-full bg-surface-container flex items-center justify-center border border-white/10">
            <svg width="40" height="40" viewBox="0 0 48 48" fill="none">
              <rect x="8" y="20" width="32" height="14" rx="4" stroke="#4edea3" strokeWidth="2" />
              <path d="M14 20L18 12H30L34 20" stroke="#4edea3" strokeWidth="2" strokeLinecap="round" />
              <circle cx="16" cy="34" r="2.5" stroke="#4edea3" strokeWidth="1.5" />
              <circle cx="32" cy="34" r="2.5" stroke="#4edea3" strokeWidth="1.5" />
              <path d="M22 24L20 28H28L26 24" stroke="#89ceff" strokeWidth="1.5" />
            </svg>
          </div>

          {/* Outer glow */}
          <div className="absolute inset-0 rounded-full bg-emerald-wind/5 animate-pulse-orb blur-xl" />
        </div>

        {/* Status text */}
        <div className="text-center mb-6">
          <h2 className={`text-xl font-semibold mb-1 transition-all duration-300 ${
            completed ? 'text-emerald-wind neon-text' : 'gradient-text animate-neon-pulse'
          }`}>
            {completed ? 'Handshake Berhasil!' : 'Establishing Handshake'}
          </h2>
          <p className="text-xs text-on-surface-variant">
            {completed
              ? 'Kendaraan siap untuk pengisian.'
              : 'Negosiasi protokol aman dengan sistem manajemen kendaraan.'}
          </p>
        </div>

        {/* Vehicle Data Cards */}
        <div className="w-full grid grid-cols-2 gap-3 mb-6">
          {vehicleData.map((data, idx) => (
            <div
              key={idx}
              className={`transition-all duration-500 ${showData[idx] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              {showData[idx] ? (
                <GlassCard className="!p-3">
                  <p className="text-[10px] text-on-surface-variant mb-1">{data.label}</p>
                  {data.type === 'slider' ? (
                    <>
                      <p className="text-lg font-bold text-cyber-blue">{targetSoC}%</p>
                      <input
                        type="range"
                        min="50"
                        max="100"
                        value={targetSoC}
                        onChange={(e) => setTargetSoC(parseInt(e.target.value))}
                        className="w-full mt-1"
                      />
                    </>
                  ) : (
                    <>
                      <p className={`text-lg font-bold text-${data.color}`}>{data.value}</p>
                      {data.sub && <p className="text-[10px] text-emerald-container">{data.sub}</p>}
                    </>
                  )}
                </GlassCard>
              ) : (
                <div className="glass-card-gradient !p-3 h-20 overflow-hidden">
                  <div className="w-full h-full rounded-lg bg-gradient-to-r from-surface-high/50 via-surface-highest/50 to-surface-high/50 animate-shimmer" style={{ backgroundSize: '200% 100%' }} />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Status Steps */}
        <div className="w-full space-y-3 mb-8">
          {steps.map((step, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <div className="w-7 h-7 flex items-center justify-center flex-shrink-0">
                {idx < currentStep || (idx === currentStep && completed) ? (
                  <span className="text-lg">✅</span>
                ) : idx === currentStep ? (
                  <div className="w-5 h-5 border-2 border-cyber-blue border-t-transparent rounded-full animate-spin" />
                ) : (
                  <div className="w-5 h-5 rounded-md border border-surface-highest" />
                )}
              </div>
              <span className={`text-sm ${
                idx < currentStep || (idx === currentStep && completed)
                  ? 'text-on-surface'
                  : idx === currentStep
                  ? 'text-cyber-blue font-medium'
                  : 'text-outline'
              }`}>
                {step.label}
              </span>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <button
          onClick={() => router.push('/wallet')}
          disabled={!completed}
          className={`w-full py-4 font-semibold text-base rounded-xl haptic-press transition-all duration-300 ${
            completed
              ? 'bg-emerald-wind text-on-emerald neon-box hover:brightness-110'
              : 'bg-surface-highest text-outline cursor-not-allowed'
          }`}
        >
          Konfirmasi & Lanjutkan
        </button>
      </main>
    </div>
  );
}
