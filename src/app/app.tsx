import {useEffect} from 'react'
import {motion, AnimatePresence} from 'motion/react'
import {Route, Routes, useLocation} from 'react-router'
import {profile} from '@/constants/cv'
import {ContactRoute} from '@/routes/contact'
import {ProjectsRoute} from '@/routes/projects'
import {NotFoundRoute} from '@/routes/not-found'
import {IntroductionRoute} from '@/routes/introduction'
import {Spotlight, SiteFooter, SiteHeader} from '@/features/site-shell'

// App shell and route table (the web equivalent of an Expo Router _layout.tsx).
export function App() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [location.pathname])

  return (
    <>
      <Spotlight />

      <div className="relative z-10 flex min-h-svh flex-col">
        <SiteHeader name={profile.name} />

        <AnimatePresence mode="wait">
          <motion.main
            key={location.pathname}
            exit={{ y: -12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            initial={{ y: 12, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="mx-auto w-full max-w-5xl flex-1 px-5"
          >
            <Routes location={location}>
              <Route path="/" element={<IntroductionRoute />} />

              <Route path="/projects" element={<ProjectsRoute />} />

              <Route path="/contact" element={<ContactRoute />} />

              <Route path="*" element={<NotFoundRoute />} />
            </Routes>
          </motion.main>
        </AnimatePresence>

        <SiteFooter name={profile.name} />
      </div>
    </>
  )
}
