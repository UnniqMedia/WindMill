import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Landmark, Users, Map } from 'lucide-react'
import BentoCard, { bentoContainer } from '../ui/BentoCard'
import SectionLabel from '../ui/SectionLabel'
import StatCounter from '../ui/StatCounter'

const REVENUE_STREAMS = [
  { label: 'Clean energy lease allocations', value: 38, color: '#22d3ee' },
  { label: 'Grid exports', value: 34, color: '#34d399' },
  { label: 'Carbon credits', value: 16, color: '#fbbf24' },
  { label: 'Green H₂ royalties', value: 12, color: '#a78bfa' },
]

const JOB_SPLIT = [
  { role: 'Engineering', pct: 38 },
  { role: 'Marine logistics', pct: 33 },
  { role: 'Grid management', pct: 29 },
]

// Stylized dot-map of regional zones — toggles between investment and jobs
const REGIONS = [
  { name: 'WA', x: 22, y: 42, investment: 15.1, jobs: 18 },
  { name: 'SA', x: 48, y: 50, investment: 19.6, jobs: 38 },
  { name: 'QLD', x: 72, y: 26, investment: 22.8, jobs: 34 },
  { name: 'NSW', x: 77, y: 51, investment: 34.2, jobs: 61 },
  { name: 'VIC', x: 67, y: 62, investment: 28.4, jobs: 52 },
  { name: 'TAS', x: 71, y: 76, investment: 8.9, jobs: 12 },
]

const AUS_PATH =
  'M14 38 C12 28 22 18 34 16 C44 9 58 8 66 14 C76 11 87 19 89 30 C95 38 93 50 87 56 C85 64 77 68 70 66 C64 72 54 73 47 68 C38 72 25 68 19 60 C11 54 11 46 14 38 Z'

function RegionMap() {
  const [mode, setMode] = useState('investment')
  const isInvest = mode === 'investment'

  return (
    <>
      <div
        className="mt-4 flex rounded-full border hairline bg-white/[0.04] p-1 font-mono text-[10px] font-bold uppercase tracking-[0.15em]"
        role="tablist"
        aria-label="Map metric"
      >
        {['investment', 'jobs'].map((m) => (
          <button
            key={m}
            role="tab"
            aria-selected={mode === m}
            onClick={() => setMode(m)}
            className={`flex-1 cursor-pointer rounded-full px-2 py-1.5 transition-colors duration-200 ${
              mode === m ? 'bg-cyan/20 text-cyan' : 'text-fog hover:text-frost'
            }`}
          >
            {m === 'investment' ? '$ Invest' : 'Jobs'}
          </button>
        ))}
      </div>

      <svg viewBox="0 0 100 84" className="mt-4 w-full" role="img" aria-label="Regional map of Australia">
        <path d={AUS_PATH} fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.15)" strokeWidth="0.8" />
        {/* Tasmania */}
        <ellipse cx="70" cy="77" rx="4.5" ry="3.2" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.15)" strokeWidth="0.8" />

        <AnimatePresence mode="popLayout">
          {REGIONS.map(({ name, x, y, investment, jobs }) => {
            const v = isInvest ? investment : jobs
            const r = 2 + (isInvest ? v / 7 : v / 13)
            return (
              <motion.g
                key={`${name}-${mode}`}
                initial={{ opacity: 0, scale: 0.4 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.4 }}
                transition={{ duration: 0.35 }}
              >
                <circle cx={x} cy={y} r={r} fill={isInvest ? 'rgba(34,211,238,0.25)' : 'rgba(52,211,153,0.25)'} />
                <circle cx={x} cy={y} r={1.6} fill={isInvest ? '#22d3ee' : '#34d399'} />
                <text x={x} y={y - r - 1.6} textAnchor="middle" fontSize="4" fontFamily="Space Mono" fill="#93a7ba">
                  {name}
                </text>
              </motion.g>
            )
          })}
        </AnimatePresence>
      </svg>

      <p className="mt-2 text-center font-mono text-[10px] uppercase tracking-[0.15em] text-fog">
        {isInvest ? 'Capital deployed ($B)' : 'Regional jobs (k)'}
      </p>
    </>
  )
}

