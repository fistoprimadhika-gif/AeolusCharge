# AeolusCharge — Antigravity PWA Prompt
> Wind-to-Wheel: Inovasi Stasiun Pengisian EV Mandiri Energi dengan Kontrol IoT Terintegrasi

---

## 🎯 OVERVIEW

Build a **Progressive Web App (PWA)** called **AeolusCharge** — a mobile-first IoT application for managing smart EV charging stations powered 100% by wind turbines. The app serves as a full end-to-end experience: from discovering nearby stations, performing vehicle handshake via IoT, purchasing energy tokens (kWh credits), monitoring active charging sessions in real time, to viewing green energy impact analytics. Prioritize mobile layout (375–430px), but ensure full responsiveness up to desktop (max-width 768px content container). The app should feel like a **premium clean-tech cockpit** — not a generic EV app.

**App Tagline:** *"Powered by Nature, Controlled by You."*

---

## 🎨 DESIGN SYSTEM

### Color Palette
```
Background (Deep Space):   #020617
Surface:                   #0c1324
Surface Container Low:     #151b2d
Surface Container:         #191f31
Surface Container High:    #23293c
Surface Container Highest: #2e3447

Primary (Emerald Wind):    #4edea3  ← main brand, CTAs, progress
Primary Container:         #10b981
On Primary:                #003824

Secondary (Cyber Blue):    #89ceff  ← IoT status, data overlays
Secondary Container:       #00a2e6

On Surface (text):         #dce1fb
On Surface Variant:        #bbcabf
Outline:                   #86948a
Error:                     #ffb4ab
```

### Typography
- **Font Family:** Inter (import from Google Fonts)
- Display Large: Inter 700, 48px / -0.02em tracking
- Headline LG: Inter 600, 32px / -0.01em tracking
- Headline MD: Inter 600, 24px
- Headline LG Mobile: Inter 600, 28px (use this for most page titles)
- Body LG: Inter 400, 18px
- Body MD: Inter 400, 16px
- Label MD: Inter 500, 14px / +0.02em tracking
- Label SM: Inter 600, 12px

### Visual Language: Ultra-Modern Dark Glassmorphism
- **Background:** Fixed deep-space dark `#020617` with 2 radial gradient orbs (Emerald at 15% left, Cyber Blue at 85% right), each at 5% opacity — creates subtle atmospheric depth
- **Glass Cards:**
  - `background: rgba(12, 19, 36, 0.6)`
  - `backdrop-filter: blur(20px)`
  - `border: 1px solid rgba(255, 255, 255, 0.08)`
  - `box-shadow: 0 8px 32px rgba(0,0,0,0.3)`
  - Gradient overlay: `linear-gradient(135deg, rgba(255,255,255,0.05) 0%, transparent 100%)`
- **Neon Glow (Active States):** `filter: drop-shadow(0 0 15px rgba(78, 222, 163, 0.3))`
- **Neon Text Glow:** `text-shadow: 0 0 10px rgba(78, 222, 163, 0.5)`
- **Top Bar:** Fixed, `bg-surface/80`, `backdrop-blur-xl`, `border-bottom: 1px solid rgba(255,255,255,0.1)`, subtle emerald shadow
- **Border Radius:** Cards = 16px, Buttons = 12px, Pills/Chips = 9999px
- **Spacing:** 4px unit grid. Container margin = 20px. Standard card padding = 16px.
- **No scrollbar** visible (hide with CSS)
- **Headings with gradient:** `background: linear-gradient(to right, #4edea3, #89ceff); -webkit-background-clip: text; color: transparent`

### Components
- **Primary Button:** Solid `#4edea3` fill, `#003824` text, `rounded-xl`, py-4, with `box-shadow: 0 0 15px rgba(78,222,163,0.3)`
- **Secondary Button:** Glass-style, `border: 1px solid rgba(78,222,163,0.4)`, emerald text
- **Danger Button:** `bg-error/10 border border-error/30 text-error`, rounded-xl
- **Status Chip:** Rounded-full pill — Available = emerald bg, Full = red bg, Busy = amber
- **IoT Toggle:** Large tactile switch, Cyber Blue glow when active
- **Circular Progress Ring:** SVG circle, `stroke: #4edea3`, rounded linecap, animated with CSS `stroke-dashoffset`
- **Bottom Navigation Bar:** Fixed, 4 tabs — Home, Map, Wallet, Impact — glass background, active tab gets emerald label + filled icon

