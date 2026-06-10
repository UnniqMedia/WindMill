import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Home, BatteryCharging, Flame } from 'lucide-react'
import BentoCard, { bentoContainer } from '../ui/BentoCard'
import SectionLabel from '../ui/SectionLabel'
import StatCounter from '../ui/StatCounter'

// 24h cycle: residential demand peaks morning + evening, wind storage output
// holds a steady band thanks to battery smoothing.
const HOURS = Array.from({ length: 24 }, (_, h) => ({
  hour: h,
  demand:
    32 +
    26 * Math.exp(-((h - 7.5) ** 2) / 6) +
    34 * Math.exp(-((h - 18.5) ** 2) / 8),
  wind: 58 + 6 * Math.sin(h / 3.2 + 1.4),
}))

const GRAPH = { w: 560, h: 280, pad: 28, max: 80 }

function toPath(key) {
  const { w, h, pad, max } = GRAPH
  return HOURS.map(({ hour, [key]: v }, i) => {
    const x = pad + (hour / 23) * (w - pad * 2)
    const y = h - pad - (v / max) * (h - pad * 2)
    return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`
  }).join(' ')
}

// Interactive micro-graph: hover/touch scrubs a tracker line across the cycle
function LoadGraph() {
  const [idx, setIdx] = useState(18)
  const paths = useMemo(() => ({ demand: toPath('demand'), wind: toPath('wind') }), [])
  const { w, h, pad, max } = GRAPH
  const pt = HOURS[idx]
  const px = pad + (pt.hour / 23) * (w - pad * 2)
  const yOf = (v) => h - pad - (v / max) * (h - pad * 2)

  const scrub = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const clientX = e.touches ? e.touches[0].clientX : e.clientX
    const frac = (clientX - rect.left) / rect.width
    setIdx(Math.max(0, Math.min(23, Math.round(frac * 23))))
  }

  return (
    <div className="relative mt-2 flex-1">
      <div className="absolute right-0 top-0 rounded-lg border hairline bg-abyss/60 px-3 py-2 font-mono text-[11px] leading-relaxed">
        <span className="text-fog">{String(pt.hour).padStart(2, '0')}:00</span>
        <span className="ml-3 text-coral">Load {pt.demand.toFixed(0)} GWh</span>
        <span className="ml-3 text-cyan">Wind {pt.wind.toFixed(0)} GWh</span>
      </div>

      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="mt-8 w-full cursor-crosshair touch-none"
        onMouseMove={scrub}
        onTouchMove={scrub}
        role="img"
        aria-label="Peak residential energy loads compared with steady wind storage output across 24 hours"
      >
        {/* grid */}
        {[0.25, 0.5, 0.75].map((f) => (
          <line
            key={f}
            x1={pad}
            x2={w - pad}
            y1={pad + f * (h - pad * 2)}
            y2={pad + f * (h - pad * 2)}
            stroke="rgba(255,255,255,0.06)"
          />
        ))}

        {/* residential load — peaky */}
        <motion.path
          d={paths.demand}
          fill="none"
          stroke="#f87171"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: 'easeOut' }}
        />
        {/* wind storage output — steady */}
        <motion.path
          d={paths.wind}
          fill="none"
          stroke="#22d3ee"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, delay: 0.25, ease: 'easeOut' }}
        />

        {/* scrub tracker */}
        <line x1={px} x2={px} y1={pad} y2={h - pad} stroke="rgba(125,234,255,0.35)" strokeDasharray="3 4" />
        <circle cx={px} cy={yOf(pt.demand)} r="5" fill="#f87171" stroke="#04070d" strokeWidth="2" />
        <circle cx={px} cy={yOf(pt.wind)} r="5" fill="#22d3ee" stroke="#04070d" strokeWidth="2" />
      </svg>

      <div className="mt-3 flex gap-6 font-mono text-[11px] uppercase tracking-[0.15em] text-fog">
        <span className="flex items-center gap-2">
          <span className="h-0.5 w-5 bg-coral" /> Residential peak load
        </span>
        <span className="flex items-center gap-2">
          <span className="h-0.5 w-5 bg-cyan" /> Wind + storage output
        </span>
      </div>
    </div>
  )
}

export default function Homes() {
  return (
    <section id="homes" className="relative min-h-dvh overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-abyss/30 via-abyss/55 to-abyss/30" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-28 lg:px-12">
        <SectionLabel text="Residential Grid" color="home" />

        <motion.h2
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl font-display text-3xl font-bold uppercase leading-tight tracking-tight text-frost md:text-4xl"
        >
          Off gas. <span className="grad-text">On wind.</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-5 max-w-2xl text-lg leading-relaxed text-fog"
        >
          The domestic gas network is being retired street by street. Smart grids route
          offshore wind through community storage, so the evening peak never touches a flame.
        </motion.p>

        <motion.div
          className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-4"
          variants={bentoContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
        >
          {/* Block A — Large 2x2: interactive micro-graph */}
          <BentoCard className="flex flex-col md:col-span-2 md:row-span-2">
            <div className="flex items-start justify-between">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-fog">
                  24h Energy Cycle
                </span>
                <h3 className="mt-1 text-xl font-semibold text-frost">
                  Peak loads vs. steady wind storage
                </h3>
              </div>
              <span className="rounded-full border border-mint/30 bg-mint/10 px-3 py-1 font-mono text-[11px] font-bold text-mint">
                BALANCED
              </span>
            </div>
            <LoadGraph />
          </BentoCard>

          {/* Block B — Wide 2x1: homes powered */}
          <BentoCard className="md:col-span-2">
            <div className="flex items-center justify-between">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan/30 bg-cyan/10 text-cyan">
                <Home size={17} aria-hidden="true" />
              </span>
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-fog">
                Live Metric
              </span>
            </div>
            <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
              <StatCounter end={3.4} decimals={1} suffix="M" color="text-frost" label="Homes powered continuously" />
              <div className="font-mono text-[11px] leading-relaxed text-fog">
                <p>
                  <span className="font-bold text-cyan">99.98%</span> supply uptime
                </p>
                <p>
                  <span className="font-bold text-cyan">&lt; 4ms</span> grid response
                </p>
              </div>
            </div>
          </BentoCard>

          {/* Block C — Small 1x1: community microgrid battery reserves */}
          <BentoCard>
            <div className="flex items-center justify-between">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-mint/30 bg-mint/10 text-mint">
                <BatteryCharging size={17} aria-hidden="true" />
              </span>
              <span className="font-mono text-[11px] font-bold text-mint">89% AVG</span>
            </div>
            <p className="mt-4 text-sm font-semibold text-frost">Community microgrids</p>
            <div className="mt-4 flex h-14 items-end gap-1.5" aria-hidden="true">
              {[85, 92, 78, 95, 88, 91, 86].map((level, i) => (
                <div key={i} className="flex-1 overflow-hidden rounded-sm bg-white/8">
                  <motion.div
                    className="w-full rounded-sm bg-gradient-to-t from-mint/40 to-mint"
                    initial={{ height: 0 }}
                    whileInView={{ height: `${level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: i * 0.07 }}
                    style={{ marginTop: 'auto' }}
                  />
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-fog">7 battery hubs · regional zones</p>
          </BentoCard>

          {/* Filler 1x1 — gas displacement, keeps the grid crisp */}
          <BentoCard>
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-amber/30 bg-amber/10 text-amber">
              <Flame size={17} aria-hidden="true" />
            </span>
            <StatCounter end={92} suffix="%" color="text-frost" size="text-3xl" label="Gas connections retired" />
            <p className="mt-3 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-amber">
              Target: 100% by 2030
            </p>
          </BentoCard>
        </motion.div>
      </div>
    </section>
  )
}
