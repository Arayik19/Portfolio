import type {Stat, Profile} from '@/types/cv'

import {motion} from 'motion/react'
import {PrimaryLink} from './primary-link'
import {heroItemVariants} from '../constants'

type HeroProps = { stats: Stat[]; profile: Profile }

export function Hero({ stats, profile }: HeroProps) {
  return (
    <motion.section
      animate="show"
      initial="hidden"
      transition={{ staggerChildren: 0.08 }}
      className="flex min-h-[calc(100svh-4rem)] flex-col justify-center py-16"
    >
      <motion.p variants={heroItemVariants} className="mb-4 flex items-center gap-2 text-sm font-medium text-muted">
        <span className="relative flex size-2.5">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-cyan opacity-60" />

          <span className="relative inline-flex size-2.5 rounded-full bg-cyan" />
        </span>

        {profile.location}
      </motion.p>

      <motion.h1
        variants={heroItemVariants}
        className="font-display text-5xl leading-[1.02] font-bold tracking-tight text-balance sm:text-7xl"
      >
        {profile.name.split(' ')[0]} <span className="text-gradient">{profile.name.split(' ').slice(1).join(' ')}</span>
      </motion.h1>

      <motion.p variants={heroItemVariants} className="mt-4 font-display text-xl font-medium sm:text-2xl">
        {profile.title}
      </motion.p>

      <motion.p variants={heroItemVariants} className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
        {profile.tagline}
      </motion.p>

      <motion.div variants={heroItemVariants} className="mt-8 flex flex-wrap gap-3">
        <PrimaryLink to="/contact">Contact me</PrimaryLink>

        <a
          href="#experience"
          className="inline-flex h-11 items-center rounded-full border border-line bg-surface px-6 text-sm font-semibold transition-colors hover:border-cyan"
        >
          See experience
        </a>
      </motion.div>

      <motion.dl variants={heroItemVariants} className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-4">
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
