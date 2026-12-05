import { motion } from 'motion/react'
import { NavLink } from 'react-router'
import { profile } from '../data/cv'
import { ThemeToggle } from './ThemeToggle'

const links = [
  { to: '/', label: 'Introduction' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
]

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-bg/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-5">
        <NavLink to="/" className="flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight">
          <span className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-cyan to-coral text-sm font-bold text-white">
            AH
          </span>
          <span className="hidden sm:inline">{profile.name.split(' ')[0]}</span>
        </NavLink>

        <nav aria-label="Main" className="flex items-center gap-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `relative rounded-full px-3 py-2 text-sm font-medium transition-colors sm:px-4 ${
                  isActive ? 'text-ink' : 'text-muted hover:text-ink'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full border border-line bg-surface"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  {l.label}
                </>
              )}
            </NavLink>
          ))}
          <div className="ml-1 sm:ml-2">
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </header>
  )
}
