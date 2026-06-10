import { motion } from 'framer-motion'

// Stagger orchestration: wrap a grid in a motion.div using bentoContainer,
// and every BentoCard inside will fade in sequence.
export const bentoContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
}

export const bentoItem = {
  hidden: { opacity: 0, y: 28, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function BentoCard({ children, className = '' }) {
  return (
    <motion.div
      variants={bentoItem}
      className={`glass glass-hover relative overflow-hidden rounded-2xl p-6 lg:p-7 ${className}`}
    >
      {children}
    </motion.div>
  )
}
