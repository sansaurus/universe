import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import FloatingDecor from './components/decor/FloatingDecor.jsx'
import WelcomePage from './components/welcome/WelcomePage.jsx'
import UniverseHome from './components/universe/UniverseHome.jsx'
import { content } from './data/content.js'

const UNIVERSE_HASH = '#universe'

export default function App() {
  const [screen, setScreen] = useState('welcome')

  useEffect(() => {
    document.title = content.siteTitle
    // A fresh visit (or refresh) always starts at the Welcome page.
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search)
    }
    // Keeps the phone's Back button working inside the site.
    const syncScreen = () =>
      setScreen(window.location.hash === UNIVERSE_HASH ? 'universe' : 'welcome')
    window.addEventListener('popstate', syncScreen)
    return () => window.removeEventListener('popstate', syncScreen)
  }, [])

  const enter = useCallback(() => {
    window.history.pushState({ fromWelcome: true }, '', UNIVERSE_HASH)
    setScreen('universe')
  }, [])

  const goHome = useCallback(() => {
    if (window.history.state?.fromWelcome) window.history.back()
    else setScreen('welcome')
  }, [])

  return (
    // reducedMotion="user" turns off movement for people who ask their device for less of it.
    <MotionConfig reducedMotion="user">
      <div className="paper relative min-h-svh overflow-x-clip">
        <FloatingDecor />
        <AnimatePresence mode="wait" initial={false} onExitComplete={() => window.scrollTo(0, 0)}>
          <motion.main
            key={screen}
            className="relative z-10"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.03 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
          >
            {screen === 'welcome' ? <WelcomePage onEnter={enter} /> : <UniverseHome onHome={goHome} />}
          </motion.main>
        </AnimatePresence>
      </div>
    </MotionConfig>
  )
}
