import type {Profile} from '@/types/cv'

import {useState} from 'react'
import {ContactIcon} from './contact-icon'
import {Reveal} from '@/components/reveal'

type ContactListProps = { profile: Profile }

export function ContactList({ profile }: ContactListProps) {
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
        <button type="button" className="text-sm font-medium text-cyan hover:underline" onClick={copyEmail}>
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
        <button type="button" className="text-sm font-medium text-cyan hover:underline" onClick={() => setShowPhone(true)}>
          Show number
        </button>
      ),
    },
    { key: 'linkedin', label: 'LinkedIn', value: 'arayik-hambardzumyan', href: profile.linkedin },
    { key: 'github', label: 'GitHub', value: profile.github.replace('https://github.com/', ''), href: profile.github },
    { key: 'location', label: 'Location', value: profile.location },
  ]

  return (
  <div className="mt-12 grid gap-4 sm:grid-cols-2">
    {items.map((it, i) => (
      <Reveal key={it.key} delay={i * 0.05} className={it.key === 'location' ? 'sm:col-span-2' : ''}>
        <div className="spot-card flex items-center gap-4 p-5">
          <ContactIcon name={it.key} />

          <div className="min-w-0 flex-1">
            <p className="text-sm text-muted">{it.label}</p>

            {it.href ? (
              <a
                href={it.href}
                rel="noreferrer"
                className="block truncate font-medium hover:text-cyan"
                target={it.href.startsWith('http') ? '_blank' : undefined}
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
  )
}
