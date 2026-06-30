'use client'

import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

type Ripple = { id: number; x: number; y: number }

interface MagneticButtonProps {
  children: React.ReactNode
  href?: string
  variant?: 'primary' | 'ghost'
  showArrow?: boolean
  className?: string
}

export function MagneticButton({
  children,
  href = '#',
  variant = 'primary',
  showArrow = true,
  className,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [ripples, setRipples] = useState<Ripple[]>([])

  function handleMove(e: React.MouseEvent) {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    setPos({ x: x * 0.35, y: y * 0.35 })
  }

  function handleLeave() {
    setPos({ x: 0, y: 0 })
  }

  function handleClick(e: React.MouseEvent) {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const id = Date.now()
    setRipples((r) => [
      ...r,
      { id, x: e.clientX - rect.left, y: e.clientY - rect.top },
    ])
    setTimeout(() => setRipples((r) => r.filter((rp) => rp.id !== id)), 650)
  }

  const isPrimary = variant === 'primary'

  return (
    <motion.a
      ref={ref}
      href={href}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={handleClick}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 200, damping: 14, mass: 0.5 }}
      whileHover={{ scale: 1.03, y: pos.y - 4 }}
      whileTap={{ scale: 0.97 }}
      className={cn(
        'group relative inline-flex items-center gap-2 overflow-hidden rounded-full px-7 py-3.5 text-sm font-semibold tracking-tight transition-shadow duration-300',
        isPrimary
          ? 'bg-foreground text-background shadow-[0_8px_40px_-8px_oklch(0.62_0.24_295/0.7)] hover:shadow-[0_14px_60px_-6px_oklch(0.62_0.24_295/0.95)]'
          : 'glass text-foreground hover:bg-card/70',
        className,
      )}
    >
      {/* violet glow underneath (primary) */}
      {isPrimary && (
        <span className="absolute inset-x-6 -bottom-3 h-6 rounded-full bg-primary/70 blur-xl transition-all duration-300 group-hover:inset-x-2 group-hover:bg-primary" />
      )}

      <span className="relative z-10">{children}</span>
      {showArrow && (
        <ArrowRight className="relative z-10 size-4 transition-transform duration-300 ease-out group-hover:translate-x-1" />
      )}

      {/* ripples */}
      {ripples.map((r) => (
        <motion.span
          key={r.id}
          initial={{ width: 0, height: 0, opacity: 0.5 }}
          animate={{ width: 320, height: 320, opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className={cn(
            'pointer-events-none absolute z-0 -translate-x-1/2 -translate-y-1/2 rounded-full',
            isPrimary ? 'bg-primary/30' : 'bg-foreground/15',
          )}
          style={{ left: r.x, top: r.y }}
        />
      ))}
    </motion.a>
  )
}
