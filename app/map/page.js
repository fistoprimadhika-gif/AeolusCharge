'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import AppShell from '@/components/AppShell';
import GlassCard from '@/components/GlassCard';
import StatusChip from '@/components/StatusChip';
import { stations } from '@/lib/data';
import dynamic from 'next/dynamic';

const MapLayer = dynamic(() => import('@/components/MapLayer'), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 flex items-center justify-center bg-surface-low">
      <div className="w-8 h-8 border-4 border-emerald-wind border-t-transparent rounded-full animate-spin"></div>
    </div>
  ),
});

const filters = ['Semua', 'Tersedia', 'Cepat (DC)', 'Lambat (AC)'];

export default function MapPage() {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState('Semua');
  const [selectedStation, setSelectedStation] = useState(null);

  const filteredStations = stations.filter((s) => {
    if (activeFilter === 'Semua') return true;
    if (activeFilter === 'Tersedia') return s.status === 'available';
    if (activeFilter === 'Cepat (DC)') return s.maxPower >= 50;
    if (activeFilter === 'Lambat (AC)') return s.maxPower < 50;
    return true;
  });

  const availableCount = filteredStations.filter(s => s.status === 'available').length;

  return (
    <AppShell>
      <div className="flex flex-col h-[calc(100vh-3.5rem-5rem)]">
        {/* Filter chips */}
        <div className="flex gap-2 px-5 py-3 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-semibold haptic-press transition-all ${
                activeFilter === filter
                  ? 'bg-emerald-wind text-on-emerald'
                  : 'glass-card text-on-surface-variant hover:border-white/15'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Map area */}
        <div className="relative flex-1 min-h-[250px] mx-5 rounded-2xl overflow-hidden mb-3 border border-white/5">
          <MapLayer 
            stations={stations} 
            selectedStation={selectedStation} 
            onSelect={(id) => setSelectedStation(id === selectedStation ? null : id)} 
          />
        </div>

        {/* Bottom sheet */}
        <div className="glass-card-gradient rounded-t-3xl px-5 pt-3 pb-4 flex-shrink-0" style={{ minHeight: '40%' }}>
          {/* Drag handle */}
          <div className="w-10 h-1 bg-surface-highest rounded-full mx-auto mb-4" />

          <h3 className="text-base font-semibold text-on-surface mb-3">
            {availableCount} Stasiun Tersedia
          </h3>

          <div className="space-y-3 overflow-y-auto max-h-48">
            {filteredStations.map((station) => (
              <GlassCard key={station.id} className="!p-3">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="text-sm font-semibold text-on-surface">{station.name}</h4>
                  <StatusChip status={station.status} label={station.statusLabel} />
                </div>
                <div className="flex items-center gap-3 text-xs text-on-surface-variant mb-2">
                  <span>📍 {station.distance}</span>
                  <span>⚡ {station.maxPower} kW</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-on-surface-variant flex items-center gap-1">
                    🌬️ {station.windSpeed} m/s — {station.windStatus}
                  </span>
                  {station.status === 'available' && (
                    <button
                      onClick={() => router.push('/station')}
                      className="px-4 py-1.5 bg-emerald-wind text-on-emerald text-xs font-semibold rounded-lg haptic-press neon-box"
                    >
                      Pilih Stasiun
                    </button>
                  )}
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
