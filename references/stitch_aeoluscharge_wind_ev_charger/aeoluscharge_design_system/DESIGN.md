---
name: AeolusCharge Design System
colors:
  surface: '#0c1324'
  surface-dim: '#0c1324'
  surface-bright: '#33394c'
  surface-container-lowest: '#070d1f'
  surface-container-low: '#151b2d'
  surface-container: '#191f31'
  surface-container-high: '#23293c'
  surface-container-highest: '#2e3447'
  on-surface: '#dce1fb'
  on-surface-variant: '#bbcabf'
  inverse-surface: '#dce1fb'
  inverse-on-surface: '#2a3043'
  outline: '#86948a'
  outline-variant: '#3c4a42'
  surface-tint: '#4edea3'
  primary: '#4edea3'
  on-primary: '#003824'
  primary-container: '#10b981'
  on-primary-container: '#00422b'
  inverse-primary: '#006c49'
  secondary: '#89ceff'
  on-secondary: '#00344d'
  secondary-container: '#00a2e6'
  on-secondary-container: '#00344e'
  tertiary: '#c0c1ff'
  on-tertiary: '#1000a9'
  tertiary-container: '#9699ff'
  on-tertiary-container: '#1d17b2'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#6ffbbe'
  primary-fixed-dim: '#4edea3'
  on-primary-fixed: '#002113'
  on-primary-fixed-variant: '#005236'
  secondary-fixed: '#c9e6ff'
  secondary-fixed-dim: '#89ceff'
  on-secondary-fixed: '#001e2f'
  on-secondary-fixed-variant: '#004c6e'
  tertiary-fixed: '#e1e0ff'
  tertiary-fixed-dim: '#c0c1ff'
  on-tertiary-fixed: '#07006c'
  on-tertiary-fixed-variant: '#2f2ebe'
  background: '#0c1324'
  on-background: '#dce1fb'
  surface-variant: '#2e3447'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  container-margin: 20px
  gutter: 16px
---

## Brand & Style
The design system embodies the intersection of sustainable energy and high-tech infrastructure. Designed for an audience that values environmental responsibility without sacrificing modern convenience, the UI evokes a sense of "Clean Tech" precision. 

The aesthetic is **Ultra-Modern Dark Mode**, blending **Minimalism** with **Glassmorphism**. It utilizes a deep, expansive background to simulate the atmosphere of the sky and the infinite reach of wind energy. Visual interest is generated through subtle background blurs, glowing accents, and high-contrast typography, creating a premium "cockpit" feel for IoT management.

## Colors
This design system utilizes a high-contrast dark palette to minimize eye strain during night charging and emphasize the "Emerald Energy" theme.

*   **Primary (Emerald Green):** Represents wind energy and "Ready" states. Use for primary actions and charging progress.
*   **Secondary (Cyber Blue):** Represents IoT connectivity and data streams. Use for technical status and information overlays.
*   **Neutral (Deep Slate):** The foundational #020617 background provides deep blacks for OLED efficiency.
*   **Surface/Glass:** Use semi-transparent variants of Slate (#0f172a at 60-80% opacity) for container layers to enable glassmorphic depth.

## Typography
The system uses **Inter** for its systematic, utilitarian clarity. 

*   **Hierarchy:** Use bold weights for data points (e.g., current kW or battery %) to create immediate scanability. 
*   **Contrast:** Secondary labels should use a reduced opacity (60-70%) of the white text color to maintain hierarchy against primary headers.
*   **Tracking:** Tighter letter-spacing is applied to larger display text for a more "designed" and high-end editorial feel.

## Layout & Spacing
The layout follows a **Fluid Grid** model designed specifically for mobile ergonomics. 

*   **Vertical Rhythm:** Built on a 4px baseline, with 16px (md) and 24px (lg) being the standard padding for card containers.
*   **Safe Zones:** Large 20px side margins ensure content does not feel cramped on edge-to-edge displays.
*   **Stacking:** Use generous vertical spacing (32px+) between distinct sections like "Station Info" and "Remote Controls" to allow the glassmorphic background blurs to breathe.

## Elevation & Depth
Depth is created through **Glassmorphism** and **Soft Neon Glows** rather than traditional drop shadows.

*   **The Glass Stack:** Background (#020617) -> Blurred Orbs (Emerald/Blue at 10% opacity) -> Glass Cards (80% opacity with a 20px backdrop blur).
*   **Borders:** Use a 1px inner stroke for cards with a linear gradient (top-left: white at 15% to bottom-right: white at 5%) to simulate a light-catching glass edge.
*   **Glows:** Active charging states or "On" switches should feature a soft outer glow (drop-shadow with 15px spread) using the primary primary Emerald Green color at 30% opacity.

## Shapes
Shapes are friendly yet professional. 

*   **Standard Containers:** Use 16px (rounded-lg) for standard cards and information blocks.
*   **Primary Action Buttons:** Use 32px (rounded-xl) or full-pill shapes to make them feel tactile and distinct from data cards.
*   **Progress Rings:** Use circular strokes with rounded caps for all charging indicators to mimic the fluid nature of energy flow.

## Components
*   **Buttons:** Primary buttons use a solid Emerald Green fill with dark Slate text. Secondary buttons use a glass-style background with an Emerald border.
*   **Cards:** Glassmorphic with a subtle 1px border. Background-blur should be at least 20px to ensure text legibility over any background decorations.
*   **IoT Controls:** Large, tactile toggle switches with haptic feedback cues. The "Active" track should glow in Cyber Blue.
*   **Charging Progress:** A large circular dial or "Pulse" line-art icon that animates with a soft emerald glow when energy is flowing.
*   **Chips/Status:** Use small, high-contrast pills. Example: A "Wind Powered" chip with a tiny turbine icon in Emerald Green.
*   **Icons:** Use line-art icons with a consistent 2px stroke. Add a subtle "neon" shadow to icons representing active IoT sensors.