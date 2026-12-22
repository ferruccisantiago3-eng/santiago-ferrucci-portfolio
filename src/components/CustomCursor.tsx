import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

interface CustomCursorProps {
  isLightTheme: boolean
}

export function CustomCursor({ isLightTheme }: CustomCursorProps) {
  const [visible, setVisible] = useState(false)
  const [label, setLabel] = useState<string | null>(null)
  const [isPointerFine, setIsPointerFine] = useState(false)

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 380, damping: 32, mass: 0.35 })
  const sy = useSpring(y, { stiffness: 380, damping: 32, mass: 0.35 })

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduced) return
    setIsPointerFine(true)

    const onMove = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      if (!visible) setVisible(true)

      const target = e.target as HTMLElement | null
      const labelled = target?.closest?.('[data-cursor]') as HTMLElement | null
      setLabel(labelled ? labelled.getAttribute('data-cursor') : null)
    }

    const onLeave = () => setVisible(false)
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [x, y, visible])

  if (!isPointerFine) return null

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[60] flex items-center justify-center rounded-full"
      style={{
        x: sx,
        y: sy,
        translateX: '-50%',
        translateY: '-50%',
        opacity: visible ? 1 : 0,
      }}
      animate={{
        width: label ? 76 : 16,
        height: label ? 76 : 16,
        backgroundColor: label
          ? isLightTheme
            ? 'rgba(27, 25, 23, 0.88)'
            : 'rgba(244, 242, 236, 0.92)'
          : 'transparent',
        borderColor: isLightTheme
          ? 'rgba(27, 25, 23, 0.5)'
          : 'rgba(244, 242, 236, 0.55)',
      }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className="h-full w-full rounded-full border transition-opacity"
        style={{
          borderColor: label
            ? 'transparent'
            : isLightTheme
              ? 'rgba(27, 25, 23, 0.45)'
              : 'rgba(244, 242, 236, 0.5)',
        }}
      />
      {label && (
        <span
          className="font-mono-tech absolute text-[9px] font-medium tracking-[0.14em] uppercase"
          style={{
            color: isLightTheme ? '#f8f7f3' : '#141416',
          }}
        >
          {label}
        </span>
      )}
    </motion.div>
  )
}
