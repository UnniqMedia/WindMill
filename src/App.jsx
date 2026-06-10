import { Wind } from 'lucide-react'
// V1 3D engine (git tag `v1`): import SceneEngine from './components/3d/SceneEngine'
// V2 scrubbed-video engine (git tag `v2`): import VideoScrollEngine from './components/video/VideoScrollEngine'
import FrameSequenceEngine from './components/video/FrameSequenceEngine'
import Navbar from './components/ui/Navbar'
import NavDots from './components/ui/NavDots'
import Hero from './components/sections/Hero'
import Homes from './components/sections/Homes'
import Manufacturing from './components/sections/Manufacturing'
import Economy from './components/sections/Economy'
import { useScrollProgress } from './hooks/useScrollProgress'

function App() {
  const { activeSection } = useScrollProgress()

  return (
    <>
      {/* Fixed backdrop: hero video autoplays, scroll scrubs the frame sequences */}
      <FrameSequenceEngine />

      <Navbar activeSection={activeSection} />
      <NavDots activeSection={activeSection} />

      {/* #journey is the scroll container the GSAP ScrollTrigger is bound to */}
      <main id="journey" className="relative z-10">
        <Hero />
        <Homes />
        <Manufacturing />
        <Economy />
      </main>

      <footer className="relative z-10 border-t hairline bg-abyss/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-6 py-12 md:flex-row lg:px-12">
          <div className="flex flex-col items-center gap-3 md:items-start">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan/40 bg-cyan/10 text-cyan">
                <Wind size={15} aria-hidden="true" />
              </span>
              <span className="font-display text-sm font-bold tracking-[0.25em] text-frost">
                WINDMILL
              </span>
            </div>
            <p className="text-sm text-fog">
              &copy; 2026 Australia Transition Portal. Powering a sustainable future.
            </p>
          </div>
          <nav className="flex flex-wrap justify-center gap-6 md:justify-end" aria-label="Footer">
            {['Privacy Policy', 'Terms of Service', 'Accessibility', 'Contact'].map((link) => (
              <a
                key={link}
                href="#"
                className="font-mono text-xs font-bold uppercase tracking-[0.15em] text-fog transition-colors hover:text-cyan"
              >
                {link}
              </a>
            ))}
          </nav>
        </div>
      </footer>
    </>
  )
}

export default App
