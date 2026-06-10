import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Wind, Zap, Leaf, ChevronDown, TrendingUp } from 'lucide-react'
import BentoCard, { bentoContainer } from '../ui/BentoCard'

// Live wind generation — gentle random walk around a 14.2 GW baseline
function useLiveGeneration() {
  const [gw, setGw] = useState(14.2)
  useEffect(() => {
    const id = setInterval(() => {
      setGw((v) => Math.min(16.4, Math.max(12.1, v + (Math.random() - 0.48) * 0.35)))
    }, 2000)
    return () => clearInterval(id)
  }, [])
  return gw
}

// Live carbon offset — counts up continuously while the page is open
function useLiveCarbonOffset() {
  const [tonnes, setTonnes] = useState(81_425_910)
  useEffect(() => {
    const id = setInterval(() => setTonnes((t) => t + 1 + Math.floor(Math.random() * 3)), 180)
    return () => clearInterval(id)
  }, [])
  return tonnes
}

const SPARK_BARS = [42, 55, 48, 62, 58, 70, 66, 78, 72, 84, 76, 88, 82, 92, 86, 95]

export default function Hero() {
  const gw = useLiveGeneration()
  const tonnes = useLiveCarbonOffset()

  return (
    <section id="hero" className="relative flex min-h-dvh items-center overflow-hidden">
      {/* Readability scrim over the 3D horizon */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-abyss/85 via-abyss/35 to-transparent" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 pb-24 pt-28 lg:grid-cols-12 lg:px-12">
        {/* Left — minimal, bold headline */}
        <motion.div
          className="lg:col-span-7"
          initial={{ opacity: 0, x: -32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-mint/30 bg-mint/10 px-4 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
            </span>
            <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-mint">
              Live Grid · Stable
            </span>
          </div>

          <h1 className="font-display text-[clamp(2.1rem,5.2vw,4.4rem)] font-bold uppercase leading-[1.08] tracking-tight text-frost">
            Australia
            <br />
            Runs on
            <br />
            <span className="grad-text text-glow">Wind</span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-fog">
            A continent powered by offshore arrays. Scroll through the national grid — from
            the home meter to heavy industry to the sovereign balance sheet.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#homes"
              className="cursor-pointer rounded-full bg-cyan px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-abyss transition-all duration-200 hover:shadow-[0_0_32px_rgba(34,211,238,0.45)] active:scale-95"
            >
              Explore the grid
            </a>
            <a
              href="#economy"
              className="cursor-pointer rounded-full border border-white/15 px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-frost transition-all duration-200 hover:border-cyan/40 hover:bg-white/5 active:scale-95"
            >
              2035 Roadmap
            </a>
          </div>
        </motion.div>

        {/* Right — 2-column real-time telemetry bento */}
        <motion.div
          className="grid grid-cols-2 gap-4 lg:col-span-5"
          variants={bentoContainer}
          initial="hidden"
          animate="show"
        >
          {/* Current Wind Generation — full width */}
          <BentoCard className="col-span-2">
            <div className="mb-4 flex items-start justify-between">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan/30 bg-cyan/10 text-cyan">
                  <Wind size={17} aria-hidden="true" />
                </span>
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-fog">
                  Current Wind Gen
                </span>
              </div>
              <span className="flex items-center gap-1 font-mono text-[11px] font-bold text-mint">
                <TrendingUp size={12} aria-hidden="true" /> +6.2%
              </span>
            </div>

            <div className="flex items-end justify-between gap-6">
              <p className="font-mono text-5xl font-bold tracking-tight text-frost">
                {gw.toFixed(1)}
                <span className="ml-1.5 text-xl text-cyan">GW</span>
              </p>
              <div className="flex h-12 flex-1 items-end gap-1" aria-hidden="true">
                {SPARK_BARS.map((h, i) => (
                  <motion.div
                    key={i}
                    className="flex-1 rounded-t-sm bg-gradient-to-t from-cyan/30 to-cyan"
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    style={{ height: `${h}%`, transformOrigin: 'bottom' }}
                    transition={{ delay: 0.6 + i * 0.04, duration: 0.5, ease: 'easeOut' }}
                  />
                ))}
              </div>
            </div>
            <p className="mt-3 text-xs text-fog">National output · updated every 2s</p>
          </BentoCard>

          {/* Active Farm Grid */}
          <BentoCard>
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-violet/30 bg-violet/10 text-violet">
              <Zap size={17} aria-hidden="true" />
            </span>
            <p className="mt-5 font-mono text-3xl font-bold tracking-tight text-frost">
              28.6<span className="ml-1 text-base text-violet">GW</span>
            </p>
            <p className="mt-1 text-xs text-fog">Active farm grid capacity</p>
            <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-violet"
                initial={{ width: 0 }}
                animate={{ width: '90%' }}
                transition={{ delay: 0.9, duration: 1.2, ease: 'easeOut' }}
              />
            </div>
            <p className="mt-2 font-mono text-[11px] font-bold text-violet">47 / 52 farms online</p>
          </BentoCard>

          {/* Live Carbon Offset */}
          <BentoCard>
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-mint/30 bg-mint/10 text-mint">
              <Leaf size={17} aria-hidden="true" />
            </span>
            <p className="mt-5 font-mono text-2xl font-bold tracking-tight text-mint">
              {tonnes.toLocaleString()}
            </p>
            <p className="mt-1 text-xs text-fog">Tonnes CO₂e avoided — counting live</p>
            <p className="mt-4 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-fog">
              Since grid switchover
            </p>
          </BentoCard>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2 text-fog"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      >
        <ChevronDown size={22} />
      </motion.div>
    </section>
  )
}
