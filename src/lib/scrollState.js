// Shared, mutable scroll state — written by the GSAP ScrollTrigger in
// useScrollProgress and read inside R3F useFrame loops without triggering
// React re-renders.
export const scrollState = {
  progress: 0, // 0 → 1 across the whole section journey
}

export const SECTION_IDS = ['hero', 'homes', 'manufacturing', 'economy']

export const prefersReducedMotion =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches
