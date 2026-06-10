import { useEffect, useRef } from 'react'
import { scrollState, prefersReducedMotion } from '../../lib/scrollState'

/**
 * Hybrid scroll backdrop:
 *  - Hero: hero.mp4 autoplays in a loop (turbine always spinning)
 *  - Scrolling hero → 2nd section scrubs the seq-a image sequence
 *  - 2nd → final section scrubs seq-b, whose last frame holds to the end
 * All scrubbing is canvas-drawn and eased, so wheel flicks glide.
 */

// Ranges are in section-space: 0=hero, 1=homes, 2=manufacturing, 3=economy
const SEQUENCES = [
  { dir: '/frames/seq-a', count: 240, start: 0.5, end: 1.75 },
  { dir: '/frames/seq-b', count: 240, start: 1.75, end: 3.0 },
]

const FADE = 0.22 // crossfade width between layers, in section-space
const VIDEO_FADE = [0.45, 0.75] // hero video fades out across this range
const MAX_DPR = 1.5

const frameUrl = (dir, i) => `${dir}/ezgif-frame-${String(i + 1).padStart(3, '0')}.jpg`

const clamp01 = (v) => Math.max(0, Math.min(1, v))

function drawCover(ctx, img, w, h) {
  const ir = img.naturalWidth / img.naturalHeight
  const cr = w / h
  const dw = ir > cr ? h * ir : w
  const dh = ir > cr ? h : w / ir
  ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh)
}

function loadSequence({ dir, count }) {
  const images = new Array(count)
  // Two passes: every 6th frame first so scrubbing works almost immediately,
  // then the rest fill in the gaps.
  const order = []
  for (let i = 0; i < count; i += 6) order.push(i)
  for (let i = 0; i < count; i++) if (i % 6 !== 0) order.push(i)
  order.forEach((i) => {
    const img = new Image()
    img.src = frameUrl(dir, i)
    images[i] = img
  })
  return images
}

// Nearest decoded frame at or below the target, so partially-loaded
// sequences still render something sensible
function nearestReady(images, idx) {
  for (let i = idx; i >= 0; i--) if (images[i]?.complete && images[i].naturalWidth) return images[i]
  for (let i = idx + 1; i < images.length; i++)
    if (images[i]?.complete && images[i].naturalWidth) return images[i]
  return null
}

export default function FrameSequenceEngine() {
  const videoRef = useRef(null)
  const canvasRefs = useRef([])

  useEffect(() => {
    const sequences = SEQUENCES.map((cfg) => ({
      ...cfg,
      images: loadSequence(cfg),
      // displayed frame eases toward the scroll target
      current: 0,
      lastDrawn: -1,
    }))

    const contexts = canvasRefs.current.map((c) => c.getContext('2d'))
    let raf
    let last = performance.now()
    let w = 0
    let h = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR)
      w = Math.round(window.innerWidth * dpr)
      h = Math.round(window.innerHeight * dpr)
      canvasRefs.current.forEach((c) => {
        c.width = w
        c.height = h
      })
      sequences.forEach((seq) => (seq.lastDrawn = -1)) // force redraw
    }
    resize()
    window.addEventListener('resize', resize)

    const tick = (now) => {
      const delta = Math.min((now - last) / 1000, 0.1)
      last = now
      const s = scrollState.progress * 3

      // Hero video: always looping, fades out as the first sequence takes over
      const video = videoRef.current
      if (video) {
        const vis = clamp01((VIDEO_FADE[1] - s) / (VIDEO_FADE[1] - VIDEO_FADE[0]))
        video.style.opacity = vis.toFixed(3)
        if (vis > 0 && video.paused) video.play().catch(() => {})
        if (vis <= 0 && !video.paused) video.pause()
      }

      sequences.forEach((seq, sIdx) => {
        const canvas = canvasRefs.current[sIdx]
        const ctx = contexts[sIdx]
        if (!canvas || !ctx) return

        const fadeIn = (s - (seq.start - FADE)) / FADE
        const fadeOut = sIdx === sequences.length - 1 ? 1 : (seq.end + FADE - s) / FADE
        const vis = clamp01(Math.min(fadeIn, fadeOut))
        canvas.style.opacity = vis.toFixed(3)
        if (vis <= 0) return

        const progress = clamp01((s - seq.start) / (seq.end - seq.start))
        const target = progress * (seq.count - 1)

        if (prefersReducedMotion) {
          seq.current = target
        } else {
          const k = 1 - Math.exp(-delta * 9)
          seq.current += (target - seq.current) * k
        }

        const idx = Math.round(seq.current)
        if (idx === seq.lastDrawn) return
        const img = nearestReady(seq.images, idx)
        if (!img) return
        drawCover(ctx, img, w, h)
        seq.lastDrawn = idx
      })

      raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <div className="fixed top-0 left-0 -z-10 h-screen w-screen bg-abyss" aria-hidden="true">
      {/* Scrubbed frame sequences (canvas) */}
      {SEQUENCES.map(({ dir }, i) => (
        <canvas
          key={dir}
          ref={(el) => (canvasRefs.current[i] = el)}
          className="absolute inset-0 h-full w-full opacity-0"
        />
      ))}

      {/* Hero — autoplaying, looping turbine */}
      <video
        ref={videoRef}
        src="/videos/hero.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Readability scrims — keep the neon UI legible over bright frames */}
      <div className="absolute inset-0 bg-abyss/40" />
      <div className="absolute inset-0 bg-gradient-to-b from-abyss/55 via-transparent to-abyss/65" />
    </div>
  )
}