---

## 📱 APP SCREENS & FLOW

### Screen 1: Splash & Onboarding

**Purpose:** First impression. Establish brand + explain the wind-powered concept in 3 swipeable cards.

**Layout:**
- Centered single column, full-screen dark background with animated pulsing emerald orb
- **Logo:** "AeolusCharge" in gradient text (emerald → cyber blue), 48px bold
- **Tagline below:** "Wind-Powered Future" — white, 24px
- **3 swipeable onboarding cards (horizontal swipe):**
  1. Card 1 — Icon: wind turbine. Title: "100% Energi Angin". Desc: "Stasiun kami ditenagai penuh oleh turbin angin lokal, nol emisi, nol bahan bakar fosil."
  2. Card 2 — Icon: battery bolt. Title: "Simpan & Pantau". Desc: "Energi disimpan di BESS dan dialirkan ke kendaraan kamu secara real-time, kapanpun diperlukan."
  3. Card 3 — Icon: phone/IoT. Title: "Kendali di Tanganmu". Desc: "Kelola sesi pengisian, beli token kWh, dan hentikan pengisian dari mana saja via aplikasi ini."
- **Dot indicators** below cards (3 dots, active = emerald)
- **"Mulai Sekarang" button** — full-width emerald primary button at bottom with neon glow
- Small text link: "Sudah punya akun? Masuk"

---

### Screen 2: Login & Vehicle Setup

**Purpose:** Authentication + initial vehicle profile selection. Two-step flow on one screen (login → then vehicle picker appears below).

**Layout:**
- **Header:** AeolusCharge logo gradient text, centered
- **Step 1 — Login Form:**
  - Title: "Welcome Back", subtitle: "Sign in to manage your clean energy."
  - Email input field (glass-style, rounded-full)
  - Password input field with show/hide toggle
  - **"Masuk" button** — full-width emerald, rounded-full
  - Divider "atau"
  - **Google SSO button** — glass style, Google logo icon, "Lanjutkan dengan Google"
  - **Apple SSO button** — glass style, Apple logo icon, "Lanjutkan dengan Apple"

- **Step 2 — Vehicle Profile (appears after login, on same screen scroll):**
  - Title: "Pilih Profil Kendaraan", subtitle: "Optimalkan pengisian untuk kendaraanmu."
  - Two large selectable card options side-by-side:
    - **Mobil Listrik** (EV Car icon, selected state = emerald border glow)
    - **Motor Listrik** (EV Bike icon)
  - **"Lanjutkan" button** — full-width emerald

---

### Screen 3: Home Dashboard

**Purpose:** Main hub. Shows user balance, wind generation status, recent activity, and quick actions.

**Layout (scrollable):**
- **Fixed Top Bar:** Hamburger menu (left) | "AeolusCharge" gradient logo (center) | User avatar circle (right)
- **Welcome Section:** "Welcome back," (muted label) + user's name (headline bold) | "Pro Member" chip with eco icon on right
- **Wind Credits Balance Card (Glassmorphic hero card):**
  - Label: "WIND CREDITS BALANCE" (all caps, muted, tracking-wide)
  - Wallet icon (top right)
  - Large number in emerald with neon text glow: e.g. **2,450 kWh**
  - Subtext: ↑ +120 kWh this month from grid sharing (cyber blue arrow)
  - Two buttons row: **"Top Up"** (primary emerald) | **"Transfer"** (secondary glass)
  - Subtle emerald radial glow blob behind, hidden by card overflow

- **Charging History Section:**
  - Title "Riwayat Pengisian" + "Lihat Semua >" link
  - Mini bar chart (last 7 days) using inline SVG bars, emerald color
  - Below chart: 3 recent session cards (glass):
    - Each shows: Station name + location | kWh charged | Rp cost | Date | small "Wind Powered" chip

