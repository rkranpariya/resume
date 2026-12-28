import { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ThemeSwitcher from './components/ThemeSwitcher'
import { DEFAULT_THEME_ID, PORTFOLIO_THEMES } from './data/themes'

const STORAGE_KEY = 'rd-portfolio-theme'

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      if (PORTFOLIO_THEMES.some((item) => item.id === saved)) {
        return saved
      }
    }
    return DEFAULT_THEME_ID
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    window.localStorage.setItem(STORAGE_KEY, theme)
  }, [theme])

  return (
    <MotionConfig reducedMotion="user">
      <div className="theme-canvas relative min-h-screen overflow-x-clip">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
        </main>
        <Footer />
        <ThemeSwitcher activeTheme={theme} onSelectTheme={setTheme} />
      </div>
    </MotionConfig>
  )
}
