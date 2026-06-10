'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import AppShell from '@/components/AppShell';
import GlassCard from '@/components/GlassCard';
import StatusChip from '@/components/StatusChip';
import { user as defaultUser, sessionHistory, stations, weeklyUsage, weeklyLabels } from '@/lib/data';
import { getSession } from '@/lib/auth';

export default function HomePage() {
  const router = useRouter();
  const [userName, setUserName] = useState('');
  const [ready, setReady] = useState(false);
  const maxUsage = Math.max(...weeklyUsage);

  useEffect(() => {
    const session = getSession();
    if (!session) {
      router.replace('/login');
      return;
    }
    setUserName(session.name || defaultUser.name);
    setReady(true);
  }, [router]);

  if (!ready) {
    return <div className="min-h-screen flex items-center justify-center"><span className="text-on-surface-variant text-sm">Memuat…</span></div>;
  }

  return (
    <AppShell>
      <div className="px-5 py-4 space-y-6">
        {/* Welcome */}
        <div className="flex items-center justify-between animate-fade-in">
          <div>
            <p className="text-sm text-on-surface-variant">Welcome back,</p>
            <h2 className="text-2xl font-semibold text-on-surface" style={{ letterSpacing: '-0.01em' }}>{userName}</h2>
          </div>
          <button onClick={() => router.push('/membership')} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-wind/10 border border-emerald-wind/20 text-xs font-semibold text-emerald-wind haptic-press">
            🌿 {defaultUser.membership}
          </button>
        </div>

        {/* Wind Credits Balance Card */}
        <div className="relative animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <div className="absolute -inset-2 bg-emerald-wind/5 rounded-3xl blur-2xl" />
          <GlassCard className="relative overflow-hidden">
            <div className="flex items-start justify-between mb-1">
              <span className="text-xs font-semibold tracking-widest text-on-surface-variant uppercase">Wind Credits Balance</span>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4edea3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
                <line x1="1" y1="10" x2="23" y2="10" />
              </svg>
            </div>
            <p className="text-4xl font-bold text-emerald-wind neon-text mt-2">
              {defaultUser.balance.toLocaleString('id-ID')} <span className="text-lg font-medium">kWh</span>
            </p>
            <p className="text-xs text-cyber-blue mt-1 flex items-center gap-1">
              <span>↑</span> +120 kWh this month from grid sharing
            </p>
            <div className="flex gap-3 mt-4">
              <button
                onClick={() => router.push('/wallet')}
                className="flex-1 py-2.5 bg-emerald-wind text-on-emerald font-semibold text-sm rounded-xl haptic-press neon-box hover:brightness-110 transition-all"
              >
                Top Up
              </button>
              <button onClick={() => router.push('/transfer')} className="flex-1 py-2.5 border border-emerald-wind/40 text-emerald-wind font-semibold text-sm rounded-xl haptic-press hover:bg-emerald-wind/10 transition-all">
                Transfer
              </button>
            </div>
          </GlassCard>
        </div>

        {/* Charging History */}
        <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-on-surface">Riwayat Pengisian</h3>
            <button onClick={() => router.push('/history')} className="text-xs text-emerald-wind font-medium haptic-press">Lihat Semua &gt;</button>
          </div>

          {/* Mini Bar Chart */}
          <GlassCard className="mb-3">
            <div className="flex items-end justify-between gap-2 h-24">
              {weeklyUsage.map((val, idx) => (
                <div key={idx} className="flex-1 flex flex-col justify-end items-center gap-1 h-full">
                  <div className="w-full h-full flex flex-col justify-end">
                    <div
                      className="w-full rounded-t-md bg-emerald-wind/80 transition-all duration-700"
                      style={{ height: `${(val / maxUsage) * 100}%`, minHeight: '4px' }}
                    />
                  </div>
                  <span className="text-[10px] text-outline leading-none">{weeklyLabels[idx]}</span>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Recent sessions */}
          <div className="space-y-2">
            {sessionHistory.map((session) => (
              <GlassCard key={session.id} className="flex items-center justify-between">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-on-surface truncate">{session.station}</p>
                  <p className="text-xs text-on-surface-variant truncate">{session.location}</p>
                </div>
                <div className="text-right ml-3 flex-shrink-0">
                  <p className="text-sm font-semibold text-emerald-wind">{session.energy} kWh</p>
                  <p className="text-xs text-on-surface-variant">Rp {session.cost.toLocaleString('id-ID')}</p>
                </div>
                <div className="ml-3 flex-shrink-0">
                  {session.windPowered && (
                    <span className="text-[10px] bg-emerald-wind/10 text-emerald-wind px-2 py-0.5 rounded-full font-medium">💨 Wind</span>
                  )}
                </div>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Nearby Stations */}
        <div className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <h3 className="text-lg font-semibold text-on-surface mb-3">Stasiun Terdekat</h3>
          <div className="flex gap-3 overflow-x-auto pb-2" style={{ scrollbarWidth: 'none' }}>
            {stations.slice(0, 2).map((station) => (
              <GlassCard key={station.id} className="flex-shrink-0 w-64">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="text-sm font-semibold text-on-surface">{station.name}</h4>
                  <StatusChip status={station.status} label={station.statusLabel} />
                </div>
                <div className="flex items-center gap-3 text-xs text-on-surface-variant mb-3">
                  <span>📍 {station.distance}</span>
                  <span>⚡ {station.maxPower} kW</span>
                </div>
                <button
                  onClick={() => router.push('/map')}
                  className="w-full py-2 bg-emerald-wind/10 text-emerald-wind text-xs font-semibold rounded-lg haptic-press hover:bg-emerald-wind/20 transition-all"
                >
                  Navigasi
                </button>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <div className="grid grid-cols-4 gap-3">
            {[
              { icon: '🔍', label: 'Cari Stasiun', href: '/map' },
              { icon: '🪙', label: 'Beli Token', href: '/wallet' },
              { icon: '⚡', label: 'Sesi Aktif', href: '/charging' },
              { icon: '❓', label: 'Bantuan', href: '/help' },
            ].map((action) => (
              <button
                key={action.label}
                onClick={() => router.push(action.href)}
                className="glass-card-gradient flex flex-col items-center gap-2 p-3 haptic-press hover:border-white/15 transition-all"
              >
                <span className="text-2xl">{action.icon}</span>
                <span className="text-[10px] text-on-surface-variant font-medium">{action.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