- **Nearby Stations Quick View:**
  - Title "Stasiun Terdekat"
  - 2 horizontal scrollable station cards:
    - Station name, distance, max power (kW), Available/Full status chip
    - "Navigasi" button on each card

- **Quick Actions Row (4 icons):**
  - Find Station | Buy Token | Active Session | Help

- **Fixed Bottom Navigation Bar:**
  - Home (filled icon, emerald) | Peta | Dompet | Dampak

---

### Screen 4: Tracking Map Interface

**Purpose:** Find nearby AeolusCharge stations with live availability status.

**Layout:**
- **Fixed Top Bar:** Back/menu icon | "AeolusCharge" gradient title | Avatar
- **Filter chips row (horizontal scroll):** "Semua", "Tersedia", "Cepat (DC)", "Lambat (AC)" — pill chips, active = emerald bg
- **Map Area (main content — 55% screen height):**
  - Simulated map background (dark tile map style using CSS grid + gradient or static background)
  - **Station Marker Pins:** Custom circular pins:
    - Green pulsing dot = Available
    - Red dot = Penuh
    - Amber dot = Sibuk
  - Each pin shows station initial letter
  - Selected pin expands to show station name popup card

- **Bottom Sheet (45% screen height, slides up):**
  - "2 Stasiun Tersedia" header
  - Scrollable list of station cards:
    - **Station Card:**
      - Station name bold | Status chip (Available/Penuh)
      - Distance (e.g. "2.4 km") + Max power (e.g. "150 kW")
      - Wind speed live indicator: small turbine icon + "12 m/s — Optimal"
      - **"Pilih Stasiun"** button — emerald primary, small
  - Sample stations:
    - "Aeolus Alpha" — Tersedia — 2.4 km — 150 kW
    - "Aeolus Beta" — Penuh — 4.1 km — 350 kW
    - "Aeolus Gamma" — Tersedia — 6.8 km — 50 kW

---

### Screen 5: Station Detail

**Purpose:** Full info about selected station before initiating charge.

**Layout (scrollable):**
- **Fixed Top Bar:** Back arrow | "AeolusCharge" logo | Avatar
- **Hero Info Section:**
  - Station name: "AeroHub Alpha" — headline bold
  - Address + distance: small muted text with location icon
  - Status chip: "Tersedia" (emerald)

- **Live Wind Data Cards (2-column grid):**
  - **Kecepatan Angin:** "12 m/s" emerald bold + "Optimal Generation" label
  - **Output Saat Ini:** "87 kW" + bar progress (70% of max)

- **Pricing Card (glassmorphic):**
  - Label: "Tarif Saat Ini (Wind Surge)"
  - **Rp 850 / kWh** — emerald headline (vs. Rp 1.650 PLN)
  - Subtext: "51% lebih hemat dari jaringan PLN 💨"
  - Energy conversion formula displayed small: P = ½ · ρ · A · v³ · Cp

- **Charger Slots Section:**
  - Title: "Slot Pengisian"
  - Grid of charger slot cards (2 columns):
    - Slot A1: Type 2 AC — 22 kW — "Tersedia" green chip
    - Slot A2: CCS DC — 150 kW — "Terpakai" amber chip
    - Slot B1: CHAdeMO — 50 kW — "Tersedia" green chip
    - Slot B2: Type 2 AC — 22 kW — "Tersedia" green chip

- **CTA Button (sticky bottom):**
  - Full-width emerald: **"Mulai Pengisian di Slot Ini"** with lightning bolt icon + neon glow

---

### Screen 6: IoT Vehicle Handshake

**Purpose:** Real-time Bluetooth/IoT connection between app and vehicle's battery management system.

**Layout (centered, full screen):**
- **Fixed Top Bar:** "Batal" text button (left) | "AeolusCharge" gradient (center)
- **Animated Connection Visual (center of screen):**
  - Two pulsing concentric rings — outer = slow rotation, inner = faster
  - Center icon: car/bike silhouette
  - Connecting dots animation between car icon and charging bolt icon
  - Status text: **"Establishing Handshake"** — emerald headline with pulse fade animation
  - Subtext: "Negosiasi protokol aman dengan sistem manajemen kendaraan."

