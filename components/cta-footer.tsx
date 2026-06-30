'use client'

//import { Hexagon } from 'lucide-react'
import { Menu, X } from 'lucide-react'
import { MagneticButton } from './magnetic-button'
import { Reveal } from './reveal'

const footerLinks = {
  Services: ['AI & ML', 'Cloud & DevOps', 'Product', 'Security'],
  Company: ['About', 'Work', 'Careers', 'Contact'],
  Resources: ['Blog', 'Guides', 'Changelog', 'Support'],
}

export function CtaFooter() {
  return (
    <>
      <section id="contact" className="relative py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4">
          <Reveal direction="scale">
            <div className="relative overflow-hidden rounded-3xl glass px-6 py-16 text-center sm:px-12 sm:py-20">
              {/* glow */}
              <div className="animate-orb absolute left-1/2 top-0 -z-10 h-64 w-64 -translate-x-1/2 rounded-full bg-primary/30 blur-3xl" />
              <h2 className="mx-auto max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
                Let&apos;s build something the world remembers
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-pretty leading-relaxed text-muted-foreground">
                Tell us where you want to go. We&apos;ll bring the team, the
                craft, and the velocity to get you there.
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-3">
                <MagneticButton href="#contact">
                  Book a strategy call
                </MagneticButton>
                <MagneticButton href="#work" variant="ghost" showArrow={false}>
                  View more
                </MagneticButton>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="relative border-t border-border/60 py-14">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-2 lg:grid-cols-5">
            <div className="col-span-2">
              <a href="#top" className="flex items-center gap-2">
                <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <img 
     src="/iSchool.png" 
     alt="iSchool" 
     className="size-10 object-cover"
   />
                </span>
                <span className="text-lg font-semibold tracking-tight">
                  iSchool Consults
                </span>
              </a>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
               Bridging advanced web engineering with professional tech capacity building.
              </p>
            </div>

            {Object.entries(footerLinks).map(([group, items]) => (
              <div key={group}>
                <h4 className="text-sm font-semibold">{group}</h4>
                <ul className="mt-4 space-y-2.5">
                  {items.map((item) => (
                    <li key={item}>
                      <a
                        href="#"
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-6 sm:flex-row">
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} iSchool Consults. All rights reserved.
            </p>
            <div className="flex gap-6 text-xs text-muted-foreground">
              <a href="#" className="transition-colors hover:text-foreground">
                Privacy
              </a>
              <a href="#" className="transition-colors hover:text-foreground">
                Terms
              </a>
              <a href="#" className="transition-colors hover:text-foreground">
                Security
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
