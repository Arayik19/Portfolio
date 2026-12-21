import {useState} from 'react'
import {motion, AnimatePresence} from 'motion/react'

export function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))

  const toggle = () => {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light')
    } catch {
      /* storage unavailable: theme still applies for this visit */
    }
  }

  return (
    <button
      type="button"
      aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      className="grid size-10 place-items-center overflow-hidden rounded-full border border-line bg-surface text-ink transition-colors hover:border-cyan"
      onClick={toggle}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.svg
          key={dark ? 'moon' : 'sun'}
          width="18"
          fill="none"
          height="18"
          strokeWidth="2"
          aria-hidden="true"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          transition={{ duration: 0.2 }}
          animate={{ y: 0, rotate: 0, opacity: 1 }}
          exit={{ y: -14, opacity: 0, rotate: 40 }}
          initial={{ y: 14, opacity: 0, rotate: -40 }}
        >
          {dark ? (
            <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
          ) : (
            <>
              <circle r="4" cx="12" cy="12" />

              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </>
          )}
        </motion.svg>
      </AnimatePresence>
    </button>
  )
}
