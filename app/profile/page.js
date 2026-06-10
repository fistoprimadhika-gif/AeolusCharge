'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import AppShell from '@/components/AppShell';
import GlassCard from '@/components/GlassCard';
import { getSession, logout } from '@/lib/auth';

export default function ProfilePage() {
  const router = useRouter();
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    const session = getSession();
    if (!session) {
      router.replace('/login');
      return;
    }
    setUserData(session);
  }, [router]);

  const handleLogout = () => {
    logout();
    router.replace('/login');
  };

  if (!userData) {
    return <div className="min-h-screen flex items-center justify-center"><span className="text-on-surface-variant text-sm">Memuat…</span></div>;
  }

  return (
    <AppShell showBack={true} title="Profil Saya" showBottomNav={false} showAvatar={false}>
      <div className="px-5 py-4 space-y-6 pb-12 overflow-x-hidden">
        {/* User Info Header */}
        <div className="flex flex-col items-center animate-fade-in pt-4">
          <div className="w-24 h-24 rounded-full bg-emerald-wind/10 flex items-center justify-center text-3xl font-bold text-emerald-wind border-2 border-emerald-wind/30 mb-4 neon-box">
            {userData.avatar}
          </div>
          <h2 className="text-2xl font-semibold text-on-surface">{userData.name}</h2>
          <p className="text-sm text-on-surface-variant mt-1">{userData.email}</p>
          <div className="flex items-center gap-2 mt-3 px-4 py-1.5 rounded-full bg-surface-highest border border-white/5">
            <span className="w-2 h-2 rounded-full bg-emerald-wind animate-pulse-dot" />
            <span className="text-xs text-on-surface-variant">Semarang, Jawa Tengah</span>
          </div>
        </div>

        {/* Action List */}
        <div className="space-y-3 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <h3 className="text-sm font-medium text-on-surface-variant mb-2 px-1 mt-6">Akun & Pengaturan</h3>
          {[
            { icon: '🚗', title: 'Kendaraan Saya', desc: userData.vehicleName || 'Belum diatur', action: () => {} },
            { icon: '💳', title: 'Metode Pembayaran', desc: 'GoPay terhubung', action: () => {} },
            { icon: '🔔', title: 'Notifikasi', desc: 'Push & Email aktif', action: () => {} },
            { icon: '🛡️', title: 'Keamanan', desc: 'Ubah password & PIN', action: () => {} },
            { icon: '🌐', title: 'Bahasa', desc: 'Indonesia', action: () => {} },
          ].map((item, idx) => (
            <GlassCard key={idx} onClick={item.action} className="!p-4 flex items-center justify-between haptic-press transition-all hover:border-white/15">
              <div className="flex items-center gap-4">
                <span className="text-2xl">{item.icon}</span>
                <div>
                  <h4 className="text-sm font-semibold text-on-surface">{item.title}</h4>
                  <p className="text-xs text-on-surface-variant mt-0.5">{item.desc}</p>
                </div>
              </div>
              <span className="text-on-surface-variant">&gt;</span>
            </GlassCard>
          ))}
        </div>

        {/* Logout */}
        <div className="pt-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <button 
            onClick={handleLogout}
            className="w-full py-4 border border-error/30 text-error font-semibold text-sm rounded-xl haptic-press hover:bg-error/10 transition-all flex items-center justify-center gap-2"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>
            Keluar
          </button>
        </div>
      </div>
    </AppShell>
  );
}
