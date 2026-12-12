import { useState } from 'react'

import { IntroContext } from '@/app/IntroContext'
import { SmoothScroll } from '@/app/SmoothScroll'
import { Header } from '@/components/layout/Header'
import { Preloader } from '@/components/layout/Preloader'
import { ScrollProgress } from '@/components/layout/ScrollProgress'
import { Cursor } from '@/components/ui/Cursor'
import { Curtain } from '@/components/ui/Curtain'
import { SplitReveal } from '@/components/ui/SplitReveal'
import { profile } from '@/content'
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
        <main id="top" className="container-x grid min-h-svh place-content-center">
          <SplitReveal
            as="h1"
            variant="chars"
            onIntro
            className="text-[clamp(4rem,14vw,11rem)] uppercase"
          >
            {profile.firstName} {profile.lastName}
          </SplitReveal>
        </main>
        <section className="bg-blue text-concrete relative grid min-h-svh place-content-center">
          <Curtain colors={['yellow', 'red']} />
          <SplitReveal as="h2" variant="words" className="container-x text-7xl uppercase">
            {profile.headline}
          </SplitReveal>
        </section>
      </IntroContext.Provider>
    </SmoothScroll>
  )
}