- **Live Vehicle Battery Data Cards (appears as data streams in, with stagger animation):**
  - **Target SoC:** Input slider 50–100%, "Sync..." label (Cyber Blue chip) → updates to locked % after handshake
  - **Battery Health:** "98%" — "Baik" (emerald)
  - **Temp Baterai:** "27°C" — "Normal"
  - **Estimated Range After Charge:** "280 km"
  - Each card = glassmorphic with a small shimmer loading state before data populates

- **Status Steps (vertical progress):**
  - ✅ Mendeteksi kendaraan
  - 🔄 Membaca BMS... (animated spinner)
  - ⬜ Konfirmasi sesi

- **"Konfirmasi & Lanjutkan" Button (bottom):** Appears emerald after handshake complete; grayed out during connection

---

### Screen 7: Energy Wallet & Token Selector

**Purpose:** Buy kWh tokens (similar to prepaid electricity top-up).

**Layout (scrollable):**
- **Fixed Top Bar:** Back arrow | "AeolusCharge" logo
- **Current Balance Card:**
  - Label: "Saldo Saat Ini"
  - **2,450 e-kWh** — large emerald display text with neon glow
  - Subtext: "≈ Rp 2.082.500 nilai energi"

- **"Beli Token" Section:**
  - Title: "Pilih Paket Token"
  - 3 token package cards (3-column grid, center card elevated + highlighted as "Populer"):
    - **Paket Angin S:** 20k kWh — Rp 17.000 — small chip "Hemat 5%"
    - **Paket Angin M:** ⭐ 50k kWh — Rp 42.500 — "POPULER" chip (emerald glow border, slightly elevated)
    - **Paket Angin L:** 100k kWh — Rp 80.000 — "Hemat 15%"
  - Each card: glass background, token amount bold, price below, % savings chip

- **Custom Amount Input:**
  - Title: "Atau masukkan nominal bebas"
  - Currency input field: "Rp ______" (glass rounded input)
  - Auto-converts below: "= XX kWh energi angin"

- **Payment Method:**
  - Title: "Metode Pembayaran"
  - Options row: GoPay | OVO | QRIS | Transfer Bank — icon buttons, tappable
  - Selected = emerald border

- **"Beli Sekarang" CTA Button:** Full-width emerald sticky bottom

---

### Screen 8: Payment Success

**Purpose:** Confirmation screen post-purchase.

**Layout (centered, full screen):**
- Animated success checkmark (circular SVG stroke animation, emerald)
- Large pulsing emerald orb glow behind checkmark
- **Title:** "Pembayaran Berhasil! 🎉"
- **Token added:** "+50,000 e-kWh" — emerald display text
- Summary card (glass):
  - Nominal Bayar: Rp 42.500
  - Token Ditambahkan: 50.000 kWh
  - Metode: GoPay
  - Waktu: [timestamp]
- Green fact: "🌬️ 50 kWh dari angin = mencegah 35 kg CO₂"
- Two buttons:
  - **"Mulai Pengisian Sekarang"** — primary emerald
  - **"Kembali ke Beranda"** — secondary glass

---

### Screen 9: Active Charging Session

**Purpose:** Real-time monitoring dashboard during active charging.

**Layout (centered, full screen):**
- **Fixed Top Bar:** Close (X) | "Active Session" gradient | Avatar
- **Station Chip:** "⚡ Charging — AeroHub Alpha" — glass pill at top
- **Giant Circular Progress Ring (center, ~70% screen width):**
  - SVG circle ring, emerald stroke, rounded linecap
  - Pulsing outer glow animation
  - Center: **78%** — large emerald display with neon glow
  - Below center: "2h 15m remaining" — muted small text

- **Live Stats Grid (2×2):**
  - **Energi Ditambahkan:** "42.5 kWh" + ↑ trend icon (Cyber Blue)
  - **Biaya Saat Ini:** "Rp 36.125" + "51% vs PLN" (emerald savings label)
  - **Daya Masuk:** "87 kW" real-time
  - **Angin Saat Ini:** "12 m/s — Optimal" + mini turbine icon

