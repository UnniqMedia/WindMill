import { SECTION_IDS } from '../../lib/scrollState'

const LABELS = ['Overview', 'Homes', 'Industry', 'Economy']

export default function NavDots({ activeSection }) {
  return (
    <nav
      className="fixed left-6 top-1/2 z-50 hidden -translate-y-1/2 flex-col gap-5 lg:flex"
      aria-label="Section navigation"
    >
      {LABELS.map((label, i) => (
        <button
          key={label}
          onClick={() => {
            document.getElementById(SECTION_IDS[i])?.scrollIntoView({ behavior: 'smooth' })
          }}
          className="group flex cursor-pointer items-center gap-3"
          aria-label={`Go to ${label} section`}
          aria-current={activeSection === i ? 'true' : undefined}
        >
          <span
            className={`block h-2.5 w-2.5 rounded-full transition-all duration-300 ${
              activeSection === i
                ? 'bg-cyan shadow-[0_0_12px_rgba(34,211,238,0.8)] ring-4 ring-cyan/20'
                : 'bg-white/20 group-hover:bg-cyan/50'
            }`}
          />
          <span
            className={`font-mono text-[10px] font-bold uppercase tracking-[0.2em] transition-opacity duration-200 ${
              activeSection === i
                ? 'text-cyan opacity-100'
                : 'text-fog opacity-0 group-hover:opacity-100'
            }`}
          >
            {label}
          </span>
        </button>
      ))}
    </nav>
  )
}
