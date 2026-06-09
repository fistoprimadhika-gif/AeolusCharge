'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import AppShell from '@/components/AppShell';
import GlassCard from '@/components/GlassCard';
import { user, tokenPackages, paymentMethods } from '@/lib/data';

export default function WalletPage() {
  const router = useRouter();
  const [selectedPackage, setSelectedPackage] = useState('medium');
  const [customAmount, setCustomAmount] = useState('');
  const [selectedPayment, setSelectedPayment] = useState('gopay');

  const customKwh = customAmount ? Math.round(parseInt(customAmount) / 0.85) : 0;

  return (
    <AppShell>
      <div className="px-5 py-4 space-y-6 pb-48">
        {/* Balance Card */}
        <div className="relative animate-fade-in">
          <div className="absolute -inset-2 bg-emerald-wind/5 rounded-3xl blur-2xl" />
          <GlassCard className="relative text-center">
            <p className="text-xs text-on-surface-variant mb-2">Saldo Saat Ini</p>
            <p className="text-4xl font-bold text-emerald-wind neon-text">
              {user.balance.toLocaleString('id-ID')} <span className="text-base font-medium">e-kWh</span>
            </p>
            <p className="text-xs text-on-surface-variant mt-1">≈ Rp {user.balanceValue.toLocaleString('id-ID')} nilai energi</p>
          </GlassCard>
        </div>

        {/* Token Packages */}
        <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <h3 className="text-lg font-semibold text-on-surface mb-3">Pilih Paket Token</h3>
          <div className="grid grid-cols-3 gap-3">
            {tokenPackages.map((pkg) => (
              <GlassCard
                key={pkg.id}
                onClick={() => { setSelectedPackage(pkg.id); setCustomAmount(''); }}
                className={`!p-3 text-center transition-all duration-300 relative ${
                  selectedPackage === pkg.id ? '!border-emerald-wind/50 neon-box' : ''
                } ${pkg.popular ? '-translate-y-2' : ''}`}
              >
                {pkg.popular && (
                  <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-emerald-wind text-on-emerald text-[9px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap">
                    ⭐ POPULER
                  </span>
                )}
                <p className="text-xs text-on-surface-variant mt-1">{pkg.name}</p>
                <p className="text-xl font-bold text-on-surface mt-1">{pkg.amountLabel}</p>
                <p className="text-xs text-on-surface-variant">kWh</p>
                <p className="text-sm font-semibold text-emerald-wind mt-2">
                  Rp {pkg.price.toLocaleString('id-ID')}
                </p>
                <span className="inline-block mt-1 text-[9px] bg-emerald-wind/10 text-emerald-wind px-2 py-0.5 rounded-full font-medium">
                  Hemat {pkg.savings}
                </span>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Custom Amount */}
        <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <h3 className="text-sm font-medium text-on-surface-variant mb-2">Atau masukkan nominal bebas</h3>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-on-surface-variant font-medium">Rp</span>
            <input
              type="number"
              placeholder="0"
              value={customAmount}
              onChange={(e) => { setCustomAmount(e.target.value); setSelectedPackage(null); }}
              className="w-full glass-input pl-10 pr-5 py-3.5 text-sm"
            />
          </div>
          {customAmount && parseInt(customAmount) > 0 && (
            <p className="text-xs text-cyber-blue mt-2">= {customKwh.toLocaleString('id-ID')} kWh energi angin</p>
          )}
        </div>

        {/* Payment Methods */}
        <div className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <h3 className="text-sm font-medium text-on-surface-variant mb-3">Metode Pembayaran</h3>
          <div className="grid grid-cols-4 gap-3">
            {paymentMethods.map((method) => (
              <button
                key={method.id}
                onClick={() => setSelectedPayment(method.id)}
                className={`glass-card-gradient flex flex-col items-center gap-2 p-3 haptic-press transition-all duration-300 ${
                  selectedPayment === method.id ? '!border-emerald-wind/50 neon-box' : ''
                }`}
              >
                <span className="text-2xl">{method.icon}</span>
                <span className="text-[10px] text-on-surface-variant font-medium">{method.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Sticky CTA */}
      <div className="fixed bottom-[80px] left-0 right-0 p-5 glass-bottomnav z-40">
        <div className="max-w-md mx-auto">
          <button
            onClick={() => router.push('/payment-success')}
            className="w-full py-4 bg-emerald-wind text-on-emerald font-semibold text-base rounded-xl neon-box haptic-press hover:brightness-110 transition-all"
          >
            Beli Sekarang
          </button>
        </div>
      </div>
    </AppShell>
  );
}
