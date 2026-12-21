import type {ReactNode} from 'react'

type IconLinkProps = { href: string; label: string; children: ReactNode }

export function IconLink({ href, label, children }: IconLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="rounded-full p-1.5 transition-colors hover:bg-cyan/10 hover:text-cyan"
    >
      <svg fill="none" strokeWidth="2" className="size-4" viewBox="0 0 24 24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        {children}
      </svg>
    </a>
  )
}
