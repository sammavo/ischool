import { AnimatedBackground } from '@/components/animated-background'
import { Navbar } from '@/components/navbar'
import { HeroSlider } from '@/components/hero-slider'
import { Stats } from '@/components/stats'
import { Services } from '@/components/services'
import { Portfolio } from '@/components/portfolio'
import { Process } from '@/components/process'
import { Testimonials } from '@/components/testimonials'
import { CtaFooter } from '@/components/cta-footer'

export default function Page() {
  return (
    <>
      <AnimatedBackground />
      <Navbar />
      <main className="relative">
        <HeroSlider />
        <Stats />
        <Services />
        <Portfolio />
        <Process />
        <Testimonials />
        <CtaFooter />
      </main>
    </>
  )
}