- **Target Charge Slider:**
  - Title: "Target Pengisian"
  - Current target: "90%" — emerald bold
  - Horizontal range slider: 50% → 100%, tick marks at 50, 80, 100
  - Auto updates estimated time remaining

- **Remote Control Buttons:**
  - **"Hentikan Pengisian"** — full-width danger button (red/glass), stop icon
  - Auto-stop note: "Pengisian berhenti otomatis saat target tercapai"

---

### Screen 10: Digital Receipt

**Purpose:** End-of-session receipt after charging completes.

**Layout (centered scrollable):**
- **Header:** Checkmark icon + "Sesi Selesai" — emerald headline
- **Receipt Card (glassmorphic, dashed border top = "receipt paper" feel):**
  - Station: AeroHub Alpha
  - Slot: A1 — Type 2 AC
  - Durasi: 2j 34m
  - Energi: 42.5 kWh
  - Biaya: Rp 36.125
  - Metode: e-kWh Token
  - Mulai: 14:30 | Selesai: 17:04

- **Green Impact Box (emerald tint card):**
  - "💨 Kamu baru saja mencegah 29.7 kg CO₂ masuk atmosfer"
  - Total CO₂ saved all-time counter

- **Buttons:**
  - "Unduh Struk PDF"
  - "Bagikan ke Sosial Media" (share icon)
  - "Kembali ke Beranda" — secondary glass

---

### Screen 11: Impact Dashboard

**Purpose:** Environmental & financial analytics — green energy contribution visualization.

**Layout (scrollable):**
- **Fixed Top Bar:** Back | "AeolusCharge" logo
- **Analytics eyebrow:** "ANALYTICS" — Cyber Blue uppercase label
- **Title:** "Green Energy Impact" — headline
- **Subtitle:** "Kontribusimu dalam mewujudkan Indonesia Hijau"

- **Hero Impact Metric (full-width glass card):**
  - "Total CO₂ Dicegah" label
  - **247.3 kg** — large white display with neon glow + subtle wind animation
  - "Setara menanam 12 pohon 🌳"

- **Savings Trend Chart:**
  - Title: "Tren Penghematan Biaya"
  - Time filter tabs: 1M | 3M | 1Y
  - Line/area chart using SVG: Emerald fill-below-line chart, X = dates, Y = Rp saved
  - Comparison line: PLN Cost (muted) vs AeolusCharge cost (emerald)

- **Stats Grid (2×2 cards):**
  - **Wind Utility:** "89%" — "Sumber Angin" label
  - **Grid Mix:** "42%" — "Penghematan vs PLN"
  - **Green Sessions:** "34 sesi" — total charging sessions
  - **Energi Terbarukan:** "380 kWh" — total consumed

- **Monthly Badge:** "🏆 Green Champion bulan ini!" — gold chip

---

### Screen 12: Customer Support / Help Center

**Purpose:** FAQ, contact support, tutorial access.

**Layout (scrollable):**
- **Fixed Top Bar:** Back | "Bantuan" title | Search icon
- **Quick Action Cards (2 columns):**
  - Chat Support (Cyber Blue icon)
  - Panduan Video (emerald icon)
  - FAQ (muted icon)
  - Lapor Masalah (error/red icon)

- **FAQ Accordion List:**
  - "Bagaimana cara kerja token kWh?" [expandable]
  - "Kenapa pengisian tiba-tiba berhenti?" [expandable]
  - "Apa itu Vehicle Handshake?" [expandable]
  - "Bagaimana jika angin lemah?" [expandable]
  - "Cara mendapatkan tarif Rp 850/kWh?" [expandable]
  - Each accordion: glass card, chevron icon rotates on expand, body text reveals with slide animation

- **Contact Form (glass card):**
  - Title: "Kirim Pesan"
  - Textarea: "Jelaskan masalahmu..."
  - Upload attachment button
  - **"Kirim"** — emerald button

---

## 🧭 NAVIGATION FLOW

