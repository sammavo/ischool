'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Premium animated background:
 * - aurora gradient mesh
 * - animated glowing orbs
 * - floating particles (canvas)
 * - moving light streaks
 * - floating geometric shapes
 * - mouse-reactive lighting + cursor glow
 */
export function AnimatedBackground() {
  const glowRef = useRef<HTMLDivElement>(null)
  const meshRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [reduced, setReduced] = useState(false)

  // cursor glow + mouse-reactive mesh
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setReduced(reduce)
    if (reduce) return

    let raf = 0
    let tx = window.innerWidth / 2
    let ty = window.innerHeight / 2
    let cx = tx
    let cy = ty

    function onMove(e: MouseEvent) {
      tx = e.clientX
      ty = e.clientY
    }

    function loop() {
      cx += (tx - cx) * 0.12
      cy += (ty - cy) * 0.12
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${cx - 300}px, ${cy - 300}px, 0)`
      }
      if (meshRef.current) {
        const px = (cx / window.innerWidth - 0.5) * 40
        const py = (cy / window.innerHeight - 0.5) * 40
        meshRef.current.style.transform = `translate3d(${px}px, ${py}px, 0)`
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    window.addEventListener('mousemove', onMove)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
    }
  }, [])

  // floating particles
  useEffect(() => {
    if (reduced) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let w = (canvas.width = window.innerWidth)
    let h = (canvas.height = window.innerHeight)
    let raf = 0

    const count = Math.min(70, Math.floor(window.innerWidth / 22))
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.8 + 0.4,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      a: Math.random() * 0.5 + 0.2,
    }))

    function resize() {
      w = canvas!.width = window.innerWidth
      h = canvas!.height = window.innerHeight
    }

    function draw() {
      ctx!.clearRect(0, 0, w, h)
      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0) p.x = w
        if (p.x > w) p.x = 0
        if (p.y < 0) p.y = h
        if (p.y > h) p.y = 0
        ctx!.beginPath()
        ctx!.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx!.fillStyle = `rgba(180, 160, 255, ${p.a})`
        ctx!.fill()
      }
      raf = requestAnimationFrame(draw)
    }
    draw()
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [reduced])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* base wash */}
      <div className="absolute inset-0 bg-background" />

      {/* aurora gradient mesh */}
      <div ref={meshRef} className="absolute inset-0">
        <div className="animate-aurora absolute -top-1/3 -left-1/4 h-[70vh] w-[70vh] rounded-full bg-[radial-gradient(circle,oklch(0.62_0.24_295/0.45),transparent_60%)] blur-3xl" />
        <div
          className="animate-aurora absolute top-1/4 right-0 h-[60vh] w-[60vh] rounded-full bg-[radial-gradient(circle,oklch(0.66_0.17_240/0.4),transparent_60%)] blur-3xl"
          style={{ animationDelay: '-7s' }}
        />
        <div
          className="animate-aurora absolute bottom-0 left-1/3 h-[55vh] w-[55vh] rounded-full bg-[radial-gradient(circle,oklch(0.55_0.2_320/0.35),transparent_60%)] blur-3xl"
          style={{ animationDelay: '-14s' }}
        />
      </div>

      {/* glowing floating orbs */}
      <div className="animate-orb absolute left-[12%] top-[20%] h-40 w-40 rounded-full bg-primary/20 blur-2xl" />
      <div
        className="animate-orb absolute right-[15%] bottom-[18%] h-56 w-56 rounded-full bg-accent/20 blur-2xl"
        style={{ animationDelay: '-5s' }}
      />

      {/* particles */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* moving light streaks */}
      <div className="absolute inset-0">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="absolute h-px w-1/3 bg-gradient-to-r from-transparent via-primary/70 to-transparent"
            style={{
              top: `${20 + i * 28}%`,
              left: 0,
              animation: `streak-move ${9 + i * 3}s linear infinite`,
              animationDelay: `${i * 2.5}s`,
            }}
          />
        ))}
      </div>

      {/* floating geometric shapes */}
      <div
        className="absolute left-[80%] top-[15%] h-16 w-16 rounded-xl border border-primary/30"
        style={{ animation: 'shape-spin 26s linear infinite' }}
      />
      <div
        className="absolute left-[8%] top-[65%] h-12 w-12 rotate-45 border border-accent/30"
        style={{ animation: 'shape-spin 34s linear infinite reverse' }}
      />

      {/* fine grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {/* cursor glow */}
      {!reduced && (
        <div
          ref={glowRef}
          className="absolute h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,oklch(0.62_0.24_295/0.12),transparent_60%)] blur-2xl will-change-transform"
        />
      )}

      {/* vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,oklch(0.12_0.02_280/0.7))]" />
    </div>
  )
}
