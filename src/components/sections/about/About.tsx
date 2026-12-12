import { CountUp } from '@/components/ui/CountUp'
import { Curtain } from '@/components/ui/Curtain'
import { ScrubText } from '@/components/ui/ScrubText'
import { SplitReveal } from '@/components/ui/SplitReveal'
import { profile, projects } from '@/content'

const FACTS = [
  { label: 'Based in', value: profile.location },
  { label: 'Studying', value: 'MBA, Chandigarh University' },
  { label: 'Aiming for', value: 'Product management' },
] as const

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="bg-yellow relative py-[clamp(5rem,12vw,10rem)]"
    >
      <Curtain colors={['blue', 'red']} direction="down" />
      <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div>
          <SplitReveal
            as="h2"
            id="about-title"
            variant="words"
            className="text-[clamp(3rem,7vw,6rem)] uppercase"
          >
            A manager who learned to build
          </SplitReveal>

          <dl className="border-ink mt-10 grid gap-5 border-t-2 pt-6">
            {FACTS.map((fact) => (
              <div key={fact.label} className="grid grid-cols-[8rem_minmax(0,1fr)] gap-4">
                <dt className="text-ink-soft">{fact.label}</dt>
                <dd className="font-semibold">{fact.value}</dd>
              </div>
            ))}
            <div className="grid grid-cols-[8rem_minmax(0,1fr)] items-baseline gap-4">
              <dt className="text-ink-soft">Projects built</dt>
              <dd>
                <CountUp value={projects.length} className="font-display text-5xl font-extrabold" />
              </dd>
            </div>
          </dl>
        </div>

        <div className="grid gap-8">
          {profile.about.map((paragraph) => (
            <ScrubText
              key={paragraph}
              text={paragraph}
              className="text-[clamp(1.5rem,2.6vw,2.25rem)] leading-tight font-medium"
            />
          ))}
        </div>
      </div>
    </section>
  )
}
