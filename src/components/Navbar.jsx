import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData'

/**
 * Sticky glassmorphic top navigation with active-section tracking and mobile drawer.
 */
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('#home')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24)

      const sections = NAV_LINKS.map((item) =>
        document.querySelector(item.href)
      ).filter(Boolean)

      const scrollOffset = window.scrollY + 140
      for (let i = sections.length - 1; i >= 0; i -= 1) {
        const section = sections[i]
        if (section.offsetTop <= scrollOffset) {
          setActiveSection(`#${section.id}`)
          break
        }
      }
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const handleNavClick = (event, href) => {
    setIsOpen(false)
    if (!href || !href.startsWith('#')) return

    const target = document.querySelector(href)
    if (!target) return

    event.preventDefault()
    setActiveSection(href)

    const headerHeight = 76
    const targetTop = target.getBoundingClientRect().top + window.scrollY - headerHeight
    window.scrollTo({
      top: Math.max(0, targetTop),
      behavior: 'smooth',
    })
    window.history.replaceState(null, '', href)
  }

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${scrolled
        ? 'glass-nav shadow-sm'
        : 'border-b border-transparent bg-transparent'
        }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3.5 sm:px-6 sm:py-4 lg:px-8"
      >
        {/* Brand Logo: RD */}
        <a
          href="#home"
          onClick={(event) => handleNavClick(event, '#home')}
          className="group flex items-center gap-3 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-1)]"
        >
          <span className="accent-btn flex h-10 w-10 items-center justify-center rounded-xl font-display text-lg font-bold tracking-tight transition-transform duration-300 group-hover:scale-105">
            {PERSONAL_INFO.initials}
          </span>
          <span className="hidden font-display text-sm font-semibold tracking-wide text-[var(--ink-primary)] sm:inline-block">
            {PERSONAL_INFO.name}
          </span>
        </a>

        {/* Desktop Nav Links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(event) => handleNavClick(event, link.href)}
                  className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${isActive
                    ? 'text-[var(--accent-1)]'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-pill)]"
                    />
                  )}
                </a>
              </li>
            )
          })}
        </ul>

        {/* Desktop Download Resume + Mobile Menu Trigger */}
        <div className="flex items-center gap-3">
          <a
            href={PERSONAL_INFO.resumePath}
            download="Rinkal_Dholariya_Resume.pdf"
            className="accent-btn hidden items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 sm:inline-flex"
          >
            <Download className="h-4 w-4" />
            <span>Download Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-nav-menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface-solid)] text-[var(--ink-primary)] transition-colors lg:hidden"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="glass-nav absolute left-0 right-0 top-full z-40 max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-[var(--border-subtle)] shadow-lg lg:hidden"
          >
            <div className="mx-auto max-w-7xl space-y-1 px-4 pb-6 pt-4 sm:px-6">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(event) => handleNavClick(event, link.href)}
                    className={`block rounded-xl px-4 py-3 text-base font-medium transition-colors ${isActive
                      ? 'border border-[var(--border-strong)] bg-[var(--bg-pill)] text-[var(--accent-1)]'
                      : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--ink-primary)]'
                      }`}
                  >
                    {link.label}
                  </a>
                )
              })}
              <div className="pt-3">
                <a
                  href={PERSONAL_INFO.resumePath}
                  download="Rinkal_Dholariya_Resume.pdf"
                  onClick={() => setIsOpen(false)}
                  className="accent-btn flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
