'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { registerUser } from '@/lib/auth';

export default function SignupPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [vehicleType, setVehicleType] = useState(null);
  const [vehicleName, setVehicleName] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSignup = (e) => {
    e.preventDefault();
    setError('');
    setStep(2);
  };

  const handleContinue = () => {
    setError('');
    const result = registerUser({ name, email, password, vehicleType, vehicleName });

    if (!result.ok) {
      setError(result.error);
      return;
    }

    setSuccess(true);
    setTimeout(() => {
      router.push('/login');
    }, 2000);
  };

  if (success) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-5 relative">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full bg-emerald-wind/10 blur-3xl pointer-events-none" />
        <div className="animate-slide-up text-center space-y-4 relative z-10">
          <div className="w-20 h-20 rounded-full bg-emerald-wind/20 flex items-center justify-center neon-glow mx-auto">
            <span className="text-4xl">✅</span>
          </div>
          <h2 className="text-2xl font-bold text-on-surface">Pendaftaran Berhasil!</h2>
          <p className="text-sm text-on-surface-variant leading-relaxed px-4">
            Akun kamu telah dibuat. Kamu akan diarahkan ke halaman login…
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center px-5 py-12 relative overflow-y-auto overflow-x-hidden">
      {/* Background orb */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full bg-emerald-wind/5 blur-3xl pointer-events-none" />

      {/* Logo */}
      <div className="relative z-10 text-center mb-8 animate-fade-in shrink-0">
        <h1 className="text-3xl font-bold gradient-text">AeolusCharge</h1>
      </div>

      {/* Step 1: Credentials */}
      <div className={`relative z-10 w-full max-w-md transition-all duration-500 shrink-0 ${step === 1 ? 'animate-fade-in' : ''}`}>
        {step >= 1 && (
          <div className="glass-card-gradient p-6 mb-6">
            <h2 className="text-2xl font-semibold text-on-surface mb-1">Buat Akun</h2>
            <p className="text-sm text-on-surface-variant mb-6 leading-relaxed">Bergabunglah untuk masa depan energi bersih.</p>

            <form onSubmit={handleSignup} className="space-y-4">
              <input
                type="text"
                placeholder="Nama Lengkap"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full glass-input px-5 py-3.5 text-sm placeholder-outline"
                required
              />
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full glass-input px-5 py-3.5 text-sm placeholder-outline"
                required
              />
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full glass-input px-5 py-3.5 text-sm placeholder-outline pr-12"
                  required
                  minLength={6}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-outline"
                >
                  {showPassword ? (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                  ) : (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  )}
                </button>
              </div>

              <button
                type="submit"
                className="w-full mt-2 py-3.5 bg-emerald-wind text-on-emerald font-semibold rounded-xl neon-box haptic-press transition-all hover:brightness-110"
              >
                Daftar
              </button>
            </form>

            <div className="flex items-center gap-3 my-6">
              <div className="flex-1 h-px bg-white/10" />
              <span className="text-xs text-outline font-medium uppercase tracking-wider">atau</span>
              <div className="flex-1 h-px bg-white/10" />
            </div>

            <div className="space-y-3 mb-6">
              <button className="w-full glass-input flex items-center justify-center gap-3 px-5 py-3.5 text-sm font-medium text-on-surface haptic-press hover:border-white/20 transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                Daftar dengan Google
              </button>
              <button className="w-full glass-input flex items-center justify-center gap-3 px-5 py-3.5 text-sm font-medium text-on-surface haptic-press hover:border-white/20 transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.52-3.23 0-1.44.64-2.2.52-3.07-.4C3.79 16.25 4.36 9.11 8.85 8.84c1.27.07 2.15.72 2.88.76.82-.17 1.61-.85 2.89-.77 1.55.1 2.71.74 3.48 2.04-3.16 1.9-2.39 6.12.47 7.3-.56 1.42-1.27 2.8-2.52 4.11zM12.1 8.77c-.14-2.37 1.74-4.42 3.95-4.6.32 2.63-2.33 4.82-3.95 4.6z"/></svg>
                Daftar dengan Apple
              </button>
            </div>
            
            <p className="text-center text-sm text-on-surface-variant">
              Sudah punya akun?{' '}
              <button onClick={() => router.push('/login')} className="text-emerald-wind font-medium hover:underline">
                Masuk
              </button>
            </p>
          </div>
        )}

        {/* Step 2: Vehicle Profile */}
        {step === 2 && (
          <div className="glass-card-gradient p-6 animate-slide-up">
            <h2 className="text-xl font-semibold text-on-surface mb-1">Pilih Profil Kendaraan</h2>
            <p className="text-sm text-on-surface-variant mb-6 leading-relaxed">Optimalkan pengisian untuk kendaraanmu.</p>

            {error && (
              <div className="mb-4 p-3 rounded-xl bg-error/10 border border-error/30 text-error text-sm text-center animate-fade-in">
                {error}
              </div>
            )}

            <div className="grid grid-cols-2 gap-4 mb-6">
              {/* EV Car */}
              <button
                onClick={() => setVehicleType('car')}
                className={`glass-card p-5 flex flex-col items-center gap-3 haptic-press transition-all duration-300 ${
                  vehicleType === 'car' ? 'border-emerald-wind/50 neon-box' : ''
                }`}
              >
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <rect x="6" y="20" width="36" height="16" rx="4" stroke={vehicleType === 'car' ? '#4edea3' : '#86948a'} strokeWidth="2" />
                  <path d="M12 20L16 10H32L36 20" stroke={vehicleType === 'car' ? '#4edea3' : '#86948a'} strokeWidth="2" strokeLinecap="round" />
                  <circle cx="14" cy="36" r="3" stroke={vehicleType === 'car' ? '#4edea3' : '#86948a'} strokeWidth="2" />
                  <circle cx="34" cy="36" r="3" stroke={vehicleType === 'car' ? '#4edea3' : '#86948a'} strokeWidth="2" />
                  <path d="M22 26L20 30H26L24 26" stroke={vehicleType === 'car' ? '#4edea3' : '#86948a'} strokeWidth="1.5" />
                </svg>
                <span className={`text-sm font-medium ${vehicleType === 'car' ? 'text-emerald-wind' : 'text-on-surface-variant'}`}>
                  Mobil Listrik
                </span>
              </button>

              {/* EV Bike */}
              <button
                onClick={() => setVehicleType('bike')}
                className={`glass-card p-5 flex flex-col items-center gap-3 haptic-press transition-all duration-300 ${
                  vehicleType === 'bike' ? 'border-emerald-wind/50 neon-box' : ''
                }`}
              >
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <circle cx="12" cy="34" r="6" stroke={vehicleType === 'bike' ? '#4edea3' : '#86948a'} strokeWidth="2" />
                  <circle cx="36" cy="34" r="6" stroke={vehicleType === 'bike' ? '#4edea3' : '#86948a'} strokeWidth="2" />
                  <path d="M12 34L20 16H28L36 34" stroke={vehicleType === 'bike' ? '#4edea3' : '#86948a'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M20 16L24 34" stroke={vehicleType === 'bike' ? '#4edea3' : '#86948a'} strokeWidth="2" />
                  <rect x="18" y="12" width="8" height="4" rx="2" stroke={vehicleType === 'bike' ? '#4edea3' : '#86948a'} strokeWidth="1.5" />
                </svg>
                <span className={`text-sm font-medium ${vehicleType === 'bike' ? 'text-emerald-wind' : 'text-on-surface-variant'}`}>
                  Motor Listrik
                </span>
              </button>
            </div>

            {vehicleType && (
              <div className="mb-6 animate-fade-in">
                <label className="block text-xs font-medium text-on-surface-variant mb-2 ml-1">Nama Kendaraan</label>
                <input
                  type="text"
                  placeholder={vehicleType === 'car' ? 'Contoh: Hyundai Ioniq 5' : 'Contoh: Alva One'}
                  value={vehicleName}
                  onChange={(e) => setVehicleName(e.target.value)}
                  className="w-full glass-input px-5 py-3.5 text-sm placeholder-outline"
                  required
                />
              </div>
            )}

            <button
              onClick={handleContinue}
              disabled={!vehicleType || !vehicleName.trim()}
              className={`w-full py-3.5 font-semibold rounded-xl haptic-press transition-all ${
                vehicleType && vehicleName.trim()
                  ? 'bg-emerald-wind text-on-emerald neon-box hover:brightness-110'
                  : 'bg-surface-highest text-outline cursor-not-allowed'
              }`}
            >
              Daftar Sekarang
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
