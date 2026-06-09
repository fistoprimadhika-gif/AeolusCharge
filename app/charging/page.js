'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import GlassCard from '@/components/GlassCard';
import CircularProgress from '@/components/CircularProgress';
import { chargingSession } from '@/lib/data';

export default function ChargingPage() {
  const router = useRouter();
  const [energy, setEnergy] = useState(chargingSession.energyAdded);
  const [cost, setCost] = useState(chargingSession.cost);
  const [percentage, setPercentage] = useState(chargingSession.percentage);
  const [targetSoC, setTargetSoC] = useState(chargingSession.targetSoC);
  const [power] = useState(chargingSession.power);
  const remainingPercent = targetSoC - percentage;
  const estimatedMinutes = Math.round((remainingPercent / 100) * 180);
  const estimatedTime = `${Math.floor(estimatedMinutes / 60)}j ${estimatedMinutes % 60}m`;

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setEnergy(prev => +(prev + 0.1).toFixed(1));
      setCost(prev => prev + 85);
      setPercentage(prev => Math.min(prev + 0.05, targetSoC));
    }, 3000);
    return () => clearInterval(interval);
  }, [targetSoC]);

  return (
    <div className="min-h-screen flex flex-col relative">
      {/* Top bar */}
      <header className="fixed top-0 left-0 right-0 glass-topbar z-50">
        <div className="max-w-md mx-auto flex items-center justify-between h-14 px-5">
          <button onClick={() => router.push('/home')} className="haptic-press p-1">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#dce1fb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
          <span className="text-base font-bold gradient-text">Active Session</span>
          <div className="w-8 h-8 rounded-full bg-surface-high flex items-center justify-center text-xs font-semibold text-emerald-wind border border-emerald-wind/30">AR</div>
        </div>
      </header>

      <main className="flex-1 pt-14 pb-6 max-w-md mx-auto w-full px-5 flex flex-col items-center">
        {/* Station chip */}
        <div className="mt-4 mb-6 animate-fade-in">
          <span className="glass-card-gradient px-4 py-2 text-sm font-medium text-on-surface">
            ⚡ Charging — {chargingSession.station}
          </span>
        </div>

        {/* Circular Progress */}
        <div className="mb-6 animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <CircularProgress
            percentage={Math.round(percentage)}
            size={240}
            strokeWidth={14}
            sublabel={`${estimatedTime} remaining`}
          />
        </div>

        {/* Live Stats Grid */}
        <div className="w-full grid grid-cols-2 gap-3 mb-6 animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <GlassCard className="!p-3">
            <p className="text-[10px] text-on-surface-variant">Energi Ditambahkan</p>
            <p className="text-xl font-bold text-cyber-blue">{energy} <span className="text-xs font-normal">kWh</span></p>
            <span className="text-[10px] text-cyber-blue">↑ trending</span>
          </GlassCard>
          <GlassCard className="!p-3">
            <p className="text-[10px] text-on-surface-variant">Biaya Saat Ini</p>
            <p className="text-xl font-bold text-on-surface">Rp {cost.toLocaleString('id-ID')}</p>
            <span className="text-[10px] text-emerald-wind">51% vs PLN</span>
          </GlassCard>
          <GlassCard className="!p-3">
            <p className="text-[10px] text-on-surface-variant">Daya Masuk</p>
            <p className="text-xl font-bold text-emerald-wind">{power} <span className="text-xs font-normal">kW</span></p>
            <span className="text-[10px] text-on-surface-variant">real-time</span>
          </GlassCard>
          <GlassCard className="!p-3">
            <p className="text-[10px] text-on-surface-variant">Angin Saat Ini</p>
            <p className="text-xl font-bold text-on-surface">{chargingSession.windSpeed} <span className="text-xs font-normal">m/s</span></p>
            <span className="text-[10px] text-emerald-wind">🌬️ {chargingSession.windStatus}</span>
          </GlassCard>
        </div>

        {/* Target Charge Slider */}
        <div className="w-full mb-6 animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <GlassCard>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-on-surface">Target Pengisian</span>
              <span className="text-sm font-bold text-emerald-wind">{targetSoC}%</span>
            </div>
            <input
              type="range"
              min="50"
              max="100"
              value={targetSoC}
              onChange={(e) => setTargetSoC(parseInt(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-[10px] text-outline mt-1">
              <span>50%</span>
              <span>80%</span>
              <span>100%</span>
            </div>
          </GlassCard>
        </div>

        {/* Stop button */}
        <div className="w-full animate-slide-up" style={{ animationDelay: '0.5s' }}>
          <button
            onClick={() => router.push('/receipt')}
            className="w-full py-4 bg-error/10 border border-error/30 text-error font-semibold rounded-xl haptic-press flex items-center justify-center gap-2 hover:bg-error/20 transition-all"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2" /></svg>
            Hentikan Pengisian
          </button>
          <p className="text-center text-[10px] text-outline mt-2">Pengisian berhenti otomatis saat target tercapai</p>
        </div>
      </main>
    </div>
  );
}
