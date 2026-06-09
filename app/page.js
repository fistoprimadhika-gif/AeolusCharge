'use client';
import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';

const onboardingCards = [
  {
    icon: (
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
        <circle cx="32" cy="32" r="28" stroke="#4edea3" strokeWidth="2" opacity="0.3" strokeDasharray="4 4" />
        <path d="M32 12L36 28H44L34 38L38 52L32 42L26 52L30 38L20 28H28L32 12Z" fill="#4edea3" opacity="0.9" />
        <circle cx="32" cy="32" r="6" fill="#020617" stroke="#4edea3" strokeWidth="2" />
        <path d="M32 4V12M32 52V60M4 32H12M52 32H60" stroke="#4edea3" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    title: '100% Energi Angin',
    desc: 'Stasiun kami ditenagai penuh oleh turbin angin lokal, nol emisi, nol bahan bakar fosil.',
  },
  {
    icon: (
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
        <rect x="12" y="20" width="40" height="24" rx="4" stroke="#4edea3" strokeWidth="2" />
        <path d="M52 28H56V36H52V28Z" fill="#4edea3" />
        <path d="M34 24L26 34H32L30 40L38 30H32L34 24Z" fill="#4edea3" opacity="0.9" />
        <rect x="16" y="24" width="8" height="16" rx="2" fill="#4edea3" opacity="0.2" />
        <rect x="26" y="24" width="8" height="16" rx="2" fill="#4edea3" opacity="0.2" />
      </svg>
    ),
    title: 'Simpan & Pantau',
    desc: 'Energi disimpan di BESS dan dialirkan ke kendaraan kamu secara real-time, kapanpun diperlukan.',
  },
  {
    icon: (
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
        <rect x="18" y="10" width="28" height="44" rx="4" stroke="#89ceff" strokeWidth="2" />
        <path d="M28 14H36" stroke="#89ceff" strokeWidth="2" strokeLinecap="round" />
        <circle cx="32" cy="48" r="2" fill="#89ceff" />
        <path d="M26 32L32 26L38 32" stroke="#4edea3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M32 26V38" stroke="#4edea3" strokeWidth="2" strokeLinecap="round" />
        <circle cx="32" cy="32" r="14" stroke="#4edea3" strokeWidth="1.5" strokeDasharray="2 2" opacity="0.5" />
      </svg>
    ),
    title: 'Kendali di Tanganmu',
    desc: 'Kelola sesi pengisian, beli token kWh, dan hentikan pengisian dari mana saja via aplikasi ini.',
  },
];

export default function SplashPage() {
  const [activeCard, setActiveCard] = useState(0);
  const scrollRef = useRef(null);
  const router = useRouter();

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    let isAutoScrolling = false;

    const handleScroll = () => {
      if (isAutoScrolling) return;
      const scrollLeft = container.scrollLeft;
      const cardWidth = container.offsetWidth;
      const index = Math.round(scrollLeft / cardWidth);
      setActiveCard(index);
    };

    container.addEventListener('scroll', handleScroll, { passive: true });

    const intervalId = setInterval(() => {
      setActiveCard((currentActive) => {
        const nextIndex = (currentActive + 1) % onboardingCards.length;
        const cardWidth = container.offsetWidth;
        isAutoScrolling = true;
        
        container.scrollTo({
          left: nextIndex * cardWidth,
          behavior: 'smooth',
        });
        
        // Reset flag after smooth scroll completes
        setTimeout(() => {
          isAutoScrolling = false;
        }, 600);
        
        return nextIndex;
      });
    }, 4000);

    return () => {
      container.removeEventListener('scroll', handleScroll);
      clearInterval(intervalId);
    };
  }, []);

  return (
    <div className="min-h-[100dvh] flex flex-col items-center justify-between relative overflow-y-auto overflow-x-hidden px-5 pt-12 pb-8">
      {/* Animated pulsing emerald orb */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-emerald-wind/10 animate-pulse-orb blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-emerald-wind/15 animate-pulse-orb blur-2xl pointer-events-none" style={{ animationDelay: '0.5s' }} />

      {/* Logo */}
      <div className="relative z-10 text-center mb-8 animate-fade-in mt-4 shrink-0">
        <h1 className="text-5xl font-bold gradient-text tracking-tight leading-tight" style={{ letterSpacing: '-0.02em' }}>
          AeolusCharge
        </h1>
        <p className="text-xl text-white/80 mt-3 font-medium leading-normal">Wind-Powered Future</p>
      </div>

      {/* Onboarding cards */}
      <div className="relative z-10 w-full max-w-md mb-8 animate-slide-up shrink-0" style={{ animationDelay: '0.3s' }}>
        <div
          ref={scrollRef}
          className="flex overflow-x-auto scroll-snap-x gap-4 pb-4 px-2"
          style={{ scrollbarWidth: 'none' }}
        >
          {onboardingCards.map((card, idx) => (
            <div
              key={idx}
              className="scroll-snap-center flex-shrink-0 w-full glass-card-gradient p-8 flex flex-col items-center text-center"
            >
              <div className="mb-6 neon-glow">{card.icon}</div>
              <h3 className="text-2xl font-semibold text-emerald-wind mb-4 leading-normal">{card.title}</h3>
              <p className="text-base text-on-surface-variant leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>

        {/* Dot indicators */}
        <div className="flex items-center justify-center gap-3 mt-4">
          {onboardingCards.map((_, idx) => (
            <div
              key={idx}
              className={`rounded-full transition-all duration-300 ${
                activeCard === idx
                  ? 'w-8 h-2 bg-emerald-wind'
                  : 'w-2 h-2 bg-surface-highest'
              }`}
            />
          ))}
        </div>
      </div>

      {/* CTA Button */}
      <div className="relative z-10 w-full max-w-md mt-auto animate-slide-up shrink-0" style={{ animationDelay: '0.6s' }}>
        <button
          onClick={() => router.push('/signup')}
          className="w-full py-4 bg-emerald-wind text-on-emerald font-semibold text-lg rounded-xl neon-box haptic-press transition-all duration-200 hover:brightness-110 leading-normal"
        >
          Mulai Sekarang
        </button>
        <p className="text-center mt-6 text-sm text-on-surface-variant leading-loose">
          Sudah punya akun?{' '}
          <button onClick={() => router.push('/login')} className="text-emerald-wind font-medium hover:underline">
            Masuk
          </button>
        </p>
      </div>
    </div>
  );
}
