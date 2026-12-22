import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ABOUT_CONTENT } from '../data/projects'

gsap.registerPlugin(ScrollTrigger)

const DISCIPLINES = [
  'Identidad visual',
  'Branding',
  'Dirección de arte',
  'Packaging',
  'Diseño editorial',
  'Diseño geométrico',
  'Inteligencia artificial generativa',
]

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced || !sectionRef.current) return

    const ctx = gsap.context(() => {
      gsap.from('[data-about-reveal]', {
        y: 38,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          toggleActions: 'play none none reverse',
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="sobre-mi"
      ref={sectionRef}
      className="relative overflow-x-clip px-5 py-28 sm:px-10 md:py-40 lg:px-14"
    >
      <div className="mx-auto max-w-[1440px]">
        <div
          className="mb-10 flex items-center justify-between border-b pb-4"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <span className="font-mono-tech text-[11px] tracking-[0.22em] uppercase opacity-70">
            Sobre mí
          </span>
          <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase opacity-55">
            Perfil &amp; enfoque
          </span>
        </div>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left monumental typographic identity column */}
          <div className="lg:col-span-5">
            <h2
              data-about-reveal
              className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.94] font-bold tracking-tight"
            >
              {ABOUT_CONTENT.name}
            </h2>
            <p
              data-about-reveal
              className="font-mono-tech mt-4 text-[11px] leading-relaxed tracking-[0.14em] uppercase opacity-70"
            >
              {ABOUT_CONTENT.role}
            </p>

            {/* Discreet real signature mark + discipline tags */}
            <div data-about-reveal className="mt-10 flex flex-wrap gap-2">
              {DISCIPLINES.map((tag) => (
                <span
                  key={tag}
                  className="font-mono-tech rounded-full border px-3.5 py-1.5 text-[10px] tracking-[0.1em] uppercase opacity-80"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    background: 'var(--surface)',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            <div
              data-about-reveal
              className="mt-12 hidden max-w-[260px] opacity-65 lg:block"
            >
              <img
                src="/assets/signature/signature-white.png"
                alt=""
                aria-hidden="true"
                className="h-auto w-full"
              />
            </div>
          </div>

          {/* Right exact requested biography */}
          <div className="lg:col-span-7">
            <div className="space-y-6 text-[17px] leading-[1.72] font-light tracking-[-0.005em] opacity-90 sm:text-[19px]">
              {ABOUT_CONTENT.paragraphs.map((p, i) => (
                <p key={i} data-about-reveal>
                  {p}
                </p>
              ))}
            </div>

            <blockquote
              data-about-reveal
              className="font-display mt-12 border-l-2 border-white/40 pl-6 text-[clamp(1.4rem,2.6vw,2.2rem)] leading-[1.2] font-semibold tracking-tight opacity-95"
            >
              {ABOUT_CONTENT.closing}
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  )
}
