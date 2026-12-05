import { useState } from 'react'
import type { ReactNode } from 'react'
import { Reveal } from '../components/Reveal'
import { profile } from '../data/cv'

const icons: Record<string, ReactNode> = {
  email: <path d="M4 6h16v12H4zM4 7l8 6 8-6" />,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />,
  linkedin: <path d="M4 4h16v16H4zM8 10v6M8 7.5v.01M12 16v-6M12 13a2 2 0 0 1 4 0v3" />,
  github: (
    <path d="M9 19c-4 1.5-4-2-6-2m12 4v-3.5a3 3 0 0 0-.9-2.3c3-.3 6-1.4 6-6.5a5 5 0 0 0-1.4-3.5 4.6 4.6 0 0 0-.1-3.5s-1.1-.3-3.6 1.4a12.4 12.4 0 0 0-6.4 0C6.1 2.2 5 2.5 5 2.5a4.6 4.6 0 0 0-.1 3.5A5 5 0 0 0 3.5 9.5c0 5.1 3 6.2 6 6.5a3 3 0 0 0-.9 2.3V21" />
  ),
  location: <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5" />,
}

function Icon({ name }: { name: string }) {
  return (
    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-cyan/15 to-coral/15 text-cyan">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {icons[name]}
      </svg>
    </span>
  )
}

export function Contact() {
  const [showPhone, setShowPhone] = useState(false)
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      /* clipboard blocked: the address is visible anyway */
    }
  }

  const items = [
    {
      key: 'email',
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
      extra: (
        <button type="button" onClick={copyEmail} className="text-sm font-medium text-cyan hover:underline">
          {copied ? 'Copied' : 'Copy'}
        </button>
      ),
    },
    {
      key: 'phone',
      label: 'Phone',
      value: showPhone ? profile.phone : '+374 •• •• •• ••',
      href: showPhone ? `tel:${profile.phone.replace(/\s/g, '')}` : undefined,
      extra: !showPhone && (
        <button type="button" onClick={() => setShowPhone(true)} className="text-sm font-medium text-cyan hover:underline">
          Show number
        </button>
      ),
    },
    { key: 'linkedin', label: 'LinkedIn', value: 'arayik-hambardzumyan', href: profile.linkedin },
    { key: 'github', label: 'GitHub', value: profile.github.replace('https://github.com/', ''), href: profile.github },
    { key: 'location', label: 'Location', value: profile.location },
  ]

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

      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {items.map((it, i) => (
          <Reveal key={it.key} delay={i * 0.05} className={it.key === 'location' ? 'sm:col-span-2' : ''}>
            <div className="spot-card flex items-center gap-4 p-5">
              <Icon name={it.key} />
              <div className="min-w-0 flex-1">
                <p className="text-sm text-muted">{it.label}</p>
                {it.href ? (
                  <a
                    href={it.href}
                    target={it.href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    className="block truncate font-medium hover:text-cyan"
                  >
                    {it.value}
                  </a>
                ) : (
                  <p className="truncate font-medium">{it.value}</p>
                )}
              </div>
              {it.extra}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