```
Splash/Onboarding
      ↓
Login & Vehicle Setup
      ↓
Home Dashboard ←──────────────────────────────────────┐
      ↓                                               │
  [4 tabs via Bottom Nav]                             │
  ┌──────────────────────────────────────────────┐   │
  │ Home │ Peta → Station Detail → IoT Handshake  │   │
  │      │     → Energy Wallet → Payment Success  │   │
  │      │     → Active Session → Digital Receipt │──→┘
  │      │ Dompet → Token Selector → Payment      │
  │      │ Dampak → Impact Dashboard              │
  │      │ (Hamburger) → Help Center              │
  └──────────────────────────────────────────────┘
```

**Bottom Nav:** Fixed, glass background, 4 icons with labels:
- 🏠 Beranda (Home icon, filled active)
- 🗺️ Peta (map icon)
- 💰 Dompet (wallet icon)
- 🌿 Dampak (eco/leaf icon)

**Transitions:** Horizontal slide between sibling pages. Vertical slide-up for bottom sheets and modal overlays.

---

## ⚙️ PWA REQUIREMENTS

- **Manifest:** App name "AeolusCharge", short name "Aeolus", start URL "/", display: standalone, background_color: "#020617", theme_color: "#4edea3", icons at 192×192 and 512×512 (emerald wind turbine icon)
- **Service Worker:** Cache main screens for offline display (show "Mode Offline" banner if no connection)
- **Install Banner:** Prompt "Tambahkan ke Layar Utama" after 2nd session
- **Responsive Breakpoints:** Mobile-first (375px). Tablet (768px) shows 2-column layout for cards. Desktop (1024px+) shows a max-width centered container with side margins.
- **Safe Area Insets:** `padding: env(safe-area-inset-bottom)` on bottom nav for iPhone notch support
- **Pull-to-Refresh** on Home Dashboard
- **Haptic Feedback:** Simulate via short CSS scale animations on button press (`active:scale-95 duration-150`)

---

## 🌟 KEY INTERACTIONS & MICRO-ANIMATIONS

1. **Charging Ring:** Animates `stroke-dashoffset` from 0 to target % on page load (1.5s ease-out)
2. **IoT Handshake:** Rotating concentric rings CSS animation, data cards stagger-fade in (100ms delay each)
3. **Token Card Hover:** Center "Populer" card has permanent slight elevation (`transform: translateY(-8px)`) + emerald box glow
4. **Onboarding Swipe:** Smooth CSS scroll snap on horizontal card container
5. **Success Screen Checkmark:** SVG stroke-dashoffset animation on load (circle draws itself)
6. **Status Chips:** "Tersedia" = soft pulse animation on the green dot indicator
7. **Neon Glow on Balance:** `text-shadow` neon glow on emerald balance numbers
8. **Bottom Sheet Drag:** Simulate drag handle on bottom sheets (the horizontal pill at top)
9. **Impact Numbers:** Count-up animation on CO₂ and kWh stats when Impact page loads
10. **Page Load Skeleton:** Gray animated shimmer on cards while data "loads" (CSS shimmer animation)

---

## 📋 SAMPLE DATA TO DISPLAY

**User:** Alex Rivers | Pro Member | Semarang, Jawa Tengah
**Balance:** 2,450 kWh credits
**Nearest station:** AeroHub Alpha — 2.4 km — 87 kW output — Available
**Active session (if on that screen):** 78% charged, 42.5 kWh added, Rp 36.125, 2h 15m remaining
**Cost comparison:** AeolusCharge Rp 850/kWh vs PLN Rp 1.650/kWh
**CO₂ saved this month:** 247.3 kg (= 12 pohon)
**Turbine wind speed:** 12 m/s (Optimal)

---

## 🚫 WHAT NOT TO DO

- No light mode — always dark (`#020617` base)
- No sans-serif system font fallback — always load Inter
- No flat/material design card shadows — only glassmorphism
- No generic map API calls — simulate map with CSS/SVG for prototype
- No blue CTA buttons — always emerald `#4edea3` for primary actions
- No lorem ipsum — use real Indonesian + English bilingual content as defined above
- No bottom nav labels in English-only — use Indonesian labels (Beranda, Peta, Dompet, Dampak)
- Don't show more than 2 main CTAs per screen — keep it uncluttered
