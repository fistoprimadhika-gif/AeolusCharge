'use client';
import { useRouter } from 'next/navigation';
import AppShell from '@/components/AppShell';
import GlassCard from '@/components/GlassCard';
import { user } from '@/lib/data';

export default function MembershipPage() {
  const router = useRouter();

  return (
    <AppShell showBack={true} title="Status Keanggotaan" showBottomNav={false}>
      <div className="px-5 py-4 space-y-6 pb-36 overflow-x-hidden">
        
        {/* Tier Card */}
        <div className="relative animate-fade-in pt-4">
          <div className="absolute -inset-2 bg-emerald-wind/10 rounded-3xl blur-2xl pointer-events-none" />
          <GlassCard className="relative overflow-hidden border-emerald-wind/40 bg-emerald-wind/5">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-xs text-emerald-wind font-semibold uppercase tracking-wider">Level Saat Ini</p>
                <h2 className="text-3xl font-bold text-on-surface mt-1">{user.membership}</h2>
              </div>
              <div className="w-16 h-16 bg-emerald-wind/20 rounded-full flex items-center justify-center neon-glow">
                <span className="text-3xl">🌿</span>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-on-surface-variant font-medium">
                <span>3.450 Wind Pts</span>
                <span>5.000 (Elite)</span>
              </div>
              <div className="w-full bg-surface-highest h-2 rounded-full overflow-hidden">
                <div className="bg-emerald-wind h-full rounded-full transition-all duration-1000" style={{ width: '69%' }} />
              </div>
              <p className="text-[10px] text-cyber-blue mt-2">+1.550 poin lagi untuk naik ke Elite Member!</p>
            </div>
          </GlassCard>
        </div>

        {/* Benefits List */}
        <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <h3 className="text-sm font-medium text-on-surface-variant mb-4 px-1">Keuntungan Pro Member</h3>
          <div className="space-y-3">
            {[
              { icon: '⚡', title: 'Prioritas Pengisian', desc: 'Akses ke Fast Charging tanpa antrean panjang.' },
              { icon: '📅', title: 'Booking Slot Gratis', desc: 'Bebas biaya reservasi stasiun (Maks. 3x/minggu).' },
              { icon: '💨', title: 'Bonus 10% Wind Pts', desc: 'Setiap pengisian dari grid angin dapat poin ekstra.' },
              { icon: '🛠️', title: 'Dukungan Prioritas', desc: 'Layanan pelanggan 24/7 langsung dari teknisi.' },
            ].map((benefit, idx) => (
              <GlassCard key={idx} className="!p-4 flex items-start gap-4 transition-all">
                <span className="text-2xl mt-1">{benefit.icon}</span>
                <div>
                  <h4 className="text-sm font-semibold text-on-surface">{benefit.title}</h4>
                  <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">{benefit.desc}</p>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>

      </div>

      <div className="fixed bottom-0 left-0 right-0 p-5 glass-bottomnav z-40 safe-bottom">
        <div className="max-w-md mx-auto w-full">
          <button 
            onClick={() => router.push('/history')}
            className="w-full py-4 border border-emerald-wind/40 text-emerald-wind bg-emerald-wind/10 font-semibold text-base rounded-xl haptic-press hover:bg-emerald-wind/20 transition-all"
          >
            Lihat Riwayat Poin
          </button>
        </div>
      </div>
    </AppShell>
  );
}
