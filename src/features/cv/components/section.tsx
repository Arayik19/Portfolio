import type {ReactNode} from 'react'

import {Reveal} from '@/components/reveal'

type SectionProps = { id: string; title: string; children: ReactNode }

export function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className="py-12 sm:py-16">
      <Reveal>
        <h2 className="mb-8 font-display text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
      </Reveal>

      {children}
    </section>
  )
}
