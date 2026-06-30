'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
//import { Hexagon, Menu, X } from 'lucide-react'
import { Menu, X } from 'lucide-react'
import { MagneticButton } from './magnetic-button'
import { cn } from '@/lib/utils'

const links = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'Clients', href: '#clients' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#services')

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled ? 'py-2' : 'py-4',
      )}
    >
      <div className="mx-auto max-w-7xl px-4">
        <nav
          className={cn(
            'flex items-center justify-between rounded-2xl px-4 py-3 transition-all duration-500',
            scrolled ? 'glass shadow-lg shadow-black/20' : 'bg-transparent',
          )}
        >
          <a href="#top" className="flex items-center gap-2">
            <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-[0_0_20px_-2px_oklch(0.62_0.24_295/0.8)]">
             
              <img 
     src="/ischool.png" 
     alt="iSchool Consults logo" 
     className="size-10 object-cover"
   />
            </span>
            <span className="text-lg font-semibold tracking-tight">iSchool Consults</span>
          </a>

          <div className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setActive(l.href)}
                className="group relative px-4 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {l.label}
                <span
                  className={cn(
                    'absolute inset-x-4 -bottom-0.5 h-px origin-left scale-x-0 bg-primary transition-transform duration-300 group-hover:scale-x-100',
                    active === l.href && 'scale-x-100',
                  )}
                />
              </a>
            ))}
          </div>

          <div className="hidden md:block">
            <MagneticButton href="#contact" className="px-5 py-2.5">
              Get Started
            </MagneticButton>
          </div>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="flex size-10 items-center justify-center rounded-xl glass md:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </nav>
      </div>

      {/* mobile slide-in menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', stiffness: 260, damping: 30 }}
            className="fixed inset-y-0 right-0 z-50 flex w-72 flex-col gap-2 glass p-6 pt-24 md:hidden"
          >
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-lg font-medium text-foreground/90 transition-colors hover:bg-card/60"
              >
                {l.label}
              </a>
            ))}
            <div className="mt-4">
              <MagneticButton href="#contact">Get Started</MagneticButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
