import { useState } from 'react'
import { ArrowUpRight, Mail, RotateCcw } from 'lucide-react'
import { CONTACT_LINKS } from '../data/projects'
import { AnimatedSignature } from './AnimatedSignature'

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

const ICON_MAP = {
  email: Mail,
  instagram: InstagramIcon,
  linkedin: LinkedinIcon,
}

export function ContactSection() {
  const [replayKey, setReplayKey] = useState(0)

  return (
    <section
      id="contacto"
      className="relative overflow-x-clip px-5 pt-28 pb-12 sm:px-10 md:pt-40 lg:px-14"
    >
      {/* Subtle closing ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-12%] bottom-0 h-[440px] w-[440px] rounded-full opacity-28 blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(220,57,42,0.45) 0%, rgba(69,111,199,0.35) 55%, transparent 80%)',
        }}
      />

      <div className="relative mx-auto max-w-[1440px]">
        <div
          className="mb-12 flex items-center justify-between border-b pb-4"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <span className="font-mono-tech text-[11px] tracking-[0.22em] uppercase opacity-70">
            Contacto
          </span>
          <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase opacity-55">
            Proyectos · Colaboraciones · Oportunidades
          </span>
        </div>

        {/* Monumental invitation headline */}
        <div className="max-w-5xl">
          <h2 className="font-display text-[clamp(2.4rem,6.8vw,6.2rem)] leading-[0.92] font-extrabold tracking-tight uppercase">
            ¿Tenés una idea?
            <br />
            <span className="bg-gradient-to-r from-[#f4f2ec] via-[#eae7df] to-[#a5a397] bg-clip-text text-transparent">
              Hagamos algo increíble.
            </span>
          </h2>

          <p className="mt-6 max-w-xl text-base leading-relaxed opacity-75 sm:text-lg">
            Si tenés un proyecto en mente, una propuesta de colaboración o una
            oportunidad laboral, escribime. Siempre estoy abierto a conversar y
            explorar nuevas ideas visuales.
          </p>
        </div>

        {/* Interactive Contact Cards */}
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {CONTACT_LINKS.map((item) => {
            const Icon = ICON_MAP[item.id as keyof typeof ICON_MAP] || Mail
            return (
              <a
                key={item.id}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                data-cursor={item.external ? 'Abrir' : 'Escribir'}
                className="theme-glass group flex flex-col justify-between gap-10 rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-white/35 hover:bg-white/10"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/18 bg-white/6 transition-colors group-hover:bg-[#f4f2ec] group-hover:text-[#141416]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <ArrowUpRight className="h-5 w-5 opacity-55 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100" />
                </div>

                <div>
                  <span className="font-mono-tech block text-[10px] tracking-[0.22em] uppercase opacity-55">
                    {item.label}
                  </span>
                  <span className="font-grotesk mt-2 block break-all text-lg font-medium tracking-tight sm:text-xl">
                    {item.value}
                  </span>
                  <span className="font-mono-tech mt-3 inline-block text-[10px] tracking-[0.14em] uppercase opacity-65 transition-opacity group-hover:opacity-100">
                    {item.action} →
                  </span>
                </div>
              </a>
            )
          })}
        </div>

        {/* Closing signature sign-off */}
        <div className="mt-24 flex flex-col items-center border-t border-white/12 pt-14 text-center">
          <div className="relative w-full max-w-[340px] sm:max-w-[420px]">
            <AnimatedSignature
              variant="white"
              triggerOnView
              playKey={replayKey}
              durationScale={0.9}
              className="mx-auto w-full opacity-92"
            />
            <button
              type="button"
              onClick={() => setReplayKey((k) => k + 1)}
              className="font-mono-tech mx-auto mt-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[9px] tracking-[0.18em] uppercase opacity-45 transition hover:opacity-90"
              aria-label="Volver a firmar"
            >
              <RotateCcw className="h-2.5 w-2.5" />
              <span>Repetir firma</span>
            </button>
          </div>
        </div>

        {/* Minimal footer */}
        <footer className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-[11px] opacity-60 sm:flex-row">
          <span className="font-mono-tech tracking-[0.14em] uppercase">
            © {new Date().getFullYear()} Santiago Ferrucci
          </span>
          <span className="font-mono-tech tracking-[0.14em] uppercase">
            Graphic Design · Branding · Art Direction
          </span>
        </footer>
      </div>
    </section>
  )
}
