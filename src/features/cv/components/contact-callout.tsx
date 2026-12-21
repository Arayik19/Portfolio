import {PrimaryLink} from './primary-link'
import {Reveal} from '@/components/reveal'

export function ContactCallout() {
  return (
    <Reveal>
      <div className="spot-card mt-4 mb-8 flex flex-col items-start justify-between gap-4 p-8 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-2xl font-semibold">Let's work together</h2>

          <p className="mt-1 text-muted">Have a role or a project in mind? I'd be glad to hear about it.</p>
        </div>

        <PrimaryLink to="/contact">Get in touch</PrimaryLink>
      </div>
    </Reveal>
  )
}
