import { useCallback, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MotionConfig } from 'framer-motion'
import {
  CHAPTER_ATMOSPHERES,
  PROJECTS,
  type ProjectAsset,
  type ProjectData,
} from './data/projects'
import { FluidAtmosphere } from './components/FluidAtmosphere'
import { Navigation } from './components/Navigation'
import { CustomCursor } from './components/CustomCursor'
import { HeroSection } from './components/HeroSection'
import { ProjectChapter } from './components/ProjectChapter'
import { ProjectLightbox } from './components/ProjectLightbox'
import { AboutSection } from './components/AboutSection'
import { ContactSection } from './components/ContactSection'

gsap.registerPlugin(ScrollTrigger)

const SECTION_ORDER = [
  'hero',
  'revo',
  'zorzal',
  'sundae',
  'form',
  'atlas',
  'sobre-mi',
  'contacto',
]

function getAtmosphereKey(sectionId: string): string {
  if (sectionId === 'sobre-mi') return 'about'
  if (sectionId === 'contacto') return 'contact'
  return sectionId in CHAPTER_ATMOSPHERES ? sectionId : 'hero'
}

export function App() {
  const [activeSection, setActiveSection] = useState<string>('hero')
  const [scrollProgress, setScrollProgress] = useState<number>(0)
  const [lightboxState, setLightboxState] = useState<{
    project: ProjectData | null
    asset?: ProjectAsset
  }>({ project: null })

  const lenisRef = useRef<Lenis | null>(null)

  const currentAtmosphere =
    CHAPTER_ATMOSPHERES[getAtmosphereKey(activeSection)] || CHAPTER_ATMOSPHERES.hero
  const isLightTheme = currentAtmosphere.theme === 'light'

  // Smooth inertial scrolling synced cleanly with GSAP ScrollTrigger
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const updateProgress = () => {
      const doc = document.documentElement
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight)
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)))
    }

    if (!prefersReduced) {
      const lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.4,
      })
      lenisRef.current = lenis

      lenis.on('scroll', () => {
        ScrollTrigger.update()
        updateProgress()
      })

      const tick = (time: number) => {
        lenis.raf(time * 1000)
      }
      gsap.ticker.add(tick)
      gsap.ticker.lagSmoothing(0)

      updateProgress()
      return () => {
        gsap.ticker.remove(tick)
        lenis.destroy()
        lenisRef.current = null
      }
    }

    window.addEventListener('scroll', updateProgress, { passive: true })
    updateProgress()
    return () => window.removeEventListener('scroll', updateProgress)
  }, [])

  // Pause Lenis while case study lightbox is open
  useEffect(() => {
    if (!lenisRef.current) return
    if (lightboxState.project) {
      lenisRef.current.stop()
    } else {
      lenisRef.current.start()
    }
  }, [lightboxState.project])

  // Detect active chapter based on viewport center band for progressive chromatic morphing
  useEffect(() => {
    const onScrollCheck = () => {
      const pivot = window.innerHeight * 0.42
      let current = 'hero'
      for (const id of SECTION_ORDER) {
        const el = document.getElementById(id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= pivot && rect.bottom >= pivot * 0.4) {
          current = id
        }
      }
      setActiveSection(current)
    }

    window.addEventListener('scroll', onScrollCheck, { passive: true })
    window.addEventListener('resize', onScrollCheck, { passive: true })
    onScrollCheck()
    return () => {
      window.removeEventListener('scroll', onScrollCheck)
      window.removeEventListener('resize', onScrollCheck)
    }
  }, [])

  const handleNavigate = useCallback((id: string) => {
    const target = document.getElementById(id)
    if (!target) return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: 0, duration: 1.2 })
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  const handleOpenCaseStudy = useCallback(
    (project: ProjectData, initialAsset?: ProjectAsset) => {
      setLightboxState({ project, asset: initialAsset })
    },
    []
  )

  return (
    <MotionConfig reducedMotion="user">
      {/* Persistent WebGL organic mesh gradient background + halftone + film grain */}
      <FluidAtmosphere atmosphere={currentAtmosphere} />

      {/* Discreet desktop editorial cursor */}
      <CustomCursor isLightTheme={isLightTheme} />

      {/* Minimalist adaptive floating navigation + scroll progress */}
      <Navigation
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        isLightTheme={isLightTheme}
        onNavigate={handleNavigate}
      />

      {/* Seamless cinematic vertical experience */}
      <main className="relative z-10 w-full">
        <HeroSection onNavigate={handleNavigate} />

        {/* Subtle editorial divider leading into the 5 chromatic project chapters */}
        <div
          id="proyectos"
          aria-hidden="true"
          className="h-px w-full bg-transparent"
        />

        {PROJECTS.map((project) => (
          <ProjectChapter
            key={project.id}
            project={project}
            onOpenCaseStudy={handleOpenCaseStudy}
          />
        ))}

        <AboutSection />

        <ContactSection />
      </main>

      {/* Interactive Case Study & Piece Inspector Modal */}
      <ProjectLightbox
        project={lightboxState.project}
        initialAsset={lightboxState.asset}
        onClose={() => setLightboxState({ project: null })}
      />
    </MotionConfig>
  )
}

export default App
