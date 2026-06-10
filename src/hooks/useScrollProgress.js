import { useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { scrollState, SECTION_IDS } from '../lib/scrollState'

gsap.registerPlugin(ScrollTrigger)

/**
 * Binds the global page scroll to the shared scrollState consumed by the
 * 3D camera rig, and exposes the active section index for the UI (nav dots,
 * navbar highlight). Mount once, in App.
 */
export function useScrollProgress() {
  const [activeSection, setActiveSection] = useState(0)

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: '#journey',
      start: 'top top',
      end: 'bottom bottom',
      onUpdate(self) {
        scrollState.progress = self.progress

        // Active section = the section whose top has crossed mid-viewport
        const probe = window.scrollY + window.innerHeight * 0.5
        let idx = 0
        SECTION_IDS.forEach((id, i) => {
          const el = document.getElementById(id)
          if (el && el.offsetTop <= probe) idx = i
        })
        setActiveSection((prev) => (prev === idx ? prev : idx))
      },
    })

    return () => trigger.kill()
  }, [])

  return { activeSection, sectionIds: SECTION_IDS }
}
