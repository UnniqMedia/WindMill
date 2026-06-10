import { motion } from 'framer-motion'
import { Wind, Droplets, Gauge, Ship, Factory } from 'lucide-react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import BentoCard, { bentoContainer } from '../ui/BentoCard'
import SectionLabel from '../ui/SectionLabel'
import StatCounter from '../ui/StatCounter'

// $/MWh — volatile carbon-exposed industrial power vs. flat long-term wind PPAs
const COST_DATA = [
  { year: '2018', carbon: 86, wind: 64 },
  { year: '2020', carbon: 94, wind: 58 },
  { year: '2022', carbon: 132, wind: 52 },
  { year: '2024', carbon: 118, wind: 47 },
  { year: '2026', carbon: 141, wind: 43 },
  { year: '2028', carbon: 156, wind: 41 },
  { year: '2030', carbon: 149, wind: 39 },
  { year: '2032', carbon: 168, wind: 38 },
  { year: '2034', carbon: 177, wind: 38 },
]

const H2_STEPS = [
  { Icon: Wind, title: 'Surplus capture', desc: 'Off-peak array output diverted to shore hubs' },
  { Icon: Droplets, title: 'Electrolysis', desc: 'Seawater split into green H₂ and O₂' },
  { Icon: Gauge, title: 'Compression', desc: 'Stored at 700 bar for transport and reserve' },
  { Icon: Ship, title: 'Clean fuel export', desc: 'Zero-carbon feedstock for smelters and ships' },
]

const CASE_STUDIES = [
  {
    org: 'Meridian Steel',
    site: 'Port Kembla',
    quote:
      'Our arc furnaces have run 31 consecutive months on a 100% clean loop. Contract pricing has not moved once.',
    initials: 'MS',
  },
  {
    org: 'Aurora Alumina',
    site: 'Gladstone',
    quote:
      'Switching the smelter to the offshore array cut our energy line item 38% and ended carbon-price exposure outright.',
    initials: 'AA',
  },
]

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="glass rounded-lg p-3 font-mono text-[11px] leading-relaxed">
      <p className="font-bold text-frost">{label}</p>
      {payload.map((entry) => (
        <p key={entry.dataKey} style={{ color: entry.stroke }}>
          {entry.name}: ${entry.value}/MWh
        </p>
      ))}
    </div>
  )
}

