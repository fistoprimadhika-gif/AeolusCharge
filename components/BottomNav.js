'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function BottomNav() {
  const pathname = usePathname();

  const tabs = [
    {
      href: '/home',
      label: 'Beranda',
      icon: (active) => (
        <svg width="24" height="24" viewBox="0 0 24 24" fill={active ? '#4edea3' : 'none'} stroke={active ? '#4edea3' : '#86948a'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      ),
    },
    {
      href: '/map',
      label: 'Peta',
      icon: (active) => (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={active ? '#4edea3' : '#86948a'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" />
          <line x1="8" y1="2" x2="8" y2="18" />
          <line x1="16" y1="6" x2="16" y2="22" />
        </svg>
      ),
    },
    {
      href: '/wallet',
      label: 'Dompet',
      icon: (active) => (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={active ? '#4edea3' : '#86948a'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
          <line x1="1" y1="10" x2="23" y2="10" />
          <circle cx="18" cy="15" r="1.5" fill={active ? '#4edea3' : '#86948a'} />
        </svg>
      ),
    },
    {
      href: '/impact',
      label: 'Dampak',
      icon: (active) => (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={active ? '#4edea3' : '#86948a'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66L12 14" />
          <path d="M8 2c1.64 1.64 4 6 4 12s-2.36 10.36-4 12" />
          <path d="M16 2c-1.64 1.64-4 6-4 12s2.36 10.36 4 12" />
          <path d="M2 12h20" />
        </svg>
      ),
    },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 glass-bottomnav safe-bottom z-50">
      <div className="max-w-md mx-auto flex items-center justify-around py-2 px-4">
        {tabs.map((tab) => {
          const isActive = pathname === tab.href;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`flex flex-col items-center gap-1 py-1 px-3 transition-all duration-200 haptic-press ${
                isActive ? 'text-emerald-wind' : 'text-outline'
              }`}
            >
              {tab.icon(isActive)}
              <span className={`text-[11px] font-medium ${isActive ? 'text-emerald-wind' : 'text-outline'}`}>
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
