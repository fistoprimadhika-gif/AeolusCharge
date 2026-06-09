'use client';
import { useState, useEffect, useRef } from 'react';
import AppShell from '@/components/AppShell';
import GlassCard from '@/components/GlassCard';
import { impactStats, savingsData } from '@/lib/data';

function useCountUp(target, duration = 2000) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const start = performance.now();
          const animate = (now) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(Number((eased * target).toFixed(1)));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);

  return [value, ref];
}

export default function ImpactPage() {
  const [timeFilter, setTimeFilter] = useState('1M');
  const [co2Value, co2Ref] = useCountUp(impactStats.co2Prevented);
  const [windValue, windRef] = useCountUp(impactStats.windUtility);
  const [gridValue, gridRef] = useCountUp(impactStats.gridSavings);
  const [sessionsValue, sessionsRef] = useCountUp(impactStats.totalSessions);
  const [energyValue, energyRef] = useCountUp(impactStats.totalEnergy);

  const data = savingsData[timeFilter];
  const maxVal = Math.max(...data.pln);

  // SVG chart dimensions
  const chartW = 320;
  const chartH = 140;
  const padX = 10;
  const padY = 10;
  const innerW = chartW - padX * 2;
  const innerH = chartH - padY * 2;

  const getPath = (values, filled = false) => {
    const points = values.map((v, i) => ({
      x: padX + (i / (values.length - 1)) * innerW,
      y: padY + innerH - (v / maxVal) * innerH,
    }));
    let d = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
    if (filled) {
      d += ` L ${points[points.length - 1].x} ${chartH - padY} L ${points[0].x} ${chartH - padY} Z`;
    }
    return d;
  };

  return (
    <AppShell>
      <div className="px-5 py-4 space-y-6">
        {/* Header */}
        <div className="animate-fade-in">
          <span className="text-xs font-semibold tracking-widest text-cyber-blue uppercase">Analytics</span>
          <h1 className="text-2xl font-semibold text-on-surface mt-1" style={{ letterSpacing: '-0.01em' }}>Green Energy Impact</h1>
          <p className="text-sm text-on-surface-variant mt-1">Kontribusimu dalam mewujudkan Indonesia Hijau</p>
        </div>

        {/* Hero CO2 Card */}
        <div ref={co2Ref} className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <GlassCard glow className="text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-emerald-wind/3 pointer-events-none" />
            <p className="text-xs text-on-surface-variant mb-2 relative z-10">Total CO₂ Dicegah</p>
            <p className="text-5xl font-bold text-white neon-text relative z-10">
              {co2Value} <span className="text-lg font-medium">kg</span>
            </p>
            <p className="text-sm text-on-surface-variant mt-2 relative z-10">Setara menanam {impactStats.treesEquivalent} pohon 🌳</p>
          </GlassCard>
        </div>

        {/* Savings Trend Chart */}
        <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-base font-semibold text-on-surface">Tren Penghematan Biaya</h3>
            <div className="flex gap-1">
              {['1M', '3M', '1Y'].map((f) => (
                <button
                  key={f}
                  onClick={() => setTimeFilter(f)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition-all haptic-press ${
                    timeFilter === f ? 'bg-emerald-wind text-on-emerald' : 'text-outline hover:text-on-surface'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <GlassCard>
            <svg viewBox={`0 0 ${chartW} ${chartH}`} className="w-full">
              {/* Grid lines */}
              {[0.25, 0.5, 0.75].map((ratio) => (
                <line key={ratio} x1={padX} y1={padY + innerH * (1 - ratio)} x2={chartW - padX} y2={padY + innerH * (1 - ratio)} stroke="rgba(255,255,255,0.05)" />
              ))}
              {/* PLN line */}
              <path d={getPath(data.pln)} fill="none" stroke="#86948a" strokeWidth="2" strokeDasharray="6 4" opacity="0.5" />
              {/* AeolusCharge area */}
              <path d={getPath(data.aeolus, true)} fill="rgba(78, 222, 163, 0.1)" />
              <path d={getPath(data.aeolus)} fill="none" stroke="#4edea3" strokeWidth="2.5" strokeLinecap="round" />
              {/* Data points */}
              {data.aeolus.map((v, i) => (
                <circle key={i} cx={padX + (i / (data.aeolus.length - 1)) * innerW} cy={padY + innerH - (v / maxVal) * innerH} r="4" fill="#4edea3" />
              ))}
            </svg>
            <div className="flex justify-between mt-2 px-2">
              {data.labels.map((l) => (
                <span key={l} className="text-[10px] text-outline">{l}</span>
              ))}
            </div>
            <div className="flex items-center gap-4 mt-3">
              <span className="flex items-center gap-1.5 text-[10px] text-outline"><span className="w-3 h-0.5 bg-emerald-wind rounded-full" /> AeolusCharge</span>
              <span className="flex items-center gap-1.5 text-[10px] text-outline"><span className="w-3 h-0.5 bg-outline rounded-full opacity-50 border-dashed" /> PLN</span>
            </div>
          </GlassCard>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3 animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <GlassCard>
            <div ref={windRef}>
              <p className="text-xs text-on-surface-variant">Wind Utility</p>
              <p className="text-2xl font-bold text-emerald-wind mt-1">{Math.round(windValue)}%</p>
              <p className="text-[10px] text-on-surface-variant">Sumber Angin</p>
            </div>
          </GlassCard>
          <GlassCard>
            <div ref={gridRef}>
              <p className="text-xs text-on-surface-variant">Grid Mix</p>
              <p className="text-2xl font-bold text-cyber-blue mt-1">{Math.round(gridValue)}%</p>
              <p className="text-[10px] text-on-surface-variant">Penghematan vs PLN</p>
            </div>
          </GlassCard>
          <GlassCard>
            <div ref={sessionsRef}>
              <p className="text-xs text-on-surface-variant">Green Sessions</p>
              <p className="text-2xl font-bold text-on-surface mt-1">{Math.round(sessionsValue)} <span className="text-xs font-normal">sesi</span></p>
              <p className="text-[10px] text-on-surface-variant">Total pengisian</p>
            </div>
          </GlassCard>
          <GlassCard>
            <div ref={energyRef}>
              <p className="text-xs text-on-surface-variant">Energi Terbarukan</p>
              <p className="text-2xl font-bold text-emerald-wind mt-1">{Math.round(energyValue)} <span className="text-xs font-normal">kWh</span></p>
              <p className="text-[10px] text-on-surface-variant">Total consumed</p>
            </div>
          </GlassCard>
        </div>

        {/* Badge and Leaderboard */}
        <div className="text-center animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-400/10 border border-amber-400/30 text-sm font-semibold text-amber-400">
            🏆 Green Champion bulan ini!
          </span>

          <div className="mt-6 space-y-2 text-left">
            <h3 className="text-sm font-semibold text-on-surface mb-3 px-1">Leaderboard Nasional</h3>
            {[
              { rank: 1, name: 'Budi Santoso', points: 4250, badge: '🥇' },
              { rank: 2, name: 'Alex Rivers', points: 3890, badge: '🥈', isUser: true },
              { rank: 3, name: 'Siti Aminah', points: 3120, badge: '🥉' },
            ].map((leader) => (
              <GlassCard key={leader.rank} className={`!p-3 flex items-center justify-between transition-all ${leader.isUser ? '!border-emerald-wind/50 bg-emerald-wind/5 neon-box' : ''}`}>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{leader.badge}</span>
                  <div>
                    <p className={`text-sm font-semibold ${leader.isUser ? 'text-emerald-wind' : 'text-on-surface'}`}>
                      {leader.name} {leader.isUser && '(Kamu)'}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-emerald-wind">{leader.points.toLocaleString('id-ID')}</p>
                  <p className="text-[10px] text-on-surface-variant">Wind Pts</p>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
