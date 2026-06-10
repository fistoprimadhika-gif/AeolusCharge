'use client';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { getSession } from '@/lib/auth';

export default function TopBar({ showBack = false, title, leftContent, rightContent, showAvatar = true }) {
  const router = useRouter();
  const [avatar, setAvatar] = useState('');

  useEffect(() => {
    const session = getSession();
    if (session) {
      setAvatar(session.avatar || 'U');
    }
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 glass-topbar z-50">
      <div className="max-w-md mx-auto flex items-center justify-between h-14 px-5">
        {/* Left */}
        <div className="w-10 flex items-center">
          {leftContent ? (
            leftContent
          ) : showBack ? (
            <button onClick={() => router.back()} className="haptic-press p-1" aria-label="Go back">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#dce1fb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
          ) : (
            <Link href="/help" className="haptic-press p-1" aria-label="Menu">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#dce1fb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </Link>
          )}
        </div>

        {/* Center */}
        <div className="flex-1 text-center">
          {title ? (
            <span className="text-base font-semibold text-on-surface">{title}</span>
          ) : (
            <span className="text-lg font-bold gradient-text">AeolusCharge</span>
          )}
        </div>

        {/* Right */}
        <div className="w-10 flex items-center justify-end">
          {rightContent ? (
            rightContent
          ) : showAvatar ? (
            <button onClick={() => router.push('/profile')} className="w-8 h-8 rounded-full bg-surface-high flex items-center justify-center text-xs font-semibold text-emerald-wind border border-emerald-wind/30 haptic-press">
              {avatar}
            </button>
          ) : (
            <div className="w-8" />
          )}
        </div>
      </div>
    </header>
  );
}
