import { useEffect, useRef } from 'react'
import { scrollState, prefersReducedMotion } from '../../lib/scrollState'

// Section-space ranges (0=hero, 1=homes, 2=manufacturing, 3=economy).
// Each clip is scrubbed frame-by-frame across its range as the user scrolls,
// crossfading into the next at the boundary.
const VIDEOS = [
  { src: '/videos/hero.mp4', start: 0, end: 1 },
  { src: '/videos/section-2.mp4', start: 1, end: 2 },
  { src: '/videos/section-3.mp4', start: 2, end: 3 },
]

const FADE = 0.18 // crossfade width in section-space

export default function VideoScrollEngine() {
  const refs = useRef([])

  useEffect(() => {
    let raf
    let last = performance.now()

    const tick = (now) => {
      const delta = Math.min((now - last) / 1000, 0.1)
      last = now
      const s = scrollState.progress * (VIDEOS.length)

      VIDEOS.forEach(({ start, end }, i) => {
        const v = refs.current[i]
        if (!v) return

        const fadeIn = (s - (start - FADE)) / FADE
        const fadeOut = (end + FADE - s) / FADE
        const visibility = Math.max(0, Math.min(1, fadeIn, fadeOut))
        v.style.opacity = visibility.toFixed(3)

        if (visibility <= 0 || !v.duration || v.readyState < 1) return

        const p = Math.max(0, Math.min(1, (s - start) / (end - start)))
        const target = p * Math.max(0, v.duration - 0.05)

        if (prefersReducedMotion) {
          if (Math.abs(target - v.currentTime) > 0.05) v.currentTime = target
          return
        }

        // Damped seek — eases toward the scroll target so fast scrolling
        // never causes frame-jumps
        const k = 1 - Math.exp(-delta * 8)
        const next = v.currentTime + (target - v.currentTime) * k
        if (Math.abs(next - v.currentTime) > 0.016) v.currentTime = next
      })

      raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <div className="fixed top-0 left-0 -z-10 h-screen w-screen bg-abyss" aria-hidden="true">
      {VIDEOS.map(({ src }, i) => (
        <video
          key={src}
          ref={(el) => (refs.current[i] = el)}
          src={src}
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 h-full w-full object-cover opacity-0"
        />
      ))}
      {/* Readability scrims — keep the neon UI legible over bright frames */}
      <div className="absolute inset-0 bg-abyss/40" />
      <div className="absolute inset-0 bg-gradient-to-b from-abyss/55 via-transparent to-abyss/65" />
    </div>
  )
}
