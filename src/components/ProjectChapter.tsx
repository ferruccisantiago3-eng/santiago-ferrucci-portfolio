import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import type { ProjectAsset, ProjectData } from '../data/projects'
import { InteractiveArtwork } from './InteractiveArtwork'

gsap.registerPlugin(ScrollTrigger)

interface ProjectChapterProps {
  project: ProjectData
  onOpenCaseStudy: (project: ProjectData, initialAsset?: ProjectAsset) => void
}

function SwatchBar({
  project,
  compact = false,
}: {
  project: ProjectData
  compact?: boolean
}) {
  const [copiedHex, setCopiedHex] = useState<string | null>(null)

  const copyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex)
      setCopiedHex(hex)
      setTimeout(() => setCopiedHex(null), 1600)
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  }

  return (
    <div className={`flex flex-wrap items-center ${compact ? 'gap-2' : 'gap-2.5'}`}>
      {project.swatches.map((s) => {
        const isCopied = copiedHex === s.hex
        return (
          <button
            key={s.hex}
            type="button"
            onClick={() => copyHex(s.hex)}
            data-cursor="Copiar"
            className="group flex items-center gap-2 rounded-full border px-2.5 py-1.5 transition-transform hover:-translate-y-0.5 active:scale-95"
            style={{
              borderColor: 'var(--border-subtle)',
              background: 'var(--surface)',
            }}
            title={`Copiar ${s.hex} (${s.name})`}
          >
            <span
              className="h-4 w-4 rounded-full border border-black/15 shadow-inner"
              style={{ backgroundColor: s.hex }}
            />
            <span className="font-mono-tech text-[10px] tracking-[0.1em] uppercase opacity-85">
              {isCopied ? 'Copiado' : s.hex}
            </span>
            {isCopied ? (
              <Check className="h-2.5 w-2.5 opacity-85" />
            ) : (
              <Copy className="h-2.5 w-2.5 opacity-0 transition-opacity group-hover:opacity-60" />
            )}
          </button>
        )
      })}
    </div>
  )
}

function getAsset(project: ProjectData, id: string): ProjectAsset {
  return project.assets.find((a) => a.id === id) || project.assets[0]
}

