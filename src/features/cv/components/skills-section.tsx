import type {SkillGroup} from '@/types/cv'

import {Card} from './card'
import {Chips} from './chips'
import {Section} from './section'
import {Reveal} from '@/components/reveal'

type SkillsSectionProps = { skills: SkillGroup[] }

export function SkillsSection({ skills }: SkillsSectionProps) {
  return (
    <Section id="skills" title="Skills">
      <div className="grid gap-4 sm:grid-cols-2">
        {skills.map((s, i) => (
          <Reveal key={s.group} delay={i * 0.05} className={i === skills.length - 1 && skills.length % 2 ? 'sm:col-span-2' : ''}>
            <Card className="h-full">
              <h3 className="mb-4 font-display text-lg font-semibold">{s.group}</h3>

              <Chips items={s.items} />
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
