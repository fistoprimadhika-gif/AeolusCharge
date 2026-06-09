// ===== SAMPLE DATA FOR AEOLUSCHARGE PWA =====

export const user = {
  name: 'Alex Rivers',
  email: 'alex.rivers@email.com',
  membership: 'Pro Member',
  location: 'Semarang, Jawa Tengah',
  avatar: 'AR',
  balance: 2450,
  balanceValue: 2082500,
  co2SavedMonth: 247.3,
  co2SavedTotal: 892.5,
  treesEquivalent: 12,
};

export const stations = [
  {
    id: 'alpha',
    name: 'AeroHub Alpha',
    address: 'Jl. Pemuda No. 45, Semarang',
    distance: '2.4 km',
    maxPower: 150,
    currentOutput: 87,
    windSpeed: 12,
    windStatus: 'Optimal',
    status: 'available',
    statusLabel: 'Tersedia',
    price: 850,
    plnPrice: 1650,
    savings: 51,
    slots: [
      { id: 'A1', type: 'Type 2 AC', power: 22, status: 'available', statusLabel: 'Tersedia' },
      { id: 'A2', type: 'CCS DC', power: 150, status: 'busy', statusLabel: 'Terpakai' },
      { id: 'B1', type: 'CHAdeMO', power: 50, status: 'available', statusLabel: 'Tersedia' },
      { id: 'B2', type: 'Type 2 AC', power: 22, status: 'available', statusLabel: 'Tersedia' },
    ],
    pinPosition: { top: '35%', left: '30%' },
    coordinates: [-6.975, 110.415],
    initial: 'A',
  },
  {
    id: 'beta',
    name: 'AeroHub Beta',
    address: 'Jl. Gajah Mada No. 12, Semarang',
    distance: '4.1 km',
    maxPower: 350,
    currentOutput: 220,
    windSpeed: 8,
    windStatus: 'Moderate',
    status: 'full',
    statusLabel: 'Penuh',
    price: 900,
    plnPrice: 1650,
    savings: 45,
    slots: [],
    pinPosition: { top: '55%', left: '65%' },
    coordinates: [-6.985, 110.422],
    initial: 'B',
  },
  {
    id: 'gamma',
    name: 'AeroHub Gamma',
    address: 'Jl. Diponegoro No. 78, Semarang',
    distance: '6.8 km',
    maxPower: 50,
    currentOutput: 38,
    windSpeed: 15,
    windStatus: 'Optimal',
    status: 'available',
    statusLabel: 'Tersedia',
    price: 800,
    plnPrice: 1650,
    savings: 52,
    slots: [
      { id: 'C1', type: 'Type 2 AC', power: 22, status: 'available', statusLabel: 'Tersedia' },
      { id: 'C2', type: 'CCS DC', power: 50, status: 'available', statusLabel: 'Tersedia' },
    ],
    pinPosition: { top: '70%', left: '45%' },
    coordinates: [-6.995, 110.425],
    initial: 'G',
  },
];

export const chargingSession = {
  percentage: 78,
  energyAdded: 42.5,
  cost: 36125,
  power: 87,
  windSpeed: 12,
  windStatus: 'Optimal',
  timeRemaining: '2j 15m',
  targetSoC: 90,
  station: 'AeroHub Alpha',
  slot: 'A1',
  slotType: 'Type 2 AC',
  startTime: '14:30',
  endTime: '17:04',
  duration: '2j 34m',
  date: '10 Jun 2026',
};

export const sessionHistory = [
  {
    id: 1,
    station: 'AeroHub Alpha',
    location: 'Jl. Pemuda, Semarang',
    energy: 42.5,
    cost: 36125,
    date: '10 Jun 2026',
    windPowered: true,
  },
  {
    id: 2,
    station: 'AeroHub Gamma',
    location: 'Jl. Diponegoro, Semarang',
    energy: 28.3,
    cost: 24055,
    date: '7 Jun 2026',
    windPowered: true,
  },
  {
    id: 3,
    station: 'AeroHub Alpha',
    location: 'Jl. Pemuda, Semarang',
    energy: 35.0,
    cost: 29750,
    date: '3 Jun 2026',
    windPowered: true,
  },
];

