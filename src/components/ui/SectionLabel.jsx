import { motion } from 'framer-motion'
import { Zap, Leaf, TrendingUp, Home } from 'lucide-react'

const palette = {
  cyan: { chip: 'border-cyan/30 bg-cyan/10 text-cyan', Icon: Zap },
  mint: { chip: 'border-mint/30 bg-mint/10 text-mint', Icon: Leaf },
  amber: { chip: 'border-amber/30 bg-amber/10 text-amber', Icon: TrendingUp },
  home: { chip: 'border-mint/30 bg-mint/10 text-mint', Icon: Home },
}

export default function SectionLabel({ text, color = 'cyan' }) {
  const { chip, Icon } = palette[color] || palette.cyan

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="mb-6"
    >
      <span
        className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-[0.2em] ${chip}`}
      >
        <Icon size={14} aria-hidden="true" />
        {text}
      </span>
    </motion.div>
  )
}
