import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Search,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'
import type { ProjectAsset, ProjectData } from '../data/projects'

interface ProjectLightboxProps {
  project: ProjectData | null
  initialAsset?: ProjectAsset
  onClose: () => void
}

const CATEGORIES = [
  { id: 'all', label: 'Todas' },
  { id: 'identidad', label: 'Identidad' },
  { id: 'packaging', label: 'Packaging' },
  { id: 'aplicacion', label: 'Aplicación' },
  { id: 'editorial', label: 'Editorial' },
  { id: 'sistema', label: 'Sistema' },
]

export function ProjectLightbox({
  project,
  initialAsset,
  onClose,
}: ProjectLightboxProps) {
  const [filter, setFilter] = useState<string>('all')
  const [activeId, setActiveId] = useState<string>('')
  const [zoom, setZoom] = useState<number>(1)
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 })
  const [dragging, setDragging] = useState(false)
  const [loupe, setLoupe] = useState(false)
  const [loupePos, setLoupePos] = useState({ x: 50, y: 50 })

  const dragStart = useRef<{ x: number; y: number; px: number; py: number } | null>(null)
  const stageRef = useRef<HTMLDivElement>(null)

  const filteredAssets = useMemo(() => {
    if (!project) return []
    if (filter === 'all') return project.assets
    return project.assets.filter((a) => a.category === filter)
  }, [project, filter])

  const availableCategories = useMemo(() => {
    if (!project) return []
    const used = new Set(project.assets.map((a) => a.category))
    return CATEGORIES.filter((c) => c.id === 'all' || used.has(c.id as ProjectAsset['category']))
  }, [project])

  useEffect(() => {
    if (!project) return
    setFilter('all')
    setActiveId(initialAsset?.id || project.assets[0]?.id || '')
    setZoom(1)
    setPan({ x: 0, y: 0 })
    setLoupe(false)
  }, [project, initialAsset])

  useEffect(() => {
    if (!filteredAssets.length) return
    if (!filteredAssets.some((a) => a.id === activeId)) {
      setActiveId(filteredAssets[0].id)
    }
  }, [filteredAssets, activeId])

  const activeIndex = filteredAssets.findIndex((a) => a.id === activeId)
  const currentAsset = filteredAssets[activeIndex >= 0 ? activeIndex : 0]

  const resetView = () => {
    setZoom(1)
    setPan({ x: 0, y: 0 })
  }

  const stepAsset = (delta: number) => {
    if (!filteredAssets.length) return
    const next = (activeIndex + delta + filteredAssets.length) % filteredAssets.length
    setActiveId(filteredAssets[next].id)
    resetView()
  }

  useEffect(() => {
    if (!project) return
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') stepAsset(1)
      if (e.key === 'ArrowLeft') stepAsset(-1)
      if (e.key === '+' || e.key === '=') setZoom((z) => Math.min(3, +(z + 0.35).toFixed(2)))
      if (e.key === '-') setZoom((z) => Math.max(1, +(z - 0.35).toFixed(2)))
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  })

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (zoom <= 1) return
    setDragging(true)
    e.currentTarget.setPointerCapture(e.pointerId)
    dragStart.current = { x: e.clientX, y: e.clientY, px: pan.x, py: pan.y }
  }

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect()
    if (rect) {
      setLoupePos({
        x: Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100)),
        y: Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100)),
      })
    }
    if (!dragging || !dragStart.current) return
    const dx = e.clientX - dragStart.current.x
    const dy = e.clientY - dragStart.current.y
    setPan({ x: dragStart.current.px + dx, y: dragStart.current.py + dy })
  }

  const onPointerUp = () => {
    setDragging(false)
    dragStart.current = null
  }

  const onWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (!e.ctrlKey && !e.metaKey && zoom === 1 && e.deltaY > 0) return
    e.preventDefault()
    const next = Math.max(1, Math.min(3, zoom + (e.deltaY < 0 ? 0.2 : -0.2)))
    setZoom(+next.toFixed(2))
    if (next <= 1) setPan({ x: 0, y: 0 })
  }

  return (
    <AnimatePresence>
      {project && currentAsset && (
        <motion.div
          key="lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          role="dialog"
          aria-modal="true"
          aria-label={`Galería de ${project.name}`}
          className="fixed inset-0 z-50 flex flex-col bg-[#0e0e11]/95 text-[#f4f2ec] backdrop-blur-2xl"
        >
          {/* Top toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 px-4 py-3.5 sm:px-7">
            <div className="flex items-center gap-3">
              <span className="font-mono-tech text-[11px] tracking-[0.18em] opacity-55">
                {project.number}
              </span>
              <h3 className="font-display text-lg font-bold tracking-wide uppercase">
                {project.name}
              </h3>
              <span className="font-mono-tech hidden text-[10px] tracking-[0.14em] uppercase opacity-50 sm:inline">
                {activeIndex + 1} / {filteredAssets.length}
              </span>
            </div>

            {/* Category filter chips */}
            <div className="no-scrollbar flex max-w-full items-center gap-1.5 overflow-x-auto">
              {availableCategories.map((c) => {
                const active = filter === c.id
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      setFilter(c.id)
                      resetView()
                    }}
                    className={`font-mono-tech whitespace-nowrap rounded-full px-3 py-1 text-[10px] tracking-[0.12em] uppercase transition ${
                      active
                        ? 'bg-[#f4f2ec] text-[#141416]'
                        : 'border border-white/15 opacity-70 hover:opacity-100'
                    }`}
                  >
                    {c.label}
                  </button>
                )
              })}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 transition hover:bg-white hover:text-[#141416]"
              aria-label="Cerrar inspector"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Interactive Stage */}
          <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden p-4 sm:p-8">
            <div
              ref={stageRef}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              onWheel={onWheel}
              className={`relative flex max-h-full max-w-full items-center justify-center overflow-hidden rounded-2xl border border-white/12 bg-black/35 ${
                zoom > 1 ? (dragging ? 'cursor-grabbing' : 'cursor-grab') : loupe ? 'cursor-crosshair' : ''
              }`}
              style={{ touchAction: zoom > 1 ? 'none' : 'pan-y' }}
            >
              <motion.img
                key={currentAsset.id}
                src={currentAsset.src}
                alt={currentAsset.title}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{
                  opacity: 1,
                  scale: zoom,
                  x: pan.x,
                  y: pan.y,
                }}
                transition={{
                  opacity: { duration: 0.25 },
                  scale: { type: 'spring', stiffness: 260, damping: 28 },
                  x: { duration: dragging ? 0 : 0.18 },
                  y: { duration: dragging ? 0 : 0.18 },
                }}
                draggable={false}
                className="max-h-[62vh] w-auto max-w-full select-none object-contain sm:max-h-[66vh]"
              />

              {/* Hover macro loupe lens */}
              {loupe && zoom === 1 && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 overflow-hidden"
                  style={{
                    backgroundImage: `url(${currentAsset.src})`,
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: '230%',
                    backgroundPosition: `${loupePos.x}% ${loupePos.y}%`,
                    clipPath: `circle(96px at ${loupePos.x}% ${loupePos.y}%)`,
                  }}
                >
                  <div
                    className="absolute h-[192px] w-[192px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/75 shadow-[0_0_40px_rgba(0,0,0,0.6)]"
                    style={{ left: `${loupePos.x}%`, top: `${loupePos.y}%` }}
                  />
                </div>
              )}
            </div>

            {/* Prev / Next arrows */}
            {filteredAssets.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => stepAsset(-1)}
                  className="absolute top-1/2 left-3 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/18 bg-black/45 backdrop-blur-md transition hover:bg-white hover:text-[#141416] sm:left-6"
                  aria-label="Pieza anterior"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => stepAsset(1)}
                  className="absolute top-1/2 right-3 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/18 bg-black/45 backdrop-blur-md transition hover:bg-white hover:text-[#141416] sm:right-6"
                  aria-label="Siguiente pieza"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            {/* Floating inspector zoom controls */}
            <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full border border-white/18 bg-black/55 p-1 backdrop-blur-md">
              <button
                type="button"
                onClick={() => {
                  const next = Math.max(1, +(zoom - 0.35).toFixed(2))
                  setZoom(next)
                  if (next === 1) setPan({ x: 0, y: 0 })
                }}
                className="flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-white/15"
                aria-label="Alejar"
              >
                <ZoomOut className="h-3.5 w-3.5" />
              </button>
              <span className="font-mono-tech min-w-[44px] text-center text-[10px]">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() => {
                  setLoupe(false)
                  setZoom((z) => Math.min(3, +(z + 0.35).toFixed(2)))
                }}
                className="flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-white/15"
                aria-label="Acercar"
              >
                <ZoomIn className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  resetView()
                  setLoupe((l) => !l)
                }}
                className={`flex h-8 items-center gap-1.5 rounded-full px-3 text-[10px] tracking-[0.12em] uppercase transition ${
                  loupe ? 'bg-white text-[#141416]' : 'hover:bg-white/15'
                }`}
                aria-label="Activar lupa de detalle"
              >
                <Search className="h-3 w-3" />
                <span className="hidden sm:inline">Lupa</span>
              </button>
              {zoom > 1 && (
                <button
                  type="button"
                  onClick={resetView}
                  className="flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-white/15"
                  aria-label="Restablecer zoom"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Caption + Thumbnail strip */}
          <div className="border-t border-white/12 bg-black/35 px-4 py-3.5 sm:px-7">
            <div className="mx-auto flex max-w-[1440px] flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div className="min-w-0 max-w-xl">
                <p className="font-grotesk truncate text-sm font-medium">
                  {currentAsset.title}
                </p>
                <p className="text-xs leading-relaxed opacity-65">
                  {currentAsset.caption}
                </p>
              </div>

              <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-0.5">
                {filteredAssets.map((a) => {
                  const selected = a.id === currentAsset.id
                  return (
                    <button
                      key={a.id}
                      type="button"
                      onClick={() => {
                        setActiveId(a.id)
                        resetView()
                      }}
                      className={`relative h-12 w-16 shrink-0 overflow-hidden rounded-lg border transition ${
                        selected
                          ? 'scale-105 border-white opacity-100'
                          : 'border-white/15 opacity-50 hover:opacity-85'
                      }`}
                      aria-label={`Ver ${a.title}`}
                    >
                      <img
                        src={a.src}
                        alt=""
                        loading="lazy"
                        className="h-full w-full bg-[#171717] object-contain"
                      />
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
