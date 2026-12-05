import { AnimatePresence, motion } from 'motion/react'
import { useEffect } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router'
import { Header } from './components/Header'
import { Spotlight } from './components/Spotlight'
import { profile } from './data/cv'
import { Contact } from './pages/Contact'
import { Introduction } from './pages/Introduction'
import { Projects } from './pages/Projects'

export default function App() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [location.pathname])

  return (
    <>
      <Spotlight />
      <div className="relative z-10 flex min-h-svh flex-col">
        <Header />
        <AnimatePresence mode="wait">
          <motion.main
            key={location.pathname}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="mx-auto w-full max-w-5xl flex-1 px-5"
          >
            <Routes location={location}>
              <Route path="/" element={<Introduction />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </motion.main>
        </AnimatePresence>
        <footer className="border-t border-line/70 py-8 text-center text-sm text-muted">
          © {new Date().getFullYear()} {profile.name}. Built with React, TypeScript, Tailwind CSS and Motion.
        </footer>
      </div>
    </>
  )
}

function NotFound() {
  return (
    <section className="py-24 text-center">
      <h1 className="font-display text-5xl font-bold text-gradient">404</h1>
      <p className="mt-3 text-muted">This page doesn't exist.</p>
      <Link to="/" className="mt-6 inline-block font-medium text-cyan hover:underline">
        Back to introduction
      </Link>
    </section>
  )
}
