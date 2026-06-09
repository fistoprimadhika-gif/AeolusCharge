'use client';
import { useState } from 'react';
import AppShell from '@/components/AppShell';
import GlassCard from '@/components/GlassCard';
import Accordion from '@/components/Accordion';
import { faqItems } from '@/lib/data';

const quickActions = [
  { icon: '💬', label: 'Chat Support', color: 'cyber-blue', desc: 'Hubungi tim kami' },
  { icon: '🎬', label: 'Panduan Video', color: 'emerald-wind', desc: 'Tutorial penggunaan' },
  { icon: '❓', label: 'FAQ', color: 'on-surface-variant', desc: 'Pertanyaan umum' },
  { icon: '🚨', label: 'Lapor Masalah', color: 'error', desc: 'Report issue' },
];

export default function HelpPage() {
  const [message, setMessage] = useState('');

  return (
    <AppShell showBack title="Bantuan" showBottomNav={false}>
      <div className="px-5 py-4 space-y-6">
        {/* Quick Action Cards */}
        <div className="grid grid-cols-2 gap-3 animate-fade-in">
          {quickActions.map((action) => (
            <GlassCard key={action.label} className="text-center haptic-press cursor-pointer hover:border-white/15 transition-all">
              <span className="text-3xl mb-2 block">{action.icon}</span>
              <p className="text-sm font-semibold text-on-surface">{action.label}</p>
              <p className="text-[10px] text-on-surface-variant mt-0.5">{action.desc}</p>
            </GlassCard>
          ))}
        </div>

        {/* FAQ Accordion */}
        <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <h3 className="text-lg font-semibold text-on-surface mb-3">Pertanyaan Umum</h3>
          <div className="space-y-2">
            {faqItems.map((item, idx) => (
              <Accordion key={idx} question={item.question} answer={item.answer} />
            ))}
          </div>
        </div>

        {/* Contact Form */}
        <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <GlassCard>
            <h3 className="text-base font-semibold text-on-surface mb-3">Kirim Pesan</h3>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Jelaskan masalahmu..."
              rows={4}
              className="w-full glass-input !rounded-xl p-4 text-sm placeholder-outline resize-none mb-3"
            />
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 glass-card text-xs text-on-surface-variant haptic-press hover:border-white/15 transition-all">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>
                Upload
              </button>
              <button className="flex-1 py-2.5 bg-emerald-wind text-on-emerald font-semibold text-sm rounded-xl haptic-press neon-box hover:brightness-110 transition-all">
                Kirim
              </button>
            </div>
          </GlassCard>
        </div>
      </div>
    </AppShell>
  );
}
