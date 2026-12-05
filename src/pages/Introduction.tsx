import { motion } from 'motion/react'
import { Link } from 'react-router'
import { Reveal } from '../components/Reveal'
import { Card, Chip, Section } from '../components/Ui'
import { education, experience, languages, profile, skills, stats, summary } from '../data/cv'

export function Introduction() {
  return (
    <>
      <Hero />

      <Section id="about" title="About me">
        <Reveal>
          <Card className="space-y-4 text-base leading-relaxed text-muted sm:p-8">
            {summary.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </Card>
        </Reveal>
      </Section>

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

                  {role.stack && role.stack.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {role.stack.map((s) => (
                        <Chip key={s}>{s}</Chip>
                      ))}
                    </div>
                  )}

                  {role.points && <Points items={role.points} />}

                  {role.groups?.map((g) => (
                    <div key={g.name} className="mt-6 border-t border-line pt-5">
                      <h4 className="font-semibold">
                        {g.name} <span className="font-normal text-muted">· {g.description}</span>
                      </h4>
                      {g.stack.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-2">
                          {g.stack.map((s) => (
                            <Chip key={s}>{s}</Chip>
                          ))}
                        </div>
                      )}
                      <Points items={g.points} />
                    </div>
                  ))}
                </Card>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="skills" title="Skills">
        <div className="grid gap-4 sm:grid-cols-2">
          {skills.map((s, i) => (
            <Reveal key={s.group} delay={i * 0.05} className={i === skills.length - 1 && skills.length % 2 ? 'sm:col-span-2' : ''}>
              <Card className="h-full">
                <h3 className="mb-4 font-display text-lg font-semibold">{s.group}</h3>
                <div className="flex flex-wrap gap-2">
                  {s.items.map((it) => (
                    <Chip key={it}>{it}</Chip>
                  ))}
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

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

      <Reveal>
        <div className="spot-card mt-4 mb-8 flex flex-col items-start justify-between gap-4 p-8 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-2xl font-semibold">Let's work together</h2>
            <p className="mt-1 text-muted">Have a role or a project in mind? I'd be glad to hear about it.</p>
          </div>
          <PrimaryLink to="/contact">Get in touch</PrimaryLink>
        </div>
      </Reveal>
    </>
  )
}

function Hero() {
  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
  }
  return (
    <motion.section
      initial="hidden"
      animate="show"
      transition={{ staggerChildren: 0.08 }}
      className="flex min-h-[calc(100svh-4rem)] flex-col justify-center py-16"
    >
      <motion.p variants={item} className="mb-4 flex items-center gap-2 text-sm font-medium text-muted">
        <span className="relative flex size-2.5">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-cyan opacity-60" />
          <span className="relative inline-flex size-2.5 rounded-full bg-cyan" />
        </span>
        {profile.location}
      </motion.p>
      <motion.h1
        variants={item}
        className="font-display text-5xl leading-[1.02] font-bold tracking-tight text-balance sm:text-7xl"
      >
        {profile.name.split(' ')[0]} <span className="text-gradient">{profile.name.split(' ').slice(1).join(' ')}</span>
      </motion.h1>
      <motion.p variants={item} className="mt-4 font-display text-xl font-medium sm:text-2xl">
        {profile.title}
      </motion.p>
      <motion.p variants={item} className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
        {profile.tagline}
      </motion.p>
      <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
        <PrimaryLink to="/contact">Contact me</PrimaryLink>
        <a
          href="#experience"
          className="inline-flex h-11 items-center rounded-full border border-line bg-surface px-6 text-sm font-semibold transition-colors hover:border-cyan"
        >
          See experience
        </a>
      </motion.div>

      <motion.dl variants={item} className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="spot-card p-4">
            <dt className="sr-only">{s.label}</dt>
            <dd className="font-display text-3xl font-bold text-gradient">{s.value}</dd>
            <dd className="mt-1 text-xs leading-snug text-muted">{s.label}</dd>
          </div>
        ))}
      </motion.dl>
    </motion.section>
  )
}

function Points({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 space-y-2.5 text-[15px] leading-relaxed text-muted">
      {items.map((p) => (
        <li key={p.slice(0, 32)} className="flex gap-3">
          <span className="mt-[9px] size-1.5 shrink-0 rounded-full bg-cyan" aria-hidden="true" />
          <span>{p}</span>
        </li>
      ))}
    </ul>
  )
}

export function PrimaryLink({ to, children }: { to: string; children: string }) {
  return (
    <Link
      to={to}
      className="inline-flex h-11 items-center rounded-full bg-gradient-to-r from-cyan to-coral px-6 text-sm font-semibold text-white shadow-lg shadow-cyan/20 transition-transform hover:-translate-y-0.5"
    >
      {children}
    </Link>
  )
}
