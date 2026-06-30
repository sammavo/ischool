'use client'

import { motion } from 'framer-motion'
import { Compass, PenTool, Rocket, Repeat } from 'lucide-react'
import { Reveal, StaggerGroup, staggerItem } from './reveal'

const steps = [
  {
    icon: Compass,
    n: '01',
    title: 'Discover',
    desc: 'We map your goals, constraints, and the highest-leverage opportunities.',
  },
  {
    icon: PenTool,
    n: '02',
    title: 'Design',
    desc: 'Architecture, prototypes, and a plan your whole team can rally behind.',
  },
  {
    icon: Rocket,
    n: '03',
    title: 'Build & Ship',
    desc: 'Senior engineers deliver in tight iterations with production rigor.',
  },
  {
    icon: Repeat,
    n: '04',
    title: 'Scale',
    desc: 'We measure, optimize, and evolve the platform as you grow.',
  },
]

export function Process() {
  return (
    <section id="process" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4">
        <Reveal>
          <p className="mb-3 text-sm font-medium text-primary">How we work</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            A proven path from idea to impact
          </h2>
        </Reveal>

        <StaggerGroup className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => {
            const Icon = s.icon
            return (
              <motion.div
                key={s.n}
                variants={staggerItem}
                className="group relative rounded-2xl glass p-6"
              >
                <span className="text-sm font-mono text-muted-foreground/60">
                  {s.n}
                </span>
                <div className="animate-icon-float mt-4 inline-flex size-11 items-center justify-center rounded-xl bg-accent/15 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-accent-foreground">
                  <Icon className="size-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold tracking-tight">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {s.desc}
                </p>
              </motion.div>
            )
          })}
        </StaggerGroup>
      </div>
    </section>
  )
}
