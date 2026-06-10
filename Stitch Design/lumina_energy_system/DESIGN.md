---
name: Lumina Energy System
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#3d484f'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#6d7980'
  outline-variant: '#bcc8d0'
  surface-tint: '#006688'
  primary: '#006688'
  on-primary: '#ffffff'
  primary-container: '#00b7f1'
  on-primary-container: '#00445c'
  inverse-primary: '#75d1ff'
  secondary: '#006c49'
  on-secondary: '#ffffff'
  secondary-container: '#6cf8bb'
  on-secondary-container: '#00714d'
  tertiary: '#565e74'
  on-tertiary: '#ffffff'
  tertiary-container: '#a2aac3'
  on-tertiary-container: '#373f53'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#c2e8ff'
  primary-fixed-dim: '#75d1ff'
  on-primary-fixed: '#001e2b'
  on-primary-fixed-variant: '#004d67'
  secondary-fixed: '#6ffbbe'
  secondary-fixed-dim: '#4edea3'
  on-secondary-fixed: '#002113'
  on-secondary-fixed-variant: '#005236'
  tertiary-fixed: '#dae2fd'
  tertiary-fixed-dim: '#bec6e0'
  on-tertiary-fixed: '#131b2e'
  on-tertiary-fixed-variant: '#3f465c'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
  eco-green: '#10B981'
  deep-slate: '#0F172A'
  electric-blue: '#00B7F1'
  warning-orange: '#FA854F'
typography:
  display-lg:
    fontFamily: Montserrat
    fontSize: 64px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Montserrat
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
  headline-md:
    fontFamily: Montserrat
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 64px
  section-gap: 120px
---

## Brand & Style

This design system embodies the intersection of sustainable energy and high-technology. The brand personality is **visionary, technical, and revitalizing**. It targets institutional investors, policy-makers, and eco-conscious enterprises who require both reliability and innovation.

The design style is **Glassmorphism mixed with Modern Corporate**. It utilizes translucent layers and background blurs to create an "airy" feel, while maintaining structural integrity through precise grids. 3D elements—such as interactive energy turbines or topographical data visualizations—should be treated as primary hero content, appearing to float within the UI. Motion should be fluid and physics-based, emphasizing momentum and the "flow" of clean energy.

## Colors

The palette is anchored by **Deep Slate** (tertiary) for grounding and authoritative text, contrasted against a **Clean White** base for an expansive, airy feel. 

- **Primary (Electric Blue):** Used for technical highlights, interactive states, and representing "energy flow."
- **Secondary (Eco Green):** Specifically reserved for sustainability markers, growth metrics, and "active" renewable states.
- **Backgrounds:** Use the neutral Slate-50 (#F8FAFC) for page sections to maintain soft contrast against pure white cards.
- **Glass Effects:** Use 60% opacity white with a 20px backdrop blur for overlays and floating panels.

## Typography

The typography strategy pairs the geometric strength of **Montserrat** for headlines with the utilitarian clarity of **Inter** for data and body copy. 

- **Display Text:** Set in tight, bold Montserrat to evoke a sense of large-scale infrastructure and industrial power.
- **Body Copy:** Prioritize legibility with Inter, using generous line-heights (1.6) to support the "airy" design philosophy.
- **Labels:** Small caps with increased letter spacing are used for technical metadata and category tags to differentiate them from prose.

## Layout & Spacing

This design system uses a **Fluid Grid** with a 12-column structure on desktop. To reinforce the "forward-thinking" and "airy" aesthetic, whitespace is used aggressively between sections (**section-gap**).

- **Desktop:** 12 columns, 24px gutters, 64px side margins. 
- **Tablet:** 8 columns, 16px gutters, 32px side margins.
- **Mobile:** 4 columns, 16px gutters, 16px side margins.

Content should be centered in a fixed-width container (1280px) on ultra-wide screens to prevent line lengths from becoming illegible. Floating 3D assets are permitted to "break" the grid and bleed into margins to create depth.

## Elevation & Depth

Depth is conveyed through **Tonal Layers** and **Backdrop Blurs** rather than traditional heavy shadows.

- **Level 1 (Base):** Neutral Slate-50 background.
- **Level 2 (Cards):** Pure White surface with a very soft, high-spread shadow (0px 8px 32px rgba(15, 23, 42, 0.04)).
- **Level 3 (Floating/Glass):** White at 70% opacity, 24px backdrop blur, and a 1px inner border (white at 20% opacity) to simulate the edge of a glass pane.
- **Interactive Depth:** On hover, elements should lift slightly via a Y-axis translation (-4px) rather than a shadow increase, maintaining a clean, high-tech feel.

## Shapes

The shape language is **Refined and Rounded**. Standard UI containers use a 0.5rem (8px) radius to feel modern but professional. 

Buttons and specialized "Eco" tags utilize a **Pill-shape** (full radius) to contrast against the more rigid 3D technical elements. This softness balances the "Deep Slate" and technical typography, making the high-tech brand feel more accessible and "human-centric."

## Components

- **Buttons:** Primary buttons use a gradient of Electric Blue to a slightly darker shade, with white text. Secondary buttons are "Ghost" style with a 1px slate border and glass background.
- **Input Fields:** Use a subtle Slate-100 background with a 1px bottom border that transforms into an Electric Blue line on focus.
- **Cards:** Incorporate 24px padding and rounded-lg corners. Use glassmorphism for cards containing 3D visualizations or live data feeds.
- **Chips/Badges:** Use the Eco Green for sustainability status (e.g., "Renewable," "Active"). These should be pill-shaped with 10% opacity fills and 100% opacity text.
- **Data Visualizations:** Charts should use the Electric Blue and Eco Green as primary data colors. Lines should be smooth (spline) rather than jagged to match the "dynamic motion" requirement.
- **3D Hero Containers:** These areas should have a subtle radial gradient background (Electric Blue at 5% opacity in the center, fading to transparent) to create a "stage" for 3D assets.