import { useEffect, useState } from 'react'

import { IntroContext } from '@/app/IntroContext'
import { SmoothScroll } from '@/app/SmoothScroll'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { Preloader } from '@/components/layout/Preloader'
import { ScrollProgress } from '@/components/layout/ScrollProgress'
import { About } from '@/components/sections/about/About'
import { Contact } from '@/components/sections/contact/Contact'
import { Hero } from '@/components/sections/hero/Hero'
import { Journey } from '@/components/sections/journey/Journey'
import { Skills } from '@/components/sections/skills/Skills'
import { Work } from '@/components/sections/work/Work'
import { Cursor } from '@/components/ui/Cursor'
import { ScrollTrigger } from '@/lib/gsap'
import { prefersReducedMotion } from '@/lib/motion'

export function App() {
  const [introDone, setIntroDone] = useState(prefersReducedMotion)
  const [loading, setLoading] = useState(() => !prefersReducedMotion())

  // Web fonts change text metrics, so re-measure every scroll trigger once they land.
  useEffect(() => {
    void document.fonts.ready.then(() => ScrollTrigger.refresh())
  }, [])

  return (
    <SmoothScroll>
      <IntroContext.Provider value={introDone}>
        {loading && (
          <Preloader
            onReveal={() => setIntroDone(true)}
            onComplete={() => {
              setLoading(false)
              ScrollTrigger.refresh()
            }}
          />
        )}
        <ScrollProgress />
        <Cursor />
        <Header />
        <div className="grain" aria-hidden="true" />
        <main id="main">
          <Hero />
          <Work />
          <About />
          <Skills />
          <Journey />
          <Contact />
        </main>
        <Footer />
      </IntroContext.Provider>
    </SmoothScroll>
  )
}
