import type {Role} from '@/types/cv'

import {Card} from './card'
import {Chips} from './chips'
import {Points} from './points'
import {Section} from './section'
import {Reveal} from '@/components/reveal'

type ExperienceSectionProps = { experience: Role[] }

export function ExperienceSection({ experience }: ExperienceSectionProps) {
  return (
    <Section id="experience" title="Experience">
      <ol className="relative space-y-6 border-l border-line pl-6 sm:pl-8">
        {experience.map((role, i) => (
          <li key={role.company} className="relative">
            <span className="absolute top-7 -left-[31px] size-3 rounded-full bg-gradient-to-br from-cyan to-coral ring-4 ring-bg sm:-left-[39px]" />

            <Reveal delay={i * 0.05}>
              <Card className="sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="font-display text-xl font-semibold">
                    {role.title} <span className="text-gradient">@ {role.company}</span>
                  </h3>

                  <span className="text-sm whitespace-nowrap text-muted">{role.period}</span>
                </div>

                {'groups' in role ? (
                  role.groups.map((g) => (
                    <div key={g.name} className="mt-6 border-t border-line pt-5">
                      <h4 className="font-semibold">
                        {g.name} <span className="font-normal text-muted">· {g.description}</span>
                      </h4>

                      <Chips items={g.stack} className="mt-2" />

                      <Points items={g.points} />
                    </div>
                  ))
                ) : (
                  <>
                    <Chips className="mt-3" items={role.stack} />

                    <Points items={role.points} />
                  </>
                )}
              </Card>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
