import { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Maximize2 } from 'lucide-react'
import type { ProjectAsset } from '../data/projects'

interface InteractiveArtworkProps {
  asset: ProjectAsset
  className?: string
  aspectClassName?: string
  tiltIntensity?: number
  priority?: boolean
  showCaption?: boolean
  cursorLabel?: string
  objectFit?: 'cover' | 'contain'
  paddingClass?: string
  onInspect: (asset: ProjectAsset) => void
}

/**
 * Tactile interactive image frame with honest CSS perspective tilt,
 * specular cursor sheen, and click-to-inspect lightbox zoom.
 * Never fakes flat photography as a 3D GLB model.
 */
export function InteractiveArtwork({
  asset,
  className = '',
  aspectClassName = '',
  tiltIntensity = 5.5,
  priority = false,
  showCaption = true,
  cursorLabel = 'Explorar',
  objectFit = 'contain',
  paddingClass = '',
  onInspect,
}: InteractiveArtworkProps) {
  const ref = useRef<HTMLButtonElement>(null)
  const [hovered, setHovered] = useState(false)

  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)

  const springConfig = { stiffness: 190, damping: 24, mass: 0.55 }
  const sx = useSpring(px, springConfig)
  const sy = useSpring(py, springConfig)

  const rotateY = useTransform(sx, [0, 1], [-tiltIntensity, tiltIntensity])
  const rotateX = useTransform(sy, [0, 1], [tiltIntensity, -tiltIntensity])
  const sheenX = useTransform(sx, [0, 1], ['15%', '85%'])
  const sheenY = useTransform(sy, [0, 1], ['15%', '85%'])

  const handleMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== 'mouse') return
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    px.set((e.clientX - rect.left) / rect.width)
    py.set((e.clientY - rect.top) / rect.height)
  }

  const handleLeave = () => {
    setHovered(false)
    px.set(0.5)
    py.set(0.5)
  }

  return (
    <motion.div
      className={`group relative ${className}`}
      style={{ perspective: 1100 }}
    >
      <motion.button
        ref={ref}
        type="button"
        onClick={() => onInspect(asset)}
        onPointerEnter={() => setHovered(true)}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        data-cursor={cursorLabel}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        whileTap={{ scale: 0.985 }}
        className={`artwork-frame block w-full cursor-pointer rounded-2xl text-left shadow-[0_24px_70px_-28px_rgba(0,0,0,0.45)] focus:outline-none ${paddingClass}`}
        aria-label={`Inspeccionar ${asset.title}`}
      >
        <div
          className={`relative w-full overflow-hidden rounded-[15px] ${aspectClassName}`}
          style={!aspectClassName ? { aspectRatio: asset.aspect } : undefined}
        >
          <img
            src={asset.src}
            alt={`${asset.title} — ${asset.caption}`}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            draggable={false}
            className={`h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.035] ${
              objectFit === 'contain' ? 'object-contain' : 'object-cover'
            }`}
          />

          {/* Subtle pointer-reactive studio sheen */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-500"
            style={{
              opacity: hovered ? 1 : 0,
              background: useTransform(
                [sheenX, sheenY],
                ([x, y]) =>
                  `radial-gradient(circle 340px at ${x} ${y}, rgba(255,255,255,0.20), transparent 65%)`
              ),
              mixBlendMode: 'soft-light',
            }}
          />

          {/* Corner inspect chip */}
          <div
            className="pointer-events-none absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
            aria-hidden="true"
          >
            <Maximize2 className="h-3.5 w-3.5" />
          </div>
        </div>
      </motion.button>

      {showCaption && (
        <div className="mt-3 flex items-baseline justify-between gap-4 px-1">
          <span className="font-grotesk text-[13px] font-medium tracking-tight opacity-90">
            {asset.title}
          </span>
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] opacity-55">
            {asset.category}
          </span>
        </div>
      )}
    </motion.div>
  )
}
