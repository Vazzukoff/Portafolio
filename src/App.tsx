import { LazyMotion, MotionConfig } from 'motion/react'
import MobileCta from '@/components/mobile.cta'
import Navbar from '@/components/navbar'
import ScrollProgress from '@/components/ui/scroll.progress'
import Hero from '@/sections/hero'
import Problem from '@/sections/problem'
import Benefits from '@/sections/benefits'
import Demo from '@/sections/demo'
import CaseStudy from '@/sections/case-study'
import About from '@/sections/about'
import Process from '@/sections/process'
import Includes from '@/sections/includes'
import Faq from '@/sections/faq'
import Contact from '@/sections/contact'
import Footer from '@/sections/footer'

const loadMotionFeatures = () =>
  import('@/animations/motion.features').then((mod) => mod.default)

/**
 * Orden pensado para vender: captar (Hero), conectar con el problema, mostrar
 * beneficios y un ejemplo, dar confianza (caso real, sobre mí, proceso) y cerrar
 * (qué incluye, preguntas frecuentes y llamada final).
 */
export default function App() {
  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <MotionConfig reducedMotion="user">
        <ScrollProgress />
        <Navbar />
        <main>
          <Hero />
          <Problem />
          <Benefits />
          <Demo />
          <CaseStudy />
          <About />
          <Process />
          <Includes />
          <Faq />
          <Contact />
        </main>
        <Footer />
        <MobileCta />
      </MotionConfig>
    </LazyMotion>
  )
}
