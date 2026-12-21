import {Link} from 'react-router'

type PrimaryLinkProps = { to: string; children: string }

export function PrimaryLink({ to, children }: PrimaryLinkProps) {
  return (
    <Link
      to={to}
      className="inline-flex h-11 items-center rounded-full bg-gradient-to-r from-cyan to-coral px-6 text-sm font-semibold text-white shadow-lg shadow-cyan/20 transition-transform hover:-translate-y-0.5"
    >
      {children}
    </Link>
  )
}
