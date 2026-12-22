import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown, RotateCcw } from 'lucide-react'
import { AnimatedSignature } from './AnimatedSignature'
import { PROJECTS } from '../data/projects'

gsap.registerPlugin(ScrollTrigger)

interface HeroSectionProps {
  onNavigate: (id: string) => void
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const [sigPlayKey, setSigPlayKey] = useState(0)
  const [sigDone, setSigDone] = useState(false)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced || !sectionRef.current || !contentRef.current) return

    const ctx = gsap.context(() => {
      // Subtle editorial fade/scale reveal for sub-headlines after signature begins drawing
      gsap.from('[data-hero-reveal]', {
        y: 26,
        opacity: 0,
        duration: 0.95,
        stagger: 0.1,
        delay: 0.55,
        ease: 'power3.out',
      })

      // Gentle scroll-linked parallax drift as user departs Hero
      gsap.to(contentRef.current, {
        yPercent: -14,
        scale: 0.96,
        opacity: 0.18,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      // Floating orbs shift gently on scroll
      gsap.to('[data-hero-orb="a"]', {
        y: -110,
        x: 40,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
      gsap.to('[data-hero-orb="b"]', {
        y: -70,
        x: -55,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden px-5 pt-28 pb-9 text-[#f4f2ec] sm:px-10 lg:px-14"
    >
      {/* Subtle organic floating light/mesh accents (echoing FORM's soft blurs) */}
      <div
        aria-hidden="true"
        data-hero-orb="a"
        className="animate-float-slow pointer-events-none absolute top-[12%] -left-24 h-[42vw] max-h-[520px] w-[42vw] max-w-[520px] rounded-full opacity-35 blur-[95px]"
        style={{
          background:
            'radial-gradient(circle, rgba(220,57,42,0.48) 0%, rgba(98,56,86,0.28) 52%, transparent 78%)',
        }}
      />
      <div
        aria-hidden="true"
        data-hero-orb="b"
        className="pointer-events-none absolute right-[-10%] bottom-[10%] h-[46vw] max-h-[560px] w-[46vw] max-w-[560px] rounded-full opacity-35 blur-[105px]"
        style={{
          background:
            'radial-gradient(circle, rgba(69,111,199,0.45) 0%, rgba(165,163,151,0.28) 55%, transparent 80%)',
        }}
      />

      {/* Minimalist top metadata line */}
      <div
        data-hero-reveal
        className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between border-b border-white/12 pb-4"
      >
        <span className="font-mono-tech text-[10px] tracking-[0.22em] uppercase opacity-70">
          Creative Portfolio · 2026
        </span>
        <span className="font-mono-tech hidden text-[10px] tracking-[0.22em] uppercase opacity-70 sm:inline">
          5 Proyectos seleccionados
        </span>
      </div>

      {/* Main Signature Centerpiece */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto my-auto flex w-full max-w-[1200px] flex-col items-center py-8 text-center"
      >
        <div className="relative w-full max-w-[680px] px-2 sm:max-w-[780px]">
          <AnimatedSignature
            variant="white"
            playKey={sigPlayKey}
            durationScale={1.08}
            className="mx-auto w-full drop-shadow-[0_18px_48px_rgba(0,0,0,0.42)]"
            onComplete={() => setSigDone(true)}
          />

          {/* Discreet replay stroke button */}
          <button
            type="button"
            onClick={() => {
              setSigDone(false)
              setSigPlayKey((k) => k + 1)
            }}
            className={`font-mono-tech absolute -right-1 bottom-2 flex items-center gap-1.5 rounded-full border border-white/18 bg-black/25 px-2.5 py-1 text-[9px] tracking-[0.16em] uppercase backdrop-blur-md transition-all hover:bg-white/12 ${
              sigDone ? 'opacity-70 hover:opacity-100' : 'pointer-events-none opacity-0'
            }`}
            aria-label="Volver a animar la firma"
          >
            <RotateCcw className="h-2.5 w-2.5" />
            <span className="hidden sm:inline">Repetir trazo</span>
          </button>
        </div>

        {/* Exact required identity typography */}
        <h1
          data-hero-reveal
          className="font-display mt-8 text-[clamp(2rem,5.4vw,5rem)] leading-[0.94] font-bold tracking-[0.06em] uppercase"
        >
          Santiago Ferrucci
        </h1>

        <p
          data-hero-reveal
          className="font-grotesk mt-3 text-[clamp(0.9rem,1.65vw,1.25rem)] font-medium tracking-[0.32em] uppercase opacity-90"
        >
          Graphic Designer
        </p>

        <p
          data-hero-reveal
          className="font-mono-tech mt-2.5 text-[10px] tracking-[0.24em] uppercase opacity-65 sm:text-[11px]"
        >
          Branding &nbsp;/&nbsp; Art Direction &nbsp;/&nbsp; Digital Design
        </p>

        {/* Scroll invitation CTA */}
        <div data-hero-reveal className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('revo')}
            data-cursor="Entrar"
            className="group flex items-center gap-3 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-[12px] font-medium tracking-[0.14em] uppercase backdrop-blur-md transition-all hover:border-white hover:bg-[#f4f2ec] hover:text-[#141416]"
          >
            <span>Explorar portfolio</span>
            <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
          </button>
        </div>
      </div>

      {/* Bottom quick-jump chapter index */}
      <div
        data-hero-reveal
        className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-wrap items-end justify-between gap-4 border-t border-white/12 pt-4"
      >
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {PROJECTS.map((proj) => (
            <button
              key={proj.id}
              type="button"
              onClick={() => onNavigate(proj.id)}
              className="group flex items-center gap-1.5 text-left transition-opacity hover:opacity-100"
              style={{ opacity: 0.7 }}
            >
              <span className="font-mono-tech text-[10px] opacity-60">{proj.number}</span>
              <span className="font-grotesk text-[11px] font-medium tracking-[0.14em] uppercase group-hover:underline">
                {proj.name}
              </span>
            </button>
          ))}
        </div>

        <div className="font-mono-tech flex items-center gap-2 text-[10px] tracking-[0.18em] uppercase opacity-60">
          <span className="animate-pulse-soft inline-block h-1.5 w-1.5 rounded-full bg-white" />
          <span>Scroll para recorrer</span>
        </div>
      </div>
    </section>
  )
}
