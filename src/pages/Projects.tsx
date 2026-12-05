import { Reveal } from '../components/Reveal'

export function Projects() {
  return (
    <section className="py-16 sm:py-24">
      <Reveal>
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
          <span className="text-gradient">Projects</span>
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          A collection of projects showing different technologies in action. Coming soon.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {[0, 1, 2, 3].map((i) => (
          <Reveal key={i} delay={i * 0.06}>
            <div className="spot-card flex h-44 flex-col justify-end p-6">
              <div className="h-3 w-1/3 rounded-full bg-line" />
              <div className="mt-3 h-2.5 w-2/3 rounded-full bg-line/70" />
              <div className="mt-2 h-2.5 w-1/2 rounded-full bg-line/70" />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
