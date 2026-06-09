'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import AppShell from '@/components/AppShell';
import GlassCard from '@/components/GlassCard';
import { user } from '@/lib/data';

export default function TransferPage() {
  const router = useRouter();
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const [step, setStep] = useState(1);

  const handleTransfer = (e) => {
    e.preventDefault();
    setStep(2); // Show success state
    setTimeout(() => {
      router.push('/home');
    }, 2500);
  };

  return (
    <AppShell showBack={true} title="Transfer e-kWh" showBottomNav={false}>
      <div className="px-5 py-4 space-y-6 pb-36 overflow-x-hidden">
        
        {step === 1 ? (
          <>
            <div className="animate-fade-in space-y-6">
            <GlassCard className="flex items-center justify-between bg-emerald-wind/5 border-emerald-wind/30">
              <span className="text-sm text-on-surface">Saldo Tersedia</span>
              <span className="text-lg font-bold text-emerald-wind neon-text">{user.balance.toLocaleString('id-ID')} kWh</span>
            </GlassCard>

            <form id="transfer-form" onSubmit={handleTransfer} className="space-y-6 pt-2">
              <div>
                <label className="block text-xs font-medium text-on-surface-variant mb-2 ml-1">Kirim ke siapa?</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl">👤</span>
                  <input
                    type="text"
                    placeholder="Email atau No. Telepon"
                    value={recipient}
                    onChange={(e) => setRecipient(e.target.value)}
                    className="w-full glass-input pl-12 pr-5 py-3.5 text-sm"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-on-surface-variant mb-2 ml-1">Jumlah (kWh)</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-wind font-bold">⚡</span>
                  <input
                    type="number"
                    placeholder="0"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full glass-input pl-10 pr-12 py-3.5 text-xl font-bold text-on-surface"
                    required
                    max={user.balance}
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-on-surface-variant">kWh</span>
                </div>
                {amount && (
                  <p className="text-[10px] text-cyber-blue mt-2 ml-1">≈ Rp {(parseInt(amount) * 850).toLocaleString('id-ID')} nilai energi</p>
                )}
              </div>

              {/* Quick Amounts */}
              <div className="flex gap-2">
                {[10, 50, 100, 'Max'].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setAmount(val === 'Max' ? user.balance : val)}
                    className="flex-1 py-2 rounded-xl text-xs font-semibold glass-card haptic-press hover:bg-emerald-wind/10 transition-colors"
                  >
                    {val === 'Max' ? 'Maks' : `+${val}`}
                  </button>
                ))}
              </div>

            </form>
          </div>
          
          <div className="fixed bottom-0 left-0 right-0 p-5 glass-bottomnav z-40 safe-bottom">
            <div className="max-w-md mx-auto w-full">
              <button
                type="submit"
                form="transfer-form"
                disabled={!recipient || !amount}
                className={`w-full py-4 font-semibold text-base rounded-xl haptic-press transition-all ${
                  recipient && amount
                    ? 'bg-emerald-wind text-on-emerald neon-box hover:brightness-110'
                    : 'bg-surface-highest text-outline cursor-not-allowed'
                }`}
              >
                Transfer Sekarang
              </button>
            </div>
          </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 animate-slide-up text-center space-y-4">
            <div className="w-20 h-20 rounded-full bg-emerald-wind/20 flex items-center justify-center neon-glow">
              <span className="text-4xl">✅</span>
            </div>
            <h2 className="text-2xl font-bold text-on-surface">Transfer Berhasil!</h2>
            <p className="text-sm text-on-surface-variant leading-relaxed px-4">
              Kamu telah mengirimkan <span className="font-bold text-emerald-wind">{amount} kWh</span> energi bersih kepada {recipient}.
            </p>
          </div>
        )}
      </div>
    </AppShell>
  );
}
