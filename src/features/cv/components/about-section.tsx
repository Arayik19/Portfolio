import {Card} from './card'
import {Section} from './section'
import {Reveal} from '@/components/reveal'

type AboutSectionProps = { summary: string[] }

export function AboutSection({ summary }: AboutSectionProps) {
  return (
    <Section id="about" title="About me">
      <Reveal>
        <Card className="space-y-4 text-base leading-relaxed text-muted sm:p-8">
          {summary.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Card>
      </Reveal>
    </Section>
  )
}
