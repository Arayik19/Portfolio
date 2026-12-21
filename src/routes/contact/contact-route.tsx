import {profile} from '@/constants/cv'
import {Reveal} from '@/components/reveal'
import {ContactList} from '@/features/contact'

export function ContactRoute() {
  return (
    <section className="py-16 sm:py-24">
      <Reveal>
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
          Let's <span className="text-gradient">talk</span>
        </h1>

        <p className="mt-4 max-w-2xl text-lg text-muted">
          Whether it's a role, a project or a question, I'd be glad to hear from you.
        </p>
      </Reveal>

      <ContactList profile={profile} />
    </section>
  )
}