export function ProjectChapter({ project, onOpenCaseStudy }: ProjectChapterProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const [logoMode, setLogoMode] = useState<'primary' | 'alt'>(
    project.atmosphere.theme === 'dark' ? 'primary' : 'alt'
  )

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced || !sectionRef.current) return

    const ctx = gsap.context(() => {
      // Smooth staggered editorial entrances per chapter
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          y: 44,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            toggleActions: 'play none none reverse',
          },
        })
      })

      // Subtle continuous scroll-linked parallax shifts on designated layers
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        const speed = Number(el.getAttribute('data-parallax') || '36')
        gsap.fromTo(
          el,
          { y: speed },
          {
            y: -speed,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const inspect = (asset: ProjectAsset) => onOpenCaseStudy(project, asset)
  const isDark = project.atmosphere.theme === 'dark'

  // Project-specific logo display
  const activeLogoSrc =
    logoMode === 'primary' ? project.logoLight : project.logoDark

  const headerMeta = (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b pb-4" style={{ borderColor: 'var(--border-subtle)' }}>
      <div className="flex items-center gap-3">
        <span className="font-mono-tech text-[11px] tracking-[0.2em] opacity-70">
          PROYECTO {project.number} / 05
        </span>
        <span className="opacity-35">·</span>
        <span className="font-mono-tech text-[11px] tracking-[0.14em] uppercase opacity-70">
          {project.category}
        </span>
      </div>
      <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase opacity-55">
        {project.discipline}
      </span>
    </div>
  )

  const ctaButton = (
    <button
      type="button"
      onClick={() => onOpenCaseStudy(project)}
      data-cursor="Abrir"
      className="group inline-flex items-center gap-3 rounded-full border px-6 py-3 text-[12px] font-medium tracking-[0.14em] uppercase transition-all hover:scale-[1.02] active:scale-[0.98]"
      style={{
        borderColor: 'var(--border-subtle)',
        background: isDark ? 'rgba(244,242,236,0.1)' : 'rgba(27,25,23,0.08)',
      }}
    >
      <span>Explorar {project.assets.length} piezas</span>
      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </button>
  )

  /* ─────────────────────────────────────────────────────────────────────────
     01 — REVO: High-energy sticky editorial split + overlapping kinetic grid
     ───────────────────────────────────────────────────────────────────────── */
  if (project.id === 'revo') {
    return (
      <section
        id={project.id}
        ref={sectionRef}
        className="relative overflow-x-clip px-5 py-16 sm:px-10 md:py-24 lg:px-14 xl:px-20"
      >
        <div className="mx-auto max-w-[1440px]">
          {headerMeta}

          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Sticky identity narrative column */}
            <div className="lg:sticky lg:top-28 lg:col-span-4">
              <div data-reveal>
                <span className="font-display block text-[clamp(4rem,8vw,7rem)] leading-[0.82] font-extrabold tracking-tight opacity-18">
                  {project.number}
                </span>

                <div className="mt-4 max-w-[260px]">
                  <img
                    src={activeLogoSrc}
                    alt="Logotipo REVO"
                    className="h-auto w-full object-contain drop-shadow-[0_12px_30px_rgba(0,0,0,0.3)]"
                  />
                </div>

                <p className="font-grotesk mt-6 text-xl leading-snug font-medium tracking-tight opacity-95 sm:text-2xl">
                  {project.tagline}
                </p>

                <p className="mt-4 max-w-md text-[15px] leading-relaxed opacity-75">
                  {project.concept}
                </p>

                <div className="mt-6">
                  <SwatchBar project={project} />
                </div>

                {/* Live positive/negative logo variant preview */}
                <div className="mt-6 flex items-center gap-2">
                  <span className="font-mono-tech text-[10px] tracking-[0.16em] uppercase opacity-55">
                    Variante:
                  </span>
                  <button
                    type="button"
                    onClick={() => setLogoMode('primary')}
                    className={`font-mono-tech rounded-full px-3 py-1 text-[10px] uppercase transition ${
                      logoMode === 'primary'
                        ? 'bg-white text-[#141416]'
                        : 'border border-white/20 opacity-70 hover:opacity-100'
                    }`}
                  >
                    Negativo
                  </button>
                  <button
                    type="button"
                    onClick={() => setLogoMode('alt')}
                    className={`font-mono-tech rounded-full px-3 py-1 text-[10px] uppercase transition ${
                      logoMode === 'alt'
                        ? 'bg-black text-white'
                        : 'border border-white/20 opacity-70 hover:opacity-100'
                    }`}
                  >
                    Positivo
                  </button>
                </div>

                <div className="mt-8">{ctaButton}</div>
              </div>
            </div>

            {/* Dynamic overlapping parallax gallery column */}
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-8">
              <div data-reveal className="sm:col-span-2">
                <InteractiveArtwork
                  asset={getAsset(project, 'revo-tubo')}
                  priority
                  onInspect={inspect}
                />
              </div>

              <div data-parallax="24">
                <InteractiveArtwork
                  asset={getAsset(project, 'revo-caja')}
                  onInspect={inspect}
                />
              </div>

              <div data-parallax="-26" className="sm:mt-8">
                <InteractiveArtwork
                  asset={getAsset(project, 'revo-pelota-enorme')}
                  onInspect={inspect}
                />
              </div>

              <div data-reveal className="sm:col-span-2">
                <InteractiveArtwork
                  asset={getAsset(project, 'revo-bolso-negro')}
                  onInspect={inspect}
                />
              </div>

              <div data-parallax="22">
                <InteractiveArtwork
                  asset={getAsset(project, 'revo-remera')}
                  onInspect={inspect}
                />
              </div>

              <div data-parallax="-20" className="sm:mt-7">
                <InteractiveArtwork
                  asset={getAsset(project, 'revo-botella')}
                  onInspect={inspect}
                />
              </div>

              <div data-reveal>
                <InteractiveArtwork
                  asset={getAsset(project, 'revo-cartel')}
                  onInspect={inspect}
                />
              </div>

              <div data-reveal>
                <InteractiveArtwork
                  asset={getAsset(project, 'revo-bolso-blanco')}
                  onInspect={inspect}
                />
              </div>

              <div data-reveal className="sm:col-span-2">
                <InteractiveArtwork
                  asset={getAsset(project, 'revo-patron')}
                  onInspect={inspect}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    )
  }

  /* ─────────────────────────────────────────────────────────────────────────
     02 — ZORZAL: Warm specialty café magazine spread + organic paper feel
     ───────────────────────────────────────────────────────────────────────── */
  if (project.id === 'zorzal') {
    return (
      <section
        id={project.id}
        ref={sectionRef}
        className="paper-texture relative overflow-x-clip px-5 py-16 sm:px-10 md:py-24 lg:px-14 xl:px-20"
      >
        <div className="mx-auto max-w-[1440px]">
          {headerMeta}

          {/* Centered editorial title & real Zorzal logo */}
          <div data-reveal className="mx-auto max-w-3xl py-2 text-center">
            <span className="font-mono-tech text-[11px] tracking-[0.26em] uppercase opacity-60">
              Café de Especialidad · {project.number}
            </span>
            <div className="mx-auto mt-6 max-w-[360px] sm:max-w-[440px]">
              <img
                src={project.logoDark}
                alt="Logotipo Zorzal café de especialidad"
                className="mx-auto h-auto w-full object-contain"
              />
            </div>
            <p className="font-grotesk mx-auto mt-6 max-w-xl text-xl leading-snug font-medium tracking-tight opacity-90 sm:text-2xl">
              {project.tagline}
            </p>
            <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed opacity-75">
              {project.concept}
            </p>
            <div className="mt-7 flex justify-center">
              <SwatchBar project={project} />
            </div>
          </div>

          {/* Asymmetric sensory triptych */}
          <div className="mt-10 grid grid-cols-1 items-start gap-8 md:grid-cols-12">
            <div data-parallax="24" className="md:col-span-4 md:mt-8">
              <InteractiveArtwork
                asset={getAsset(project, 'zorzal-vaso')}
                onInspect={inspect}
              />
            </div>
            <div data-reveal className="md:col-span-4">
              <InteractiveArtwork
                asset={getAsset(project, 'zorzal-caja')}
                priority
                tiltIntensity={6}
                onInspect={inspect}
              />
            </div>
            <div data-parallax="-22" className="md:col-span-4 md:mt-10">
              <InteractiveArtwork
                asset={getAsset(project, 'zorzal-negocio')}
                onInspect={inspect}
              />
            </div>
          </div>

          {/* Full-bleed croissant editorial feature + pattern ribbon */}
          <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div data-reveal className="lg:col-span-7">
              <InteractiveArtwork
                asset={getAsset(project, 'zorzal-medialuna')}
                onInspect={inspect}
              />
            </div>
            <div data-reveal className="flex flex-col gap-6 lg:col-span-5">
              <InteractiveArtwork
                asset={getAsset(project, 'zorzal-patrones')}
                onInspect={inspect}
              />
              <div className="theme-glass rounded-2xl p-6">
                <p className="font-mono-tech text-[10px] tracking-[0.2em] uppercase opacity-60">
                  Sistema bicromático
                </p>
                <div className="mt-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={project.logoLight}
                      alt="Zorzal versión crema"
                      className="h-12 w-auto rounded-lg bg-[#866449] p-2 object-contain"
                    />
                    <img
                      src={project.logoDark}
                      alt="Zorzal versión marrón"
                      className="h-12 w-auto rounded-lg border border-[#866449]/25 bg-[#F6EFDB] p-2 object-contain"
                    />
                  </div>
                  {ctaButton}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    )
  }

  /* ─────────────────────────────────────────────────────────────────────────
     03 — SUNDAE: Pure glacial campaign + real mineralogical packaging data
     ───────────────────────────────────────────────────────────────────────── */
  if (project.id === 'sundae') {
    const minerals = [
      { name: 'Bicarbonatos', value: '65 mg/L' },
      { name: 'Calcio', value: '18 mg/L' },
      { name: 'Sodio', value: '8 mg/L' },
      { name: 'Magnesio', value: '4 mg/L' },
      { name: 'Potasio', value: '1 mg/L' },
      { name: 'pH', value: '7,2' },
    ]

    return (
      <section
        id={project.id}
        ref={sectionRef}
        className="relative overflow-x-clip px-5 py-16 sm:px-10 md:py-24 lg:px-14 xl:px-20"
      >
        <div className="mx-auto max-w-[1440px]">
          {headerMeta}

          {/* Clean luminous split hero */}
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div data-reveal className="lg:col-span-6">
              <span className="font-mono-tech text-[11px] tracking-[0.22em] text-[#456FC7] uppercase">
                100+ Years in the Making
              </span>
              <div className="mt-4 max-w-[340px] sm:max-w-[420px]">
                <img
                  src={project.logoDark}
                  alt="Logotipo sundae."
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>
            <div data-reveal className="lg:col-span-6">
              <p className="font-grotesk text-xl leading-snug font-medium tracking-tight opacity-90 sm:text-2xl">
                {project.tagline}
              </p>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed opacity-75">
                {project.concept}
              </p>
              <div className="mt-5">
                <SwatchBar project={project} />
              </div>
            </div>
          </div>

          {/* Primary campaign visual */}
          <div data-reveal className="mt-9">
            <InteractiveArtwork
              asset={getAsset(project, 'sundae-publicidad')}
              priority
              onInspect={inspect}
            />
          </div>

          {/* Mineral table sourced directly from real packaging artwork */}
          <div
            data-reveal
            className="theme-glass mt-8 grid grid-cols-2 gap-4 rounded-2xl p-5 sm:grid-cols-3 lg:grid-cols-6"
          >
            {minerals.map((m) => (
              <div key={m.name} className="flex flex-col gap-1 border-l border-[#456FC7]/30 pl-3.5">
                <span className="font-mono-tech text-[10px] tracking-[0.12em] uppercase opacity-60">
                  {m.name}
                </span>
                <span className="font-display text-lg font-bold text-[#2b4d96]">
                  {m.value}
                </span>
              </div>
            ))}
          </div>

          {/* Side-by-side bottle & packaging composition */}
          <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div data-parallax="22" className="lg:col-span-7">
              <InteractiveArtwork
                asset={getAsset(project, 'sundae-logo-botella')}
                onInspect={inspect}
              />
            </div>
            <div data-parallax="-18" className="lg:col-span-5">
              <InteractiveArtwork
                asset={getAsset(project, 'sundae-packaging')}
                onInspect={inspect}
              />
            </div>
          </div>

          {/* Positive / negative bottle isotipo pair */}
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2">
            <div data-reveal>
              <InteractiveArtwork
                asset={getAsset(project, 'sundae-isotipo-azul')}
                onInspect={inspect}
              />
            </div>
            <div data-reveal>
              <InteractiveArtwork
                asset={getAsset(project, 'sundae-isotipo-blanco')}
                onInspect={inspect}
              />
            </div>
          </div>

          <div data-reveal className="mt-10 flex justify-center">
            {ctaButton}
          </div>
        </div>
      </section>
    )
  }

  /* ─────────────────────────────────────────────────────────────────────────
     04 — FORM: Metallic mesh art-direction showcase (the chromatic muse!)
     ───────────────────────────────────────────────────────────────────────── */
  if (project.id === 'form') {
    return (
      <section
        id={project.id}
        ref={sectionRef}
        className="relative overflow-x-clip px-5 py-16 sm:px-10 md:py-24 lg:px-14 xl:px-20"
      >
        <div className="mx-auto max-w-[1440px]">
          {headerMeta}

          {/* Big contemporary poster opener */}
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div data-reveal className="lg:col-span-7">
              <span className="font-mono-tech text-[10px] tracking-[0.22em] uppercase opacity-60">
                Estética referente de los gradientes del portfolio
              </span>
              <div className="mt-4 max-w-[360px] sm:max-w-[460px]">
                <img
                  src={project.logoDark}
                  alt="Logotipo form."
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>
            <div data-reveal className="flex flex-col gap-5 lg:col-span-5">
              <p className="font-grotesk text-xl leading-snug font-medium tracking-tight opacity-90 sm:text-2xl">
                {project.tagline}
              </p>
              <p className="text-[15px] leading-relaxed opacity-75">
                {project.concept}
              </p>
              <SwatchBar project={project} />
            </div>
          </div>

          {/* Monumental mesh gradient hero + architectural concrete poster overlap */}
          <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div data-reveal className="lg:col-span-8">
              <InteractiveArtwork
                asset={getAsset(project, 'form-difuminado')}
                priority
                onInspect={inspect}
              />
              <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2">
                <div data-reveal>
                  <InteractiveArtwork
                    asset={getAsset(project, 'form-tipografia')}
                    onInspect={inspect}
                  />
                </div>
                <div data-reveal>
                  <InteractiveArtwork
                    asset={getAsset(project, 'form-paleta')}
                    onInspect={inspect}
                  />
                </div>
              </div>
            </div>

            <div data-parallax="-26" className="lg:col-span-4">
              <InteractiveArtwork
                asset={getAsset(project, 'form-arqui')}
                onInspect={inspect}
              />
            </div>
          </div>

          {/* Metallic app icons feature row */}
          <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div data-reveal className="lg:col-span-8">
              <InteractiveArtwork
                asset={getAsset(project, 'form-app')}
                onInspect={inspect}
              />
            </div>
            <div data-reveal className="flex flex-col items-start gap-5 lg:col-span-4">
              <div className="theme-glass w-full rounded-2xl p-6">
                <p className="font-mono-tech text-[10px] tracking-[0.2em] uppercase opacity-60">
                  Ficha del sistema
                </p>
                <ul className="mt-4 space-y-3 text-sm">
                  {project.details.map((d) => (
                    <li
                      key={d.label}
                      className="flex flex-col gap-0.5 border-b border-black/10 pb-2.5 last:border-0 last:pb-0"
                    >
                      <span className="font-mono-tech text-[10px] uppercase opacity-55">
                        {d.label}
                      </span>
                      <span className="font-medium opacity-90">{d.value}</span>
                    </li>
                  ))}
                </ul>
              </div>
              {ctaButton}
            </div>
          </div>
        </div>
      </section>
    )
  }

  /* ─────────────────────────────────────────────────────────────────────────
     05 — ATLAS: Architectural monograph with drafting grid & light geometry
     ───────────────────────────────────────────────────────────────────────── */
  return (
    <section
      id={project.id}
      ref={sectionRef}
      className="arch-grid relative overflow-x-clip px-5 py-16 sm:px-10 md:py-24 lg:px-14 xl:px-20"
    >
      {/* Architectural diagonal shadow accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          background:
            'linear-gradient(128deg, transparent 48%, rgba(241,238,231,0.09) 48.2%, rgba(241,238,231,0.02) 72%, transparent 72.2%)',
        }}
      />

      <div className="relative mx-auto max-w-[1440px]">
        {headerMeta}

        {/* Monumental Swiss-architectural header */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div data-reveal className="lg:col-span-7">
            <div className="max-w-[380px] sm:max-w-[500px]">
              <img
                src={project.logoLight}
                alt="Logotipo ATLAS."
                className="h-auto w-full object-contain"
              />
            </div>
          </div>
          <div data-reveal className="lg:col-span-5">
            <p className="font-grotesk text-xl leading-snug font-medium tracking-tight opacity-95 sm:text-2xl">
              {project.tagline}
            </p>
            <p className="mt-3 text-[15px] leading-relaxed opacity-75">
              {project.concept}
            </p>
            <div className="mt-5">
              <SwatchBar project={project} />
            </div>
          </div>
        </div>

        {/* Monumental billboard */}
        <div data-reveal className="mt-14">
          <InteractiveArtwork
            asset={getAsset(project, 'atlas-cartel-mockup')}
            priority
            onInspect={inspect}
          />
        </div>

        {/* Monograph duo: Book cover + light/shadow stationery */}
        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div data-parallax="20" className="lg:col-span-7">
            <InteractiveArtwork
              asset={getAsset(project, 'atlas-libro')}
              onInspect={inspect}
            />
          </div>
          <div data-parallax="-20" className="lg:col-span-5">
            <InteractiveArtwork
              asset={getAsset(project, 'atlas-hojas')}
              onInspect={inspect}
            />
          </div>
        </div>

        {/* Wide architectural banner + palette & CTA */}
        <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div data-reveal className="lg:col-span-8">
            <InteractiveArtwork
              asset={getAsset(project, 'atlas-cartel')}
              onInspect={inspect}
            />
          </div>
          <div data-reveal className="flex flex-col items-start gap-5 lg:col-span-4">
            <div className="theme-glass w-full rounded-2xl p-6">
              <p className="font-mono-tech text-[10px] tracking-[0.2em] uppercase opacity-60">
                Arquitectura · Diseño · Interiorismo
              </p>
              <p className="font-grotesk mt-3 text-lg leading-snug font-medium">
                «Diseñamos espacios. Creamos formas de habitar.»
              </p>
              <div className="mt-5">{ctaButton}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