export default function Economy() {
  return (
    <section id="economy" className="relative min-h-dvh overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-abyss/30 via-abyss/60 to-abyss/80" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-28 lg:px-12">
        <SectionLabel text="National Economy" color="amber" />

        <motion.h2
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl font-display text-3xl font-bold uppercase leading-tight tracking-tight text-frost md:text-4xl"
        >
          The new <span className="grad-text">GDP engine.</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-5 max-w-2xl text-lg leading-relaxed text-fog"
        >
          Seen from above, the coastal array is a balance sheet: sovereign energy security,
          regional careers, and a public revenue stream that doesn't run out.
        </motion.p>

        <motion.div
          className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4"
          variants={bentoContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
        >
          {/* Block A — Wide 2x1: the new tax base */}
          <BentoCard className="md:col-span-2">
            <div className="flex items-center justify-between">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-amber/30 bg-amber/10 text-amber">
                <Landmark size={17} aria-hidden="true" />
              </span>
              <span className="rounded-full border border-mint/30 bg-mint/10 px-3 py-1 font-mono text-[11px] font-bold text-mint">
                +18.7% YoY
              </span>
            </div>
            <h3 className="mt-5 text-xl font-semibold text-frost">The new tax base</h3>
            <StatCounter
              end={42.7}
              decimals={1}
              prefix="$"
              suffix="B"
              color="text-frost"
              label="Public revenue FY2036 — lease allocations + grid exports"
            />

            {/* Stacked revenue bar */}
            <div className="mt-6 flex h-3 w-full overflow-hidden rounded-full bg-white/8" aria-hidden="true">
              {REVENUE_STREAMS.map(({ label, value, color }, i) => (
                <motion.div
                  key={label}
                  style={{ backgroundColor: color }}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${value}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.2 + i * 0.12, ease: 'easeOut' }}
                />
              ))}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2">
              {REVENUE_STREAMS.map(({ label, value, color }) => (
                <div key={label} className="flex items-center justify-between gap-2 text-xs">
                  <span className="flex items-center gap-2 text-fog">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} />
                    {label}
                  </span>
                  <span className="font-mono font-bold text-frost">{value}%</span>
                </div>
              ))}
            </div>
          </BentoCard>

          {/* Block B — Small 1x1: regional jobs */}
          <BentoCard>
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan/30 bg-cyan/10 text-cyan">
              <Users size={17} aria-hidden="true" />
            </span>
            <StatCounter end={215000} color="text-frost" size="text-3xl" label="Regional jobs" />
            <div className="mt-4 space-y-2.5">
              {JOB_SPLIT.map(({ role, pct }) => (
                <div key={role}>
                  <div className="flex justify-between text-xs">
                    <span className="text-fog">{role}</span>
                    <span className="font-mono font-bold text-frost">{pct}%</span>
                  </div>
                  <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-white/8">
                    <motion.div
                      className="h-full rounded-full bg-cyan"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </BentoCard>

          {/* Block C — Small 1x1: regional investment map toggle */}
          <BentoCard>
            <div className="flex items-center justify-between">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-violet/30 bg-violet/10 text-violet">
                <Map size={17} aria-hidden="true" />
              </span>
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-fog">
                Regions
              </span>
            </div>
            <RegionMap />
          </BentoCard>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass relative mt-20 overflow-hidden rounded-3xl p-10 text-center md:p-16"
        >
          <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-cyan/10 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-mint/10 blur-[100px]" />
          <h2 className="relative font-display text-2xl font-bold uppercase tracking-tight text-frost md:text-3xl">
            Contribute to the grid
          </h2>
          <p className="relative mx-auto mt-5 max-w-2xl text-fog">
            Partner with us to deploy large-scale offshore assets and shape the decarbonized
            economy. The investment portal is open for Q3 infrastructure rounds.
          </p>
          <div className="relative mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <button className="cursor-pointer rounded-full bg-cyan px-8 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-abyss transition-all duration-200 hover:shadow-[0_0_32px_rgba(34,211,238,0.45)] active:scale-95">
              Explore opportunities
            </button>
            <button className="cursor-pointer rounded-full border border-white/15 px-8 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-frost transition-all duration-200 hover:border-cyan/40 hover:bg-white/5 active:scale-95">
              Download roadmap
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
