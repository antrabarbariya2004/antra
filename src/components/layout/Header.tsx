import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

import { useIntroDone } from '@/app/IntroContext'
import { useLenis } from '@/hooks/useLenis'
import { RollLink } from '@/components/ui/RollLink'
import { navigation, profile } from '@/content'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'
import { ACCENTS, accentVar } from '@/lib/motion'

const panelEase = [0.76, 0, 0.24, 1] as const

export function Header() {
  const ref = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(false)
  const introDone = useIntroDone()
  const lenis = useLenis()

  // Slide in after the intro, then hide while scrolling down and return on the way up.
  useGSAP(
    () => {
      const el = ref.current
      if (!el) return
      if (!introDone) {
        gsap.set(el, { yPercent: -120 })
        return
      }
      gsap.to(el, { yPercent: 0, duration: 1, delay: 0.5 })
      const trigger = ScrollTrigger.create({
        start: 'top+=200 top',
        end: 'max',
        onUpdate: (self) => {
          gsap.to(el, { yPercent: self.direction === 1 ? -120 : 0, duration: 0.6, overwrite: true })
        },
      })
      return () => trigger.kill()
    },
    { dependencies: [introDone] },
  )

  useEffect(() => {
    if (open) lenis?.stop()
    else lenis?.start()
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, lenis])

  return (
    <>
      <header ref={ref} className="fixed inset-x-0 top-1 z-50">
        <div className="container-x flex h-(--header-h) items-center justify-between">
          <a href="#top" className="group flex items-center gap-3" aria-label="Back to top">
            <span className="grid grid-cols-2 gap-0.5" aria-hidden="true">
              {ACCENTS.map((accent) => (
                <span
                  key={accent}
                  className="ease-out-expo size-2.5 transition-transform duration-500 group-hover:rotate-90"
                  style={{ background: accentVar(accent) }}
                />
              ))}
            </span>
            <span className="font-display text-2xl font-extrabold uppercase">
              {profile.firstName}
            </span>
          </a>

          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex gap-8 text-sm font-medium">
              {navigation.map((item) => (
                <li key={item.href}>
                  <RollLink href={item.href} label={item.label} />
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            className="relative z-50 grid size-11 place-items-center md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="flex w-6 flex-col gap-1.5" aria-hidden="true">
              <span
                className={`ease-out-expo h-0.5 bg-current transition-transform duration-500 ${open ? 'translate-y-1 rotate-45' : ''}`}
              />
              <span
                className={`ease-out-expo h-0.5 bg-current transition-transform duration-500 ${open ? '-translate-y-1 -rotate-45' : ''}`}
              />
            </span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex overscroll-contain md:hidden"
            initial="closed"
            animate="open"
            exit="closed"
          >
            {ACCENTS.map((accent, i) => (
              <motion.span
                key={accent}
                aria-hidden="true"
                className="h-full flex-1 origin-top"
                style={{ background: accentVar(accent) }}
                variants={{
                  closed: {
                    scaleY: 0,
                    transition: { duration: 0.5, ease: panelEase, delay: (3 - i) * 0.05 },
                  },
                  open: {
                    scaleY: 1,
                    transition: { duration: 0.6, ease: panelEase, delay: i * 0.06 },
                  },
                }}
              />
            ))}
            <nav aria-label="Mobile" className="absolute inset-0 grid place-content-center">
              <ul className="grid gap-2 text-center">
                {navigation.map((item, i) => (
                  <li key={item.href} className="overflow-hidden">
                    <motion.a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="font-display text-ink block text-6xl font-extrabold uppercase"
                      variants={{
                        closed: { y: '110%', transition: { duration: 0.3 } },
                        open: {
                          y: 0,
                          transition: { duration: 0.7, ease: panelEase, delay: 0.35 + i * 0.06 },
                        },
                      }}
                    >
                      {item.label}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
