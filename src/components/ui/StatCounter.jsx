import { useEffect, useState, useRef } from 'react'
import { useInView } from 'framer-motion'

export default function StatCounter({
  end,
  suffix = '',
  prefix = '',
  duration = 2000,
  label,
  decimals = 0,
  color = 'text-frost',
  size = 'text-4xl lg:text-5xl',
}) {
  const [value, setValue] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const startTime = useRef(null)

  useEffect(() => {
    if (!inView) return
    let raf
    const animate = (timestamp) => {
      if (!startTime.current) startTime.current = timestamp
      const progress = Math.min((timestamp - startTime.current) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(eased * end)
      if (progress < 1) raf = requestAnimationFrame(animate)
    }
    raf = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(raf)
  }, [inView, end, duration])

  const formatted = decimals > 0 ? value.toFixed(decimals) : Math.floor(value).toLocaleString()

  return (
    <div ref={ref}>
      <p className={`font-mono font-bold tracking-tight ${size} ${color}`}>
        {prefix}
        {formatted}
        {suffix}
      </p>
      {label && <p className="mt-2 text-sm text-fog">{label}</p>}
    </div>
  )
}
