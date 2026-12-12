import { AnimatePresence, LayoutGroup } from 'motion/react'
import { useCallback, useRef } from 'react'

import { Curtain } from '@/components/ui/Curtain'
import { SplitReveal } from '@/components/ui/SplitReveal'
import { projects } from '@/content'
import { useHash } from '@/hooks/useHash'
import { gsap, useGSAP } from '@/lib/gsap'

import { ProjectCard } from './ProjectCard'
import { ProjectDetail } from './ProjectDetail'

const HASH_PREFIX = 'work-'

export function Work() {
  const section = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [hash, setHash] = useHash()

  const active = hash.startsWith(HASH_PREFIX)
    ? projects.find((p) => p.slug === hash.slice(HASH_PREFIX.length))
    : undefined

  const open = useCallback((slug: string) => setHash(`${HASH_PREFIX}${slug}`), [setHash])
  const close = useCallback(() => setHash(''), [setHash])

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      // Wide screens: the section pins and the gallery travels sideways as you scroll.
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const el = track.current
        if (!el) return
        const distance = () => el.scrollWidth - window.innerWidth
        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: section.current,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        })
        // Cards lean in as they travel, then straighten.
        gsap.utils.toArray<HTMLElement>('[data-card-wrap]').forEach((card) => {
          gsap.from(card, {
            rotate: 4,
            yPercent: 12,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              containerAnimation: tween,
              start: 'left right',
              end: 'left 55%',
              scrub: true,
            },
          })
        })
      })

      // Narrow screens: cards rise in one at a time.
      mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('[data-card-wrap]').forEach((card) => {
          gsap.from(card, {
            y: 80,
            rotate: 2,
            opacity: 0,
            duration: 1,
            scrollTrigger: { trigger: card, start: 'top 90%', once: true },
          })
        })
      })

      return () => mm.revert()
    },
    { scope: section },
  )

  return (
    <LayoutGroup>
      <section
        ref={section}
        id="work"
        aria-labelledby="work-title"
        className="bg-ink text-concrete relative overflow-hidden lg:flex lg:h-svh lg:items-center"
      >
        <Curtain colors={['red', 'green']} direction="left" />
        <div
          ref={track}
          className="flex flex-col gap-8 px-(--gutter) py-24 lg:flex-row lg:items-stretch lg:gap-10 lg:py-0"
        >
          <div className="flex shrink-0 flex-col justify-end lg:w-[30vw] lg:pb-4">
            <SplitReveal
              as="h2"
              id="work-title"
              variant="chars"
              className="text-[clamp(4rem,9vw,8.5rem)] uppercase"
            >
              Selected work
            </SplitReveal>
            <p className="text-concrete/70 mt-6 max-w-[34ch]">
              Apps I have built and shipped, from interview prep to AI music. Open any of them for
              the full story.
            </p>
          </div>

          {projects.map((project) => (
            <div
              key={project.slug}
              data-card-wrap
              className="shrink-0 lg:h-[72svh] lg:w-[min(30rem,34vw)]"
            >
              <ProjectCard project={project} onOpen={open} />
            </div>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {active && <ProjectDetail key={active.slug} project={active} onClose={close} />}
      </AnimatePresence>
    </LayoutGroup>
  )
}