export const weeklyUsage = [18, 25, 15, 30, 22, 35, 28];
export const weeklyLabels = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];

export const tokenPackages = [
  {
    id: 'small',
    name: 'Paket Angin S',
    amount: 20000,
    amountLabel: '20k',
    price: 17000,
    savings: '5%',
    popular: false,
  },
  {
    id: 'medium',
    name: 'Paket Angin M',
    amount: 50000,
    amountLabel: '50k',
    price: 42500,
    savings: '10%',
    popular: true,
  },
  {
    id: 'large',
    name: 'Paket Angin L',
    amount: 100000,
    amountLabel: '100k',
    price: 80000,
    savings: '15%',
    popular: false,
  },
];

export const paymentMethods = [
  { id: 'gopay', name: 'GoPay', icon: '💳' },
  { id: 'ovo', name: 'OVO', icon: '💜' },
  { id: 'shopeepay', name: 'ShopeePay', icon: '🛍️' },
  { id: 'dana', name: 'DANA', icon: '💸' },
  { id: 'linkaja', name: 'LinkAja', icon: '🔗' },
  { id: 'qris', name: 'QRIS', icon: '📱' },
  { id: 'bca', name: 'BCA VA', icon: '🏦' },
  { id: 'mandiri', name: 'Mandiri', icon: '🟡' },
];

export const faqItems = [
  {
    question: 'Bagaimana cara kerja token kWh?',
    answer: 'Token kWh adalah kredit energi prabayar yang bisa kamu gunakan untuk mengisi daya kendaraan listrik di stasiun AeolusCharge. Beli token melalui aplikasi, dan saldo akan otomatis terpotong saat sesi pengisian berlangsung.',
  },
  {
    question: 'Kenapa pengisian tiba-tiba berhenti?',
    answer: 'Pengisian dapat berhenti karena beberapa alasan: target SoC tercapai, saldo token habis, gangguan koneksi IoT, atau sistem perlindungan baterai kendaraan aktif. Cek riwayat sesi untuk detail.',
  },
  {
    question: 'Apa itu Vehicle Handshake?',
    answer: 'Vehicle Handshake adalah proses negosiasi protokol antara aplikasi dan sistem manajemen baterai (BMS) kendaraanmu. Proses ini memastikan kompatibilitas dan keamanan sebelum pengisian dimulai.',
  },
  {
    question: 'Bagaimana jika angin lemah?',
    answer: 'Saat kecepatan angin rendah, energi tetap tersedia dari Battery Energy Storage System (BESS). Namun, tarif mungkin sedikit lebih tinggi karena cadangan energi yang digunakan.',
  },
  {
    question: 'Cara mendapatkan tarif Rp 850/kWh?',
    answer: 'Tarif Rp 850/kWh tersedia saat kondisi angin optimal (>10 m/s). Gunakan fitur Wind Surge di aplikasi untuk melihat tarif real-time dan pilih waktu pengisian terbaik.',
  },
];

export const impactStats = {
  windUtility: 89,
  gridSavings: 42,
  totalSessions: 34,
  totalEnergy: 380,
  co2Prevented: 247.3,
  treesEquivalent: 12,
};

export const savingsData = {
  '1M': {
    labels: ['W1', 'W2', 'W3', 'W4'],
    aeolus: [45000, 52000, 38000, 61000],
    pln: [88000, 102000, 74000, 119000],
  },
  '3M': {
    labels: ['Apr', 'Mei', 'Jun'],
    aeolus: [180000, 210000, 196000],
    pln: [350000, 410000, 383000],
  },
  '1Y': {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun'],
    aeolus: [150000, 175000, 160000, 180000, 210000, 196000],
    pln: [290000, 340000, 312000, 350000, 410000, 383000],
  },
};
