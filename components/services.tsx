'use client'

import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Computer,
  Brain,
  TrendingUp,
  Code2,
  Monitor,
  LineChart,
  Plane,
  Settings,
  Smartphone,
  Briefcase,
} from 'lucide-react'
import { Reveal } from './reveal'
import { cn } from '@/lib/utils'

const services = [
  {
    icon: Computer,
    title: 'Web Applications',
    desc: 'Tailor-made web applications engineered for scalability, fluid performance, and seamless user experiences from day one.',
  },
  {
    icon: TrendingUp,
    title: 'Data & Analytics Dashboards',
    desc: 'Transforming raw operational data into interactive, real-time visual dashboards that drive decisive corporate insights.',
  },
  {
    icon: Monitor,
    title: 'Website Redesign',
    desc: 'High-converting, modern corporate websites designed with striking visuals to anchor your brands digital presence.',
  },
  {
    icon: Plane,
    title: 'Drone Technology Training',
    desc: 'Hands-on training in drone piloting, data acquisition, and spatial awareness to build high-demand future tech skills.',
  },
  {
    icon: Settings,
    title: 'Administrative I.T. Training',
    desc: 'Equipping institutions with optimal digital workflows, security protocols, and strategic consultancy for seamless digital transformation.',
  },
  {
    icon: Briefcase,
    title: 'Office Productivity Programmes',
    desc: 'Advanced masterclasses in core corporate ecosystems like Microsoft Office to boost daily team efficiency and reporting precision.',
  },
]

function TiltCard({
  service,
  delay,
}: {
  service: (typeof services)[number]
  delay: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [t, setT] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 })
  const Icon = service.icon

  function onMove(e: React.MouseEvent) {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    setT({
      rx: (py - 0.5) * -10,
      ry: (px - 0.5) * 10,
      gx: px * 100,
      gy: py * 100,
    })
  }

  return (
    <Reveal direction="up" delay={delay}>
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={() => setT({ rx: 0, ry: 0, gx: 50, gy: 50 })}
        animate={{ rotateX: t.rx, rotateY: t.ry }}
        transition={{ type: 'spring', stiffness: 150, damping: 15 }}
        style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
        className="group relative h-full overflow-hidden rounded-2xl glass p-6 transition-shadow duration-300 hover:shadow-[0_20px_60px_-20px_oklch(0.62_0.24_295/0.6)]"
      >
        {/* hover spotlight */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(400px circle at ${t.gx}% ${t.gy}%, oklch(0.62 0.24 295 / 0.18), transparent 45%)`,
          }}
        />
        {/* animated border glow */}
        <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 ring-1 ring-inset ring-primary/40 transition-opacity duration-300 group-hover:opacity-100" />

        <div
          className={cn(
            'animate-icon-float mb-5 inline-flex size-12 items-center justify-center rounded-xl bg-primary/15 text-primary transition-all duration-300 group-hover:rotate-6 group-hover:bg-primary group-hover:text-primary-foreground group-hover:shadow-[0_0_24px_-2px_oklch(0.62_0.24_295/0.9)]',
          )}
        >
          <Icon className="size-6" />
        </div>
        <h3 className="text-lg font-semibold tracking-tight">{service.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {service.desc}
        </p>
      </motion.div>
    </Reveal>
  )
}

export function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4">
        <Reveal>
          <p className="mb-3 text-sm font-medium text-primary">
            What we do
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            Your end-to-end partner for digital building and workforce enablement
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-4 max-w-xl text-pretty leading-relaxed text-muted-foreground">
            One unified team bridging advanced web engineering with professional tech capacity building so your enterprise runs smarter, your data tells a story, and your team leads the future.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <TiltCard key={s.title} service={s} delay={(i % 3) * 0.08} />
          ))}
        </div>
      </div>
    </section>
  )
}
