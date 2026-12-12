import { useRef } from 'react'

import { useIntroDone } from '@/app/IntroContext'
import { Button } from '@/components/ui/Button'
import { SplitReveal } from '@/components/ui/SplitReveal'
import { profile } from '@/content'
import { gsap, useGSAP } from '@/lib/gsap'
import { hasFinePointer, prefersReducedMotion } from '@/lib/motion'

import { OpenHandArt } from './OpenHandArt'

export function Hero() {
  const root = useRef<HTMLElement>(null)
  const introDone = useIntroDone()

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const blocks = gsap.utils.toArray<SVGRectElement>('[data-block]')
      const glyphs = gsap.utils.toArray<SVGElement>('[data-glyph]')
      const fade = gsap.utils.toArray<HTMLElement>('[data-hero-fade]')

      if (!introDone) {
        gsap.set([...blocks, ...glyphs, ...fade, '[data-hand]', '[data-mast]'], { autoAlpha: 0 })
        return
      }

      // Entrance: panels unfold one by one, the hand is drawn, then everything settles.
      const tl = gsap.timeline({ delay: 0.15 })
      tl.set([...blocks, '[data-hand]', '[data-mast]'], { autoAlpha: 1 })
        .from(blocks, {
          scaleY: 0,
          transformOrigin: (i: number) => (i % 2 ? '50% 0%' : '50% 100%'),
          duration: 1.1,
          ease: 'panel',
          stagger: 0.08,
        })
        .from('[data-mast]', { drawSVG: '0%', duration: 0.8, ease: 'power2.inOut' }, 0.4)
        .from(
          '[data-hand-shape]',
          { drawSVG: '0%', fillOpacity: 0, duration: 1.4, ease: 'power2.inOut' },
          0.6,
        )
        .to(glyphs, { autoAlpha: 1, duration: 0.6, stagger: 0.1 }, 1.2)
        .from(glyphs, { drawSVG: '0%', duration: 1, stagger: 0.1 }, 1.2)
        .to(fade, { autoAlpha: 1, duration: 0.8, stagger: 0.1 }, 0.9)
        .from(fade, { y: 24, duration: 1, stagger: 0.1 }, 0.9)

      // The real Open Hand turns with the wind; ours sways gently.
      const sway = gsap.to('[data-hand]', {
        rotate: 5,
        svgOrigin: '203 300',
        duration: 3.2,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        delay: 2,
      })

      // Leaving the hero: panels drift apart at different speeds.
      gsap.utils.toArray<SVGGElement>('[data-depth]').forEach((group) => {
        const depth = Number(group.dataset.depth)
        gsap.to(group, {
          yPercent: -18 * depth,
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      })
      gsap.to('[data-hero-copy]', {
        yPercent: 25,
        autoAlpha: 0.2,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })

      // Pointer parallax on the panels.
      if (!hasFinePointer()) return
      const movers = gsap.utils.toArray<SVGGElement>('[data-depth]').map((group) => ({
        depth: Number(group.dataset.depth),
        x: gsap.quickTo(group, 'x', { duration: 1, ease: 'power3' }),
        y: gsap.quickTo(group, 'y', { duration: 1, ease: 'power3' }),
      }))
      const onMove = (event: PointerEvent) => {
        const nx = event.clientX / window.innerWidth - 0.5
        const ny = event.clientY / window.innerHeight - 0.5
        movers.forEach(({ depth, x, y }) => {
          x(nx * 24 * depth)
          y(ny * 24 * depth)
        })
      }
      window.addEventListener('pointermove', onMove)
      return () => {
        sway.kill()
        window.removeEventListener('pointermove', onMove)
      }
    },
    { scope: root, dependencies: [introDone] },
  )

  return (
    <section
      ref={root}
      id="top"
      aria-labelledby="hero-title"
      className="relative flex min-h-svh items-center overflow-hidden pt-(--header-h)"
    >
      <div className="container-x grid items-center gap-10 py-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div data-hero-copy className="relative z-10">
          <SplitReveal
            as="h1"
            id="hero-title"
            variant="chars"
            onIntro
            className="text-[clamp(4rem,11vw,9.5rem)] leading-[0.95]"
          >
            {profile.firstName}
            <br />
            <span className="accent-italic">{profile.lastName}</span>
          </SplitReveal>

          <p data-hero-fade className="mt-8 text-xl font-medium">
            {profile.role}
          </p>
          <p data-hero-fade className="mt-3 max-w-[52ch] text-lg text-(--muted)">
            {profile.intro}
          </p>
          <div data-hero-fade className="mt-10 flex flex-wrap gap-3">
            <Button href="#work">See my work</Button>
            <Button href="#contact" variant="outline">
              Get in touch
            </Button>
          </div>
        </div>

        <div className="mx-auto aspect-[5/6] w-full max-w-[34rem]">
          <OpenHandArt />
        </div>
      </div>

      <div
        data-hero-fade
        className="container-x absolute inset-x-0 bottom-6 flex items-end justify-between text-sm text-(--muted)"
      >
        <span>{profile.location}</span>
        <span className="flex items-center gap-3" aria-hidden="true">
          Scroll
          <span className="bg-ink/15 relative block h-10 w-px overflow-hidden">
            <span className="scroll-cue bg-ink absolute inset-x-0 top-0 h-1/2" />
          </span>
        </span>
      </div>
    </section>
  )
}
