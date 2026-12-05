import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="py-12 sm:py-16">
      <Reveal>
        <h2 className="mb-8 font-display text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
      </Reveal>
      {children}
    </section>
  )
}

export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-line bg-surface/60 px-3 py-1 text-xs font-medium text-muted">
      {children}
    </span>
  )
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`spot-card p-6 ${className}`}>{children}</div>
}
