import { ArrowUp, Github } from 'lucide-react'
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData'

/**
 * Footer with RD brand mark, section links, GitHub link, copyright, and back-to-top action.
 */
export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer
      style={{ backgroundColor: 'var(--bg-canvas-alt)' }}
      className="border-t border-[var(--border-subtle)] pb-20 pt-12 transition-colors duration-300 md:py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row md:gap-8">
          {/* RD Logo & Title */}
          <a
            href="#home"
            className="flex items-center gap-3 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-1)]"
          >
            <span className="accent-btn flex h-10 w-10 items-center justify-center rounded-xl font-display text-lg font-bold">
              {PERSONAL_INFO.initials}
            </span>
            <div>
              <p className="font-display text-sm font-bold text-[var(--ink-primary)]">
                {PERSONAL_INFO.name}
              </p>
              <p className="text-xs text-[var(--ink-muted)]">{PERSONAL_INFO.role}</p>
            </div>
          </a>

          {/* Footer Navigation Links */}
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap justify-center gap-x-6 gap-y-2"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent-1)]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* GitHub & Back to Top */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Rinkal Dholariya GitHub"
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface-solid)] px-3.5 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:text-[var(--accent-1)]"
            >
              <Github className="h-4 w-4 text-[var(--accent-1)]" />
              <span>GitHub</span>
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface-solid)] px-3.5 text-sm font-medium text-[var(--ink-primary)] transition-all hover:-translate-y-0.5 hover:text-[var(--accent-2)]"
            >
              <ArrowUp className="h-4 w-4 text-[var(--accent-2)]" />
              <span>Back to top</span>
            </button>
          </div>
        </div>

        <div className="mt-8 border-t border-[var(--border-subtle)] pt-6 text-center text-xs text-[var(--ink-muted)] sm:flex sm:items-center sm:justify-between sm:text-left">
          <p>Copyright &copy; 2026 {PERSONAL_INFO.name}. All rights reserved.</p>
          <p className="mt-2 sm:mt-0">{PERSONAL_INFO.location}</p>
        </div>
      </div>
    </footer>
  )
}
