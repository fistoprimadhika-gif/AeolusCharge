'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import AppShell from '@/components/AppShell';
import GlassCard from '@/components/GlassCard';
import StatusChip from '@/components/StatusChip';
import { stations } from '@/lib/data';

export default function StationPage() {
  const router = useRouter();
  const station = stations[0]; // AeroHub Alpha
  const [selectedSlot, setSelectedSlot] = useState('A1');
  const outputPercent = (station.currentOutput / station.maxPower) * 100;

  return (
    <AppShell showBack showBottomNav={false}>
      <div className="px-5 py-4 space-y-5 pb-24">
        {/* Hero */}
        <div className="animate-fade-in">
          <h1 className="text-2xl font-semibold text-on-surface" style={{ letterSpacing: '-0.01em' }}>{station.name}</h1>
          <div className="flex items-center gap-2 mt-1">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#86948a" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            <span className="text-xs text-on-surface-variant">{station.address} • {station.distance}</span>
          </div>
          <div className="mt-2">
            <StatusChip status={station.status} label={station.statusLabel} />
          </div>
        </div>

        {/* Live Wind Data */}
        <div className="grid grid-cols-2 gap-3 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <GlassCard>
            <p className="text-xs text-on-surface-variant mb-1">Kecepatan Angin</p>
            <p className="text-2xl font-bold text-emerald-wind">{station.windSpeed} <span className="text-sm font-normal">m/s</span></p>
            <p className="text-xs text-emerald-container mt-1">🌬️ {station.windStatus} Generation</p>
          </GlassCard>
          <GlassCard>
            <p className="text-xs text-on-surface-variant mb-1">Output Saat Ini</p>
            <p className="text-2xl font-bold text-cyber-blue">{station.currentOutput} <span className="text-sm font-normal">kW</span></p>
            <div className="w-full h-2 bg-surface-highest rounded-full mt-2 overflow-hidden">
              <div className="h-full bg-cyber-blue rounded-full transition-all duration-1000" style={{ width: `${outputPercent}%` }} />
            </div>
          </GlassCard>
        </div>

        {/* Pricing Card */}
        <GlassCard glow className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <p className="text-xs text-on-surface-variant mb-1">Tarif Saat Ini (Wind Surge)</p>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-emerald-wind neon-text">Rp {station.price}</span>
            <span className="text-sm text-on-surface-variant">/ kWh</span>
          </div>
          <p className="text-xs text-on-surface-variant mt-1">
            vs. Rp {station.plnPrice.toLocaleString('id-ID')} PLN
          </p>
          <p className="text-sm text-emerald-wind font-medium mt-2">
            {station.savings}% lebih hemat dari jaringan PLN 💨
          </p>
          <p className="text-[10px] text-outline mt-3 font-mono">P = ½ · ρ · A · v³ · Cp</p>
        </GlassCard>

        {/* Charger Slots */}
        <div className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <h3 className="text-lg font-semibold text-on-surface mb-3">Slot Pengisian</h3>
          <div className="grid grid-cols-2 gap-3">
            {station.slots.map((slot) => (
              <GlassCard
                key={slot.id}
                onClick={() => slot.status === 'available' && setSelectedSlot(slot.id)}
                className={`transition-all duration-300 ${
                  selectedSlot === slot.id ? '!border-emerald-wind/50 neon-box' : ''
                } ${slot.status !== 'available' ? 'opacity-60' : 'cursor-pointer'}`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-bold text-on-surface">Slot {slot.id}</span>
                  <StatusChip status={slot.status} label={slot.statusLabel} />
                </div>
                <p className="text-xs text-on-surface-variant">{slot.type}</p>
                <p className="text-xs text-on-surface-variant">{slot.power} kW</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>

      {/* Sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-5 glass-bottomnav safe-bottom">
        <div className="max-w-md mx-auto">
          <button
            onClick={() => router.push('/handshake')}
            className="w-full py-4 bg-emerald-wind text-on-emerald font-semibold text-base rounded-xl neon-box haptic-press flex items-center justify-center gap-2 hover:brightness-110 transition-all"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
            </svg>
            Mulai Pengisian di Slot {selectedSlot}
          </button>
        </div>
      </div>
    </AppShell>
  );
}
