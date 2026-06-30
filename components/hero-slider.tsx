'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Sparkles, ShieldCheck, Cloud } from 'lucide-react'
import { MagneticButton } from './magnetic-button'

type Slide = {
  eyebrow: string
  title: string[]
  highlight: string
  subtitle: string
  image: string
  icon: React.ComponentType<{ className?: string }>
  stat: { value: string; label: string }
}

const slides: Slide[] = [
  {
    eyebrow: 'The Bold & Impactful Vibe',
    title: ['From Pixels', 'to Dashboard'],
    highlight: 'Your Digital Future',
    subtitle:
      'We engineer high-performance web applications and custom data dashboards designed to streamline your operations, backed by premium I.T. consultancy and expert-led training to keep your team ahead',
    image: '/images/hero-ai-dashboard.png',
    icon: Sparkles,
    stat: { value: '4.2x', label: 'avg. productivity lift' },
  },
  {
    eyebrow: 'The Solution & Client-Focused Vibe',
    title: ['Building', 'High-Performance'],
    highlight: 'Digital Solutions',
    subtitle:
      'From sleek corporate websites and secure web applications to specialized corporate I.T. training, we deliver the modern digital infrastructure and technical skills your organization needs to scale.',
    image: '/images/hero-cloud.png',
    icon: Cloud,
    stat: { value: '99.99%', label: 'measured uptime' },
  },
  {
    eyebrow: 'The Sleek & Modern Vibe',
    title: ['Design. Develop.', 'Deploy.'],
    highlight: 'Empower.',
    subtitle:
      'Full-stack development meets professional I.T. enablement. We build stunning web platforms, deploy intelligent data dashboards, and provide the technical training required to drive digital transformation.',
    image: '/images/hero-engineers.png',
    icon: ShieldCheck,
    stat: { value: '300+', label: 'products shipped' },
  },
]

const AUTOPLAY = 5000

export function HeroSlider() {
  const [[index, dir], setState] = useState<[number, number]>([0, 0])
  const [paused, setPaused] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const slide = slides[index]

  const paginate = useCallback((d: number) => {
    setState(([i]) => [(i + d + slides.length) % slides.length, d])
  }, [])

  const goTo = useCallback(
    (i: number) => setState(([cur]) => [i, i > cur ? 1 : -1]),
    [],
  )

  useEffect(() => {
    if (paused) return
    timer.current = setTimeout(() => paginate(1), AUTOPLAY)
    return () => {
      if (timer.current) clearTimeout(timer.current)
    }
  }, [index, paused, paginate])

  const SlideIcon = slide.icon

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 lg:grid-cols-2 lg:gap-12">
        {/* ---------- Text column ---------- */}
        <div className="relative z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={`eyebrow-${index}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.5 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-foreground/80"
            >
              <SlideIcon className="size-3.5 text-primary" />
              {slide.eyebrow}
            </motion.div>
          </AnimatePresence>

          {/* letter-by-letter masked title */}
          <h1 className="text-pretty text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            <AnimatePresence mode="wait">
              <motion.span key={`title-${index}`} className="block">
                {slide.title.map((line, li) => (
                  <span key={li} className="block overflow-hidden">
                    <motion.span
                      className="inline-block"
                      initial="hidden"
                      animate="show"
                      exit="exit"
                      variants={{
                        show: { transition: { staggerChildren: 0.03, delayChildren: li * 0.08 } },
                      }}
                    >
                      {line.split('').map((ch, ci) => (
                        <motion.span
                          key={ci}
                          className="inline-block"
                          variants={{
                            hidden: { y: '110%' },
                            show: {
                              y: 0,
                              transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                            },
                            exit: { y: '-110%', transition: { duration: 0.3 } },
                          }}
                        >
                          {ch === ' ' ? '\u00A0' : ch}
                        </motion.span>
                      ))}
                    </motion.span>
                  </span>
                ))}
                <span className="block overflow-hidden">
                  <motion.span
                    key={`hl-${index}`}
                    className="inline-block bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent text-glow"
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {slide.highlight}
                  </motion.span>
                </span>
              </motion.span>
            </AnimatePresence>
          </h1>

          <AnimatePresence mode="wait">
            <motion.p
              key={`sub-${index}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              {slide.subtitle}
            </motion.p>
          </AnimatePresence>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <MagneticButton href="#contact">Start your project</MagneticButton>
            <MagneticButton href="#work" variant="ghost" showArrow={false}>
              View our work
            </MagneticButton>
          </motion.div>

          {/* dots */}
          <div className="mt-10 flex items-center gap-3">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                aria-label={`Go to slide ${i + 1}`}
                className="group relative h-1.5 overflow-hidden rounded-full bg-foreground/15"
                style={{ width: i === index ? 44 : 18 }}
              >
                {i === index && !paused && (
                  <motion.span
                    key={index}
                    className="absolute inset-0 origin-left rounded-full bg-primary"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: AUTOPLAY / 1000, ease: 'linear' }}
                  />
                )}
                {(i !== index || paused) && (
                  <span
                    className={
                      i === index
                        ? 'absolute inset-0 rounded-full bg-primary'
                        : 'absolute inset-0 rounded-full bg-transparent'
                    }
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* ---------- Image column (draggable / swipeable) ---------- */}
        <div className="relative h-[360px] sm:h-[460px] lg:h-[560px]">
          <AnimatePresence custom={dir} mode="popLayout">
            <motion.div
              key={index}
              custom={dir}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(_, info) => {
                if (info.offset.x < -80 || info.velocity.x < -400) paginate(1)
                else if (info.offset.x > 80 || info.velocity.x > 400) paginate(-1)
              }}
              initial={(d: number) => ({ opacity: 0, x: d > 0 ? 80 : -80, scale: 0.92 })}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={(d: number) => ({ opacity: 0, x: d > 0 ? -60 : 60, scale: 0.95 })}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 cursor-grab overflow-hidden rounded-3xl active:cursor-grabbing"
            >
              {/* zoom-in reveal image */}
              <motion.img
                src={slide.image || '/placeholder.svg'}
                alt={slide.eyebrow}
                loading="lazy"
                draggable={false}
                initial={{ scale: 1.18 }}
                animate={{ scale: 1 }}
                transition={{ duration: 6, ease: 'linear' }}
                className="h-full w-full object-cover"
              />
              {/* glass gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-background/20 to-transparent" />
              <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/10" />

              {/* floating glass stat card (parallax) */}
              <motion.div
                key={`stat-${index}`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.35 }}
                className="absolute bottom-5 left-5 rounded-2xl glass px-5 py-4"
              >
                <div className="text-2xl font-semibold tracking-tight text-foreground">
                  {slide.stat.value}
                </div>
                <div className="text-xs text-muted-foreground">
                  {slide.stat.label}
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* decorative floating glow */}
          <div className="animate-orb absolute -right-6 -top-6 -z-10 h-32 w-32 rounded-full bg-accent/30 blur-2xl" />
        </div>
      </div>
    </section>
  )
}
