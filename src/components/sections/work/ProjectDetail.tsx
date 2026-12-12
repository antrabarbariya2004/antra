import { motion } from 'motion/react'
import { useEffect, useRef } from 'react'

import type { Project } from '@/content'
import { useLenis } from '@/hooks/useLenis'
import { accentInk, accentVar } from '@/lib/motion'

interface ProjectDetailProps {
  project: Project
  onClose: () => void
}

const ease = [0.16, 1, 0.3, 1] as const

const rise = {
  hidden: { y: 40, opacity: 0 },
  shown: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: { duration: 0.8, ease, delay: 0.35 + i * 0.07 },
  }),
}

/**
 * Full-screen case view. Its colour header grows out of the card that opened
 * it (a shared layout animation), then the write-up rises in beneath.
 */
export function ProjectDetail({ project, onClose }: ProjectDetailProps) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const lenis = useLenis()

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    closeRef.current?.focus({ preventScroll: true })
    lenis?.stop()
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      lenis?.start()
      previous?.focus({ preventScroll: true })
    }
  }, [lenis, onClose])

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby={`detail-${project.slug}`}
      className="bg-paper fixed inset-0 z-[70] overflow-y-auto overscroll-contain"
      data-lenis-prevent
      initial={{ backgroundColor: 'rgba(248,245,240,0)' }}
      animate={{ backgroundColor: 'rgba(248,245,240,1)' }}
      exit={{ backgroundColor: 'rgba(248,245,240,0)', transition: { delay: 0.2 } }}
    >
      <motion.header
        layoutId={`project-${project.slug}`}
        className="relative m-2 flex min-h-[55svh] items-end overflow-hidden rounded-[1.75rem]"
        style={{ background: accentVar(project.accent), color: accentInk[project.accent] }}
        transition={{ duration: 0.8, ease }}
      >
        <motion.span
          aria-hidden="true"
          className="font-display pointer-events-none absolute -right-8 -bottom-24 text-[clamp(18rem,40vw,34rem)] leading-none font-light italic"
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 0.6, transition: { duration: 1, ease, delay: 0.3 } }}
          exit={{ opacity: 0, transition: { duration: 0.2 } }}
        >
          {project.name.charAt(0)}
        </motion.span>
        <div className="container-x relative pb-10">
          <motion.p
            className="text-xs font-medium tracking-[0.14em] uppercase"
            variants={rise}
            initial="hidden"
            animate="shown"
            exit="hidden"
            custom={0}
          >
            {project.kind}
          </motion.p>
          <motion.h2
            id={`detail-${project.slug}`}
            className="mt-3 text-[clamp(3rem,8vw,6.5rem)]"
            variants={rise}
            initial="hidden"
            animate="shown"
            exit="hidden"
            custom={1}
          >
            {project.name}
          </motion.h2>
        </div>
      </motion.header>

      <motion.button
        ref={closeRef}
        type="button"
        onClick={onClose}
        className="bg-ink text-paper ease-out-expo fixed top-5 right-5 z-10 grid size-14 place-items-center rounded-full transition-transform duration-500 hover:rotate-90"
        aria-label="Close project"
        initial={{ scale: 0 }}
        animate={{ scale: 1, transition: { delay: 0.5, duration: 0.5, ease } }}
        exit={{ scale: 0, transition: { duration: 0.2 } }}
      >
        <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
          <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="2.5" />
        </svg>
      </motion.button>

      <div className="container-x grid gap-12 py-16 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]">
        <div className="text-ink/85 grid max-w-[62ch] gap-6 text-xl leading-relaxed">
          {project.story.map((paragraph, i) => (
            <motion.p
              key={paragraph}
              variants={rise}
              initial="hidden"
              animate="shown"
              exit="hidden"
              custom={i + 2}
            >
              {paragraph}
            </motion.p>
          ))}
        </div>

        <motion.aside
          className="grid content-start gap-8"
          variants={rise}
          initial="hidden"
          animate="shown"
          exit="hidden"
          custom={4}
        >
          <div>
            <h3 className="text-3xl">Highlights</h3>
            <ul className="mt-4 grid gap-3">
              {project.highlights.map((item) => (
                <li key={item} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 size-2 shrink-0 rounded-full"
                    style={{ background: accentVar(project.accent) }}
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-3xl">Built with</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <li key={item} className="bg-sand rounded-full px-3 py-1">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          {project.links?.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="bg-ink text-paper hover:bg-clay inline-flex h-12 w-fit items-center rounded-full px-6 font-semibold transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
        </motion.aside>
      </div>
    </motion.div>
  )
}
