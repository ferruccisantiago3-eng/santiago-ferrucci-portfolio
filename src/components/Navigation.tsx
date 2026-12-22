import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { PROJECTS } from '../data/projects'

interface NavigationProps {
  activeSection: string
  scrollProgress: number
  isLightTheme: boolean
  onNavigate: (id: string) => void
}

const NAV_ITEMS = [
  { id: 'hero', label: 'Inicio' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'contacto', label: 'Contacto' },
]

export function Navigation({
  activeSection,
  scrollProgress,
  isLightTheme,
  onNavigate,
}: NavigationProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    if (!mobileOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mobileOpen])

  const isProjectActive = PROJECTS.some((p) => p.id === activeSection)
  const navActiveId = isProjectActive ? 'proyectos' : activeSection

  const handleNavClick = (id: string) => {
    setMobileOpen(false)
    onNavigate(id === 'proyectos' ? 'revo' : id)
  }

  return (
    <>
      {/* Razor-thin global scroll progress hairline */}
      <div
        className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[2px]"
        aria-hidden="true"
      >
        <div
          className="h-full origin-left transition-colors duration-500"
          style={{
            transform: `scaleX(${Math.max(0, Math.min(1, scrollProgress))})`,
            background: isLightTheme ? '#1b1917' : '#f4f2ec',
          }}
        />
      </div>

      {/* Floating minimalist top header */}
      <header className="pointer-events-none fixed top-4 right-0 left-0 z-40 px-4 sm:px-7">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4">
          {/* Compact signature / brand mark */}
          <button
            type="button"
            onClick={() => handleNavClick('hero')}
            className="theme-glass pointer-events-auto flex items-center gap-2.5 rounded-full px-3.5 py-2 transition-transform hover:scale-[1.02] active:scale-[0.98]"
            aria-label="Ir al inicio"
            data-cursor="Inicio"
          >
            <img
              src={
                isLightTheme
                  ? '/assets/signature/signature-black.png'
                  : '/assets/signature/signature-white.png'
              }
              alt="Firma Santiago Ferrucci"
              className="h-5 w-auto transition-opacity duration-500"
            />
            <span className="font-mono-tech hidden text-[10px] tracking-[0.18em] uppercase opacity-75 sm:inline">
              SF
            </span>
          </button>

          {/* Desktop centered pill nav */}
          <nav
            aria-label="Navegación principal"
            className="theme-glass pointer-events-auto hidden items-center gap-1 rounded-full p-1 md:flex"
          >
            {NAV_ITEMS.map((item) => {
              const active = navActiveId === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className="relative rounded-full px-4 py-1.5 text-[12px] font-medium tracking-wide transition-colors"
                  style={{
                    color: active
                      ? isLightTheme
                        ? '#f8f7f3'
                        : '#141416'
                      : 'var(--ink)',
                    opacity: active ? 1 : 0.78,
                  }}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full"
                      style={{
                        background: isLightTheme ? '#1b1917' : '#f4f2ec',
                      }}
                    />
                  )}
                  {item.label}
                </button>
              )
            })}
          </nav>

          {/* Right progress readout / mobile menu trigger */}
          <div className="flex items-center gap-2">
            <div className="theme-glass pointer-events-auto hidden items-center gap-2 rounded-full px-3.5 py-2 md:flex">
              <span className="font-mono-tech text-[10px] tracking-[0.15em] opacity-65">
                {isProjectActive
                  ? `${PROJECTS.find((p) => p.id === activeSection)?.number} / 05`
                  : `${Math.round(scrollProgress * 100)
                      .toString()
                      .padStart(2, '0')}%`}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="theme-glass pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full md:hidden"
              aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Discreet desktop vertical project chapter rail */}
      <aside
        aria-label="Índice de proyectos"
        className="pointer-events-none fixed top-1/2 right-4 z-30 hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex"
      >
        <div className="theme-glass pointer-events-auto flex flex-col items-center gap-3 rounded-full px-2 py-3.5 shadow-[0_12px_36px_-18px_rgba(0,0,0,0.4)]">
          {PROJECTS.map((proj) => {
            const active = activeSection === proj.id
            return (
              <button
                key={proj.id}
                type="button"
                onClick={() => onNavigate(proj.id)}
                className="group relative flex items-center justify-center p-1"
                aria-label={`Ir al proyecto ${proj.number} ${proj.name}`}
              >
                <span
                  className="theme-glass font-mono-tech pointer-events-none absolute right-7 whitespace-nowrap rounded-full px-2.5 py-1 text-[9px] tracking-[0.16em] uppercase opacity-0 transition-all duration-200 group-hover:-translate-x-1 group-hover:opacity-100"
                >
                  {proj.number} {proj.name}
                </span>
                <span
                  className="block rounded-full transition-all duration-300"
                  style={{
                    width: active ? 7 : 6,
                    height: active ? 22 : 6,
                    opacity: active ? 1 : 0.35,
                    background: isLightTheme ? '#1b1917' : '#f4f2ec',
                  }}
                />
              </button>
            )
          })}
        </div>
      </aside>

      {/* Full-screen editorial mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#141416]/96 px-6 py-6 text-[#f4f2ec] backdrop-blur-2xl md:hidden"
          >
            <div className="flex items-center justify-between">
              <img
                src="/assets/signature/signature-white.png"
                alt="Santiago Ferrucci"
                className="h-7 w-auto"
              />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20"
                aria-label="Cerrar menú"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex flex-col gap-6">
              <nav className="flex flex-col gap-3">
                {NAV_ITEMS.map((item, idx) => (
                  <motion.button
                    key={item.id}
                    type="button"
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 * idx, duration: 0.35 }}
                    onClick={() => handleNavClick(item.id)}
                    className="font-display text-left text-4xl font-bold tracking-tight transition-opacity hover:opacity-70"
                  >
                    {item.label}
                  </motion.button>
                ))}
              </nav>

              <div className="border-t border-white/15 pt-5">
                <p className="font-mono-tech mb-3 text-[10px] tracking-[0.2em] uppercase opacity-50">
                  Proyectos
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  {PROJECTS.map((proj) => (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => {
                        setMobileOpen(false)
                        onNavigate(proj.id)
                      }}
                      className="flex items-center gap-2 rounded-xl border border-white/12 bg-white/5 px-3 py-2.5 text-left text-sm"
                    >
                      <span className="font-mono-tech text-[10px] opacity-55">
                        {proj.number}
                      </span>
                      <span className="font-grotesk font-medium">{proj.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="font-mono-tech flex items-center justify-between text-[10px] tracking-[0.16em] uppercase opacity-55">
              <span>Santiago Ferrucci</span>
              <span>Portfolio 2026</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
