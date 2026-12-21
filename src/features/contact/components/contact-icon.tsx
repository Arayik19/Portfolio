import {contactIcons} from '../constants'

type ContactIconProps = { name: string }

export function ContactIcon({ name }: ContactIconProps) {
  return (
    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-cyan/15 to-coral/15 text-cyan">
      <svg width="20" fill="none" height="20" strokeWidth="1.8" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        {contactIcons[name]}
      </svg>
    </span>
  )
}
