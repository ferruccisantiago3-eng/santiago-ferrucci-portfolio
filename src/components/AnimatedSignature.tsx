import { useEffect, useId, useRef, useState } from 'react'
import gsap from 'gsap'

interface AnimatedSignatureProps {
  variant?: 'white' | 'black'
  className?: string
  playKey?: number
  triggerOnView?: boolean
  durationScale?: number
  onComplete?: () => void
}

/**
 * Animates Santiago Ferrucci's EXACT original signature PNG using a calligraphic
 * SVG mask reveal that traces the authentic stroke order:
 * 1. Flowing 'S' top hook -> belly -> upward diagonal tip
 * 2. Razor diagonal return slash to far left
 * 3. Sweeping horizontal baseline stroke across the signature
 * 4. Calligraphic 'F'
 * 5. Flowing cursive 'errucci' + dot over 'i'
 */
export function AnimatedSignature({
  variant = 'white',
  className = '',
  playKey = 0,
  triggerOnView = false,
  durationScale = 1,
  onComplete,
}: AnimatedSignatureProps) {
  const uid = useId().replace(/:/g, '')
  const svgRef = useRef<SVGSVGElement>(null)
  const [inView, setInView] = useState(!triggerOnView)

  useEffect(() => {
    if (!triggerOnView) return
    const el = svgRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.35 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [triggerOnView])

  useEffect(() => {
    if (!inView || !svgRef.current) return
    const svg = svgRef.current
    const paths = Array.from(svg.querySelectorAll<SVGPathElement>('[data-stroke]'))
    const finalFill = svg.querySelector<SVGRectElement>('[data-final-fill]')
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    paths.forEach((p) => {
      const len = p.getTotalLength()
      p.style.strokeDasharray = `${len}`
      p.style.strokeDashoffset = prefersReduced ? '0' : `${len}`
    })
    if (finalFill) {
      finalFill.style.opacity = prefersReduced ? '1' : '0'
    }

    if (prefersReduced) {
      onComplete?.()
      return
    }

    const tl = gsap.timeline({
      onComplete: () => onComplete?.(),
    })

    // Exact natural handwriting cadence matching the real signature PNG (511 x 218)
    const timings: Record<string, { dur: number; offset: number | string; ease: string }> = {
      sLoop: { dur: 1.02 * durationScale, offset: 0.1, ease: 'power2.inOut' },
      sSlash: { dur: 0.4 * durationScale, offset: '-=0.05', ease: 'power2.out' },
      baseline: { dur: 0.44 * durationScale, offset: '-=0.04', ease: 'power3.out' },
      fCap: { dur: 0.2 * durationScale, offset: '+=0.02', ease: 'power2.out' },
      fStem: { dur: 0.16 * durationScale, offset: '-=0.06', ease: 'power2.out' },
      fBar: { dur: 0.14 * durationScale, offset: '-=0.04', ease: 'power2.out' },
      cursive: { dur: 0.64 * durationScale, offset: '-=0.02', ease: 'power1.inOut' },
      dot: { dur: 0.1 * durationScale, offset: '-=0.04', ease: 'power2.out' },
    }

    paths.forEach((p) => {
      const key = p.getAttribute('data-stroke') || ''
      const t = timings[key]
      if (!t) return
      tl.to(
        p,
        {
          strokeDashoffset: 0,
          duration: t.dur,
          ease: t.ease,
        },
        t.offset
      )
    })

    // Reveal 100% of original PNG pixels cleanly at completion to eliminate any mask edge artifacts
    if (finalFill) {
      tl.to(
        finalFill,
        {
          opacity: 1,
          duration: 0.22,
          ease: 'power1.out',
        },
        '-=0.04'
      )
    }

    return () => {
      tl.kill()
    }
  }, [inView, playKey, durationScale, onComplete])

  const src =
    variant === 'white'
      ? '/assets/signature/signature-white.png'
      : '/assets/signature/signature-black.png'

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 511 218"
      className={`block select-none overflow-visible ${className}`}
      role="img"
      aria-label="Firma personal de Santiago Ferrucci"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <mask
          id={`sig-mask-${uid}`}
          maskUnits="userSpaceOnUse"
          x="-12"
          y="-12"
          width="535"
          height="242"
        >
          <rect x="-12" y="-12" width="535" height="242" fill="black" />
          {/* 1a. Flowing 'S' top curve -> right belly -> bottom loop -> diagonal up-right apex */}
          <path
            data-stroke="sLoop"
            d="M224 10 C158 20 144 40 166 48 C196 58 240 67 259 94 C279 124 265 190 222 208 C176 227 135 204 148 164 C162 120 215 76 336 4"
            fill="none"
            stroke="white"
            strokeWidth="18"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* 1b. Return diagonal slash from apex down-left to far left tip */}
          <path
            data-stroke="sSlash"
            d="M336 4 C236 43 114 90 2 131"
            fill="none"
            stroke="white"
            strokeWidth="16"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* 1c. Sweeping horizontal signature baseline */}
          <path
            data-stroke="baseline"
            d="M2 131 C160 118 355 104 510 98"
            fill="none"
            stroke="white"
            strokeWidth="16"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* 2. Calligraphic capital 'F' */}
          <path
            data-stroke="fCap"
            d="M298 69 C313 60 338 56 351 61"
            fill="none"
            stroke="white"
            strokeWidth="15"
            strokeLinecap="round"
          />
          <path
            data-stroke="fStem"
            d="M306 67 C305 81 301 94 297 104"
            fill="none"
            stroke="white"
            strokeWidth="15"
            strokeLinecap="round"
          />
          <path
            data-stroke="fBar"
            d="M300 86 L325 79"
            fill="none"
            stroke="white"
            strokeWidth="14"
            strokeLinecap="round"
          />
          {/* 3. Cursive 'errucci' smooth left-to-right band */}
          <path
            data-stroke="cursive"
            d="M322 86 L496 80"
            fill="none"
            stroke="white"
            strokeWidth="44"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* 4. Dot over 'i' */}
          <path
            data-stroke="dot"
            d="M487 65 L491 65"
            fill="none"
            stroke="white"
            strokeWidth="16"
            strokeLinecap="round"
          />
          {/* 5. Clean full-canvas fill fade ensures 100% original pixels with zero specks */}
          <rect
            data-final-fill
            x="-12"
            y="-12"
            width="535"
            height="242"
            fill="white"
            opacity="0"
          />
        </mask>
      </defs>

      {/* 100% authentic original signature image pixels */}
      <image
        href={src}
        x="0"
        y="0"
        width="511"
        height="218"
        mask={`url(#sig-mask-${uid})`}
        preserveAspectRatio="xMidYMid meet"
      />
    </svg>
  )
}
