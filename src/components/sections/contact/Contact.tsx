import { useRef, useState } from 'react'

import { Curtain } from '@/components/ui/Curtain'
import { Magnetic } from '@/components/ui/Magnetic'
import { SplitReveal } from '@/components/ui/SplitReveal'
import { profile } from '@/content'
import { gsap } from '@/lib/gsap'
import { prefersReducedMotion } from '@/lib/motion'

export function Contact() {
  const emailRef = useRef<HTMLSpanElement>(null)
  const [status, setStatus] = useState('')

  const scramble = () => {
    if (!emailRef.current || prefersReducedMotion()) return
    gsap.to(emailRef.current, {
      duration: 0.9,
      scrambleText: { text: profile.email, chars: 'antrakumari', speed: 0.6 },
    })
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setStatus('Email address copied')
    } catch {
      setStatus('Copy did not work here. The address is shown above.')
    }
    window.setTimeout(() => setStatus(''), 3000)
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="bg-blue text-concrete relative overflow-hidden py-[clamp(6rem,14vw,11rem)]"
    >
      <Curtain colors={['yellow', 'red']} direction="right" />
      <div className="container-x">
        <SplitReveal
          as="h2"
          id="contact-title"
          variant="chars"
          className="text-[clamp(4.5rem,13vw,12rem)] uppercase"
        >
          Let’s build something
        </SplitReveal>

        <p className="text-concrete/80 mt-8 max-w-[46ch] text-xl">
          Hiring for a product role, starting a project, or just curious about one of my apps? I
          would love to hear from you.
        </p>

        <div className="mt-12 flex flex-col items-start gap-6">
          <Magnetic strength={0.2}>
            <a
              href={`mailto:${profile.email}`}
              onPointerEnter={scramble}
              onFocus={scramble}
              data-cursor="Write"
              className="font-display decoration-yellow hover:text-yellow block text-[clamp(2rem,6vw,5rem)] font-extrabold break-all underline decoration-4 underline-offset-8 transition-colors duration-300"
            >
              <span ref={emailRef}>{profile.email}</span>
            </a>
          </Magnetic>

          <button
            type="button"
            onClick={copy}
            className="bg-concrete text-ink hover:bg-yellow inline-flex h-12 items-center rounded-full px-6 font-semibold transition-colors duration-300"
          >
            Copy email address
          </button>
          <p aria-live="polite" className="text-concrete/80 min-h-6">
            {status}
          </p>

          {profile.socials.length > 0 && (
            <ul className="flex gap-6">
              {profile.socials.map((social) => (
                <li key={social.href}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold underline-offset-4 hover:underline"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}
