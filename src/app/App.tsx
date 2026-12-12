import { useState } from 'react'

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
import { prefersReducedMotion } from '@/lib/motion'

export function App() {
  const [introDone, setIntroDone] = useState(prefersReducedMotion)
  const [loading, setLoading] = useState(() => !prefersReducedMotion())

  return (
    <SmoothScroll>
      <IntroContext.Provider value={introDone}>
        {loading && (
          <Preloader onReveal={() => setIntroDone(true)} onComplete={() => setLoading(false)} />
        )}
        <ScrollProgress />
        <Cursor />
        <Header />
        <main>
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
