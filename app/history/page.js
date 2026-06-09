'use client';
import { useState } from 'react';
import AppShell from '@/components/AppShell';
import GlassCard from '@/components/GlassCard';
import { sessionHistory } from '@/lib/data';

export default function HistoryPage() {
  const [filter, setFilter] = useState('Semua');

  return (
    <AppShell showBack={true} title="Riwayat Pengisian" showBottomNav={false}>
      <div className="px-5 py-4 space-y-6 overflow-x-hidden">
        
        {/* Filter Chips */}
        <div className="flex gap-2 overflow-x-auto pb-2 animate-fade-in" style={{ scrollbarWidth: 'none' }}>
          {['Semua', 'Bulan Ini', 'Bulan Lalu', 'Tahun Ini'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-semibold haptic-press transition-all ${
                filter === f
                  ? 'bg-emerald-wind text-on-emerald'
                  : 'glass-card text-on-surface-variant hover:border-white/15'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* History List */}
        <div className="space-y-3 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          {/* Duplicate history to make it look full */}
          {[...sessionHistory, ...sessionHistory].map((session, i) => (
            <GlassCard key={i} className="flex flex-col gap-3 !p-4 haptic-press hover:border-emerald-wind/30 transition-all">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-semibold text-on-surface">{session.station}</p>
                  <p className="text-xs text-on-surface-variant mt-0.5">{session.date}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-emerald-wind">+{session.energy} kWh</p>
                  <p className="text-xs text-on-surface-variant mt-0.5">Rp {session.cost.toLocaleString('id-ID')}</p>
                </div>
              </div>
              <div className="w-full h-px bg-white/5" />
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-outline">ID: TRX-99{Math.floor(Math.random() * 1000)}</span>
                {session.windPowered && (
                  <span className="text-[10px] bg-emerald-wind/10 text-emerald-wind px-2 py-0.5 rounded-full font-medium">💨 100% Wind</span>
                )}
              </div>
            </GlassCard>
          ))}
        </div>
        
      </div>
    </AppShell>
  );
}
