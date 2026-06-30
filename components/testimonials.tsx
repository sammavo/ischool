'use client'

import { Star } from 'lucide-react'
import { Reveal } from './reveal'

const testimonials = [
  {
    quote:
      'Nebula shipped our AI platform in a quarter — what our internal team scoped at a full year. The reliability has been flawless.',
    name: 'Elena Rivera',
    role: 'CTO, Helios',
    avatar: '/images/avatar-1.png',
  },
  {
    quote:
      'The most senior engineering partner we have ever worked with. They treat our uptime like it is their own.',
    name: 'Marcus Chen',
    role: 'VP Engineering, Orbit',
    avatar: '/images/avatar-2.png',
  },
  {
    quote:
      'Beautiful product, bulletproof infrastructure, and a team that genuinely cares about outcomes. A rare combination.',
    name: 'Aisha Patel',
    role: 'Head of Product, Cortex',
    avatar: '/images/avatar-3.png',
  },
  {
    quote:
      'They turned a messy data problem into a real-time analytics engine our whole company now runs on.',
    name: 'David Okafor',
    role: 'COO, Sentinel',
    avatar: '/images/avatar-1.png',
  },
  {
    quote:
      'From discovery to launch, every milestone landed early. Our board was genuinely impressed.',
    name: 'Sofia Lindqvist',
    role: 'CEO, Northwind',
    avatar: '/images/avatar-3.png',
  },
]

function Card({ t }: { t: (typeof testimonials)[number] }) {
  return (
    <figure className="flex w-[340px] shrink-0 flex-col gap-4 rounded-2xl glass p-6 transition-transform duration-300 hover:-translate-y-1 sm:w-[400px]">
      <div className="flex gap-0.5 text-primary">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="size-4 fill-current" />
        ))}
      </div>
      <blockquote className="text-pretty text-sm leading-relaxed text-foreground/90">
        “{t.quote}”
      </blockquote>
      <figcaption className="mt-auto flex items-center gap-3">
        <img
          src={t.avatar || '/placeholder.svg'}
          alt={t.name}
          loading="lazy"
          className="size-11 rounded-full object-cover ring-2 ring-primary/30 transition-transform duration-300 hover:scale-110"
        />
        <div>
          <div className="text-sm font-semibold">{t.name}</div>
          <div className="text-xs text-muted-foreground">{t.role}</div>
        </div>
      </figcaption>
    </figure>
  )
}

export function Testimonials() {
  const row = [...testimonials, ...testimonials]
  return (
    <section id="clients" className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4">
        <Reveal>
          <p className="mb-3 text-center text-sm font-medium text-primary">
            Loved by leaders
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mx-auto max-w-2xl text-balance text-center text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            Trusted by teams building the future
          </h2>
        </Reveal>
      </div>

      {/* infinite, pause-on-hover marquee */}
      <div className="group relative mt-14">
        <div
          className="animate-marquee flex w-max gap-5 group-hover:[animation-play-state:paused]"
          style={{ ['--marquee-duration' as string]: '46s' }}
        >
          {row.map((t, i) => (
            <Card key={i} t={t} />
          ))}
        </div>

        {/* edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent" />
      </div>
    </section>
  )
}
