'use client'

import { ArrowUpRight } from 'lucide-react'
import { Reveal } from './reveal'
import { cn } from '@/lib/utils'

const projects = [
  {
    title: 'Helios Analytics',
    tag: 'SaaS Platform',
    image: '/images/work-saas.png',
    span: 'lg:col-span-2',
  },
  {
    title: 'Orbit Banking',
    tag: 'Fintech Mobile',
    image: '/images/work-mobile.png',
    span: '',
  },
  {
    title: 'Cortex Assistant',
    tag: 'AI Product',
    image: '/images/work-ai.png',
    span: '',
  },
  {
    title: 'Sentinel SOC',
    tag: 'Security Ops',
    image: '/images/work-security.png',
    span: 'lg:col-span-2',
  },
]

export function Portfolio() {
  return (
    <section id="work" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Reveal>
              <p className="mb-3 text-sm font-medium text-primary">
                Selected work
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="max-w-xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
                Products that move the needle
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-sm text-pretty leading-relaxed text-muted-foreground">
              A glimpse at platforms we&apos;ve engineered for category-defining
              teams across the globe.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal
              key={p.title}
              direction={i % 2 === 0 ? 'left' : 'right'}
              delay={(i % 2) * 0.08}
              className={cn(p.span)}
            >
              <a
                href="#work"
                className="group relative block h-72 overflow-hidden rounded-2xl glass lg:h-80"
              >
                <img
                  src={p.image || '/placeholder.svg'}
                  alt={p.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                {/* glass reflection sweep */}
                <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
                  <div className="translate-y-1 transition-transform duration-300 group-hover:translate-y-0">
                    <span className="text-xs font-medium text-primary">
                      {p.tag}
                    </span>
                    <h3 className="mt-1 text-xl font-semibold tracking-tight">
                      {p.title}
                    </h3>
                  </div>
                  <span className="flex size-11 items-center justify-center rounded-full bg-foreground text-background opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:shadow-[0_0_24px_-2px_oklch(0.62_0.24_295/0.9)]">
                    <ArrowUpRight className="size-5" />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
