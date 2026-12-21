import type {Language, Education} from '@/types/cv'

import {Card} from './card'
import {Section} from './section'
import {Reveal} from '@/components/reveal'

type EducationSectionProps = { education: Education; languages: Language[] }

export function EducationSection({ education, languages }: EducationSectionProps) {
  return (
    <Section id="education" title="Education and languages">
      <div className="grid gap-4 sm:grid-cols-2">
        <Reveal>
          <Card className="h-full">
            <h3 className="font-display text-lg font-semibold">{education.degree}</h3>

            <p className="mt-1 text-muted">{education.school}</p>

            <p className="mt-3 text-sm text-muted">{education.period}</p>

            <p className="mt-4 inline-block rounded-full bg-gradient-to-r from-cyan/15 to-coral/15 px-3 py-1 text-sm font-medium">
              {education.note}
            </p>
          </Card>
        </Reveal>

        <Reveal delay={0.05}>
          <Card className="h-full">
            <h3 className="mb-4 font-display text-lg font-semibold">Languages</h3>

            <ul className="space-y-3">
              {languages.map((l) => (
                <li key={l.name} className="flex items-baseline justify-between gap-4">
                  <span className="font-medium">{l.name}</span>

                  <span className="text-sm text-muted">{l.level}</span>
                </li>
              ))}
            </ul>
          </Card>
        </Reveal>
      </div>
    </Section>
  )
}