export default function Manufacturing() {
  return (
    <section id="manufacturing" className="relative min-h-dvh overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-abyss/30 via-abyss/55 to-abyss/30" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-28 lg:px-12">
        <SectionLabel text="Heavy Industry" color="cyan" />

        <motion.h2
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl font-display text-3xl font-bold uppercase leading-tight tracking-tight text-frost md:text-4xl"
        >
          Forged by <span className="grad-text">clean force.</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-5 max-w-2xl text-lg leading-relaxed text-fog"
        >
          Deep-water arrays in synchronized rotation feed steel, alumina, and mineral
          processing directly — and turn the surplus into green hydrogen.
        </motion.p>

        <motion.div
          className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3"
          variants={bentoContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
        >
          {/* Block A — Vertical 1x2: green hydrogen process indicator */}
          <BentoCard className="md:row-span-2">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-fog">
              Green Hydrogen
            </span>
            <h3 className="mt-1 text-xl font-semibold text-frost">Surplus → fuel</h3>

            <div className="relative mt-7">
              {/* Flow spine with a travelling pulse */}
              <div className="absolute bottom-5 left-[19px] top-2 w-px bg-gradient-to-b from-cyan/50 via-cyan/15 to-mint/50" aria-hidden="true">
                <motion.div
                  className="absolute -left-[2.5px] h-3 w-1.5 rounded-full bg-aqua shadow-[0_0_10px_rgba(125,234,255,0.9)]"
                  animate={{ top: ['0%', '96%'] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                />
              </div>

              <div className="space-y-7">
                {H2_STEPS.map(({ Icon, title, desc }, i) => (
                  <motion.div
                    key={title}
                    className="relative flex gap-4"
                    initial={{ opacity: 0, x: -14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.12, duration: 0.5 }}
                  >
                    <span className="z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-cyan/30 bg-ink text-cyan">
                      <Icon size={17} aria-hidden="true" />
                    </span>
                    <div>
                      <h4 className="text-sm font-semibold text-frost">{title}</h4>
                      <p className="mt-0.5 text-xs leading-relaxed text-fog">{desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="mt-8 border-t hairline pt-5">
              <StatCounter end={1.2} decimals={1} suffix=" Mt" color="text-mint" size="text-3xl" label="Green H₂ produced per year" />
            </div>
          </BentoCard>

          {/* Block B — Large 2x2: carbon cost vs wind contract chart */}
          <BentoCard className="flex flex-col md:col-span-2 md:row-span-2">
            <div className="flex items-start justify-between">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-fog">
                  Industrial Power Cost
                </span>
                <h3 className="mt-1 text-xl font-semibold text-frost">
                  Carbon exposure vs. long-term wind contracts
                </h3>
              </div>
              <span className="rounded-full border border-coral/30 bg-coral/10 px-3 py-1 font-mono text-[11px] font-bold text-coral">
                −78% BY 2034
              </span>
            </div>

            <div className="mt-6 h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={COST_DATA} margin={{ top: 8, right: 8, bottom: 0, left: -16 }}>
                  <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                  <XAxis
                    dataKey="year"
                    tick={{ fill: '#93a7ba', fontSize: 11, fontFamily: 'Space Mono' }}
                    axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: '#93a7ba', fontSize: 11, fontFamily: 'Space Mono' }}
                    axisLine={false}
                    tickLine={false}
                    unit="$"
                  />
                  <Tooltip content={<ChartTooltip />} cursor={{ stroke: 'rgba(125,234,255,0.3)' }} />
                  <Line
                    type="monotone"
                    dataKey="carbon"
                    name="Carbon industrial"
                    stroke="#f87171"
                    strokeWidth={2.5}
                    strokeDasharray="6 4"
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="wind"
                    name="Wind contract"
                    stroke="#34d399"
                    strokeWidth={2.5}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-4 flex gap-6 font-mono text-[11px] uppercase tracking-[0.15em] text-fog">
              <span className="flex items-center gap-2">
                <span className="h-0.5 w-5 bg-coral" /> Carbon-exposed cost
              </span>
              <span className="flex items-center gap-2">
                <span className="h-0.5 w-5 bg-mint" /> 25-year wind PPA
              </span>
            </div>
          </BentoCard>

          {/* Block C — Wide 2x1: clean-loop case studies */}
          <BentoCard className="md:col-span-2">
            <div className="mb-5 flex items-center justify-between">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-fog">
                Case Studies
              </span>
              <span className="rounded-full border border-mint/30 bg-mint/10 px-3 py-1 font-mono text-[11px] font-bold text-mint">
                100% CLEAN LOOP
              </span>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {CASE_STUDIES.map(({ org, site, quote, initials }) => (
                <figure key={org} className="rounded-xl border hairline bg-white/[0.03] p-4">
                  <blockquote className="text-sm leading-relaxed text-frost/90">“{quote}”</blockquote>
                  <figcaption className="mt-4 flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-cyan/30 bg-cyan/10 font-mono text-xs font-bold text-cyan">
                      {initials}
                    </span>
                    <div className="font-mono text-[11px] leading-tight">
                      <p className="font-bold text-frost">{org}</p>
                      <p className="text-fog">{site}</p>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </BentoCard>

          {/* Filler 1x1 — dedicated industrial array */}
          <BentoCard>
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan/30 bg-cyan/10 text-cyan">
              <Factory size={17} aria-hidden="true" />
            </span>
            <StatCounter end={14} color="text-frost" size="text-3xl" label="Smelting facilities on clean loops" />
            <p className="mt-3 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-cyan">
              9.0 GW dedicated array
            </p>
          </BentoCard>
        </motion.div>
      </div>
    </section>
  )
}
