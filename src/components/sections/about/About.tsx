import { CountUp } from '@/components/ui/CountUp'
import { Curtain } from '@/components/ui/Curtain'
import { ScrubText } from '@/components/ui/ScrubText'
import { SplitReveal } from '@/components/ui/SplitReveal'
import { profile, projects } from '@/content'

const FACTS = [
  { label: 'Based in', value: profile.location },
  { label: 'Studying', value: 'MBA, Chandigarh University' },
  { label: 'Before that', value: 'BBA in HR Management' },
  { label: 'Aiming for', value: 'Product management' },
] as const

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="bg-sand relative py-[clamp(5rem,12vw,10rem)]"
    >
      <Curtain colors={['sky', 'rose']} direction="down" />
      <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div>
          <SplitReveal
            as="h2"
            id="about-title"
            variant="words"
            className="text-[clamp(2.75rem,6vw,5rem)]"
          >
            A manager who learned to build
          </SplitReveal>

          <dl className="border-ink/15 mt-10 grid gap-5 border-t pt-6">
            {FACTS.map((fact) => (
              <div key={fact.label} className="grid grid-cols-[8rem_minmax(0,1fr)] gap-4">
                <dt className="text-ink-soft">{fact.label}</dt>
                <dd className="font-medium">{fact.value}</dd>
              </div>
            ))}
            <div className="grid grid-cols-[8rem_minmax(0,1fr)] items-baseline gap-4">
              <dt className="text-ink-soft">Projects built</dt>
              <dd>
                <CountUp value={projects.length} className="font-display text-5xl font-light" />
              </dd>
            </div>
          </dl>
        </div>

        <div className="grid gap-8">
          {profile.about.map((paragraph) => (
            <ScrubText
              key={paragraph}
              text={paragraph}
              className="font-display text-[clamp(1.6rem,2.8vw,2.4rem)] leading-[1.2] font-light tracking-tight"
            />
          ))}
        </div>
      </div>
    </section>
  )
}
