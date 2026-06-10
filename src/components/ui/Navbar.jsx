import { Wind } from 'lucide-react'
import { SECTION_IDS } from '../../lib/scrollState'

const LINKS = [
  { label: 'Overview', id: SECTION_IDS[0] },
  { label: 'Homes', id: SECTION_IDS[1] },
  { label: 'Industry', id: SECTION_IDS[2] },
  { label: 'Economy', id: SECTION_IDS[3] },
]

export default function Navbar({ activeSection = 0 }) {
  return (
    <header className="fixed top-0 z-50 h-16 w-full border-b hairline bg-abyss/40 backdrop-blur-xl">
      <nav className="mx-auto flex h-full max-w-7xl items-center justify-between px-6 lg:px-12">
        <a href="#hero" className="flex items-center gap-3" aria-label="WINDMILL home">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan/40 bg-cyan/10 text-cyan">
            <Wind size={18} aria-hidden="true" />
          </span>
          <span className="font-display text-sm font-bold tracking-[0.25em] text-frost">
            WINDMILL
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {LINKS.map(({ label, id }, i) => (
            <a
              key={id}
              href={`#${id}`}
              className={`font-mono text-xs font-bold uppercase tracking-[0.18em] transition-colors duration-200 ${
                activeSection === i ? 'text-cyan text-glow' : 'text-fog hover:text-frost'
              }`}
            >
              {label}
            </a>
          ))}
        </div>

        <button className="cursor-pointer rounded-full border border-cyan/40 bg-cyan/10 px-5 py-2 font-mono text-xs font-bold uppercase tracking-[0.18em] text-cyan transition-all duration-200 hover:bg-cyan/20 hover:shadow-[0_0_24px_rgba(34,211,238,0.25)] active:scale-95">
          Investor Portal
        </button>
      </nav>
    </header>
  )
}
