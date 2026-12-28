import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Github, MapPin, Sparkles } from 'lucide-react'
import heroIllustration from '../assets/hero-developer.svg'
import { ANIMATED_ROLES, PERSONAL_INFO } from '../data/portfolioData'

/**
 * Hero section featuring animated aurora gradient orbs, cycling role title, CTA buttons, and developer illustration.
 */
export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ANIMATED_ROLES.length)
    }, 2800)
    return () => clearInterval(interval)
  }, [])

  return (
    <section
      id="home"
      className="relative overflow-hidden pb-16 pt-8 sm:pb-24 sm:pt-14 lg:pb-32 lg:pt-20"
    >
      {/* Animated Ambient Aurora Orbs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <motion.div
          animate={{ x: [0, 32, 0], y: [0, -24, 0], scale: [1, 1.08, 1] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
          style={{ backgroundColor: 'var(--orb-1)' }}
          className="absolute -left-24 top-8 h-80 w-80 rounded-full blur-[110px] sm:h-[440px] sm:w-[440px]"
        />
        <motion.div
          animate={{ x: [0, -28, 0], y: [0, 28, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
          style={{ backgroundColor: 'var(--orb-2)' }}
          className="absolute -right-24 bottom-0 h-80 w-80 rounded-full blur-[110px] sm:h-[440px] sm:w-[440px]"
        />
        <motion.div
          animate={{ x: [0, 20, 0], y: [0, 20, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          style={{ backgroundColor: 'var(--orb-3)' }}
          className="absolute left-1/3 top-1/3 h-72 w-72 rounded-full blur-[120px]"
        />
        <div className="theme-grid absolute inset-0 bg-[size:44px_44px] opacity-80 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column: Text & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="min-w-0 lg:col-span-7"
        >
          <div className="mb-6 inline-flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-pill)] px-4 py-1.5 text-xs font-semibold tracking-wide text-[var(--accent-1)]">
              <Sparkles className="h-3.5 w-3.5 text-[var(--accent-2)]" />
              Available for Frontend &amp; Shopify Projects
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-solid)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink-secondary)] shadow-sm">
              <MapPin className="h-3.5 w-3.5 text-[var(--accent-3)]" />
              {PERSONAL_INFO.location}
            </span>
          </div>

          <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-[var(--ink-primary)] sm:text-5xl lg:text-6xl">
            Hi, I&apos;m{' '}
            <span className="gradient-text block sm:inline">
              {PERSONAL_INFO.name}
            </span>
          </h1>

          {/* Animated Role Switcher */}
          <div className="mt-4 flex h-10 items-center gap-2 sm:h-12 sm:gap-2.5">
            <span className="shrink-0 text-base font-semibold text-[var(--accent-2)] sm:text-2xl">
              &lt;
            </span>
            <div className="relative flex h-full min-w-0 flex-1 items-center overflow-hidden sm:min-w-[270px] sm:flex-none">
              <AnimatePresence mode="wait">
                <motion.span
                  key={ANIMATED_ROLES[roleIndex]}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="whitespace-nowrap font-display text-lg font-semibold text-[var(--accent-1)] sm:text-2xl"
                >
                  {ANIMATED_ROLES[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
            <span className="shrink-0 text-base font-semibold text-[var(--accent-2)] sm:text-2xl">
              /&gt;
            </span>
          </div>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
            {PERSONAL_INFO.heroDescription}
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href="#projects"
              className="accent-btn group inline-flex items-center gap-2.5 rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 sm:px-6 sm:py-3.5 sm:text-base"
            >
              <span>View My Work</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface-solid)] px-5 py-3 text-sm font-semibold text-[var(--ink-primary)] shadow-sm transition-all duration-300 hover:-translate-y-0.5 sm:px-6 sm:py-3.5 sm:text-base"
            >
              <span>Contact Me</span>
            </a>

            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Rinkal Dholariya GitHub Profile"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-solid)] px-4 py-3 text-sm font-medium text-[var(--ink-secondary)] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-1)] hover:text-[var(--ink-primary)] sm:py-3.5"
            >
              <Github className="h-5 w-5 text-[var(--accent-1)]" />
              <span>GitHub</span>
            </a>
          </div>

          {/* Quick Stats Strip */}
          <div className="mt-9 grid max-w-lg grid-cols-3 gap-3 border-t border-[var(--border-subtle)] pt-6 sm:mt-10 sm:gap-4 sm:pt-7">
            <div>
              <p className="font-display text-lg font-bold text-[var(--ink-primary)] sm:text-3xl">
                {PERSONAL_INFO.experience}
              </p>
              <p className="mt-1 text-[11px] leading-snug text-[var(--ink-muted)] sm:text-sm">
                Hands-on Experience
              </p>
            </div>
            <div>
              <p className="font-display text-lg font-bold text-[var(--ink-primary)] sm:text-3xl">
                7+
              </p>
              <p className="mt-1 text-[11px] leading-snug text-[var(--ink-muted)] sm:text-sm">
                Core Technologies
              </p>
            </div>
            <div>
              <p className="font-display text-lg font-bold text-[var(--ink-primary)] sm:text-3xl">
                3
              </p>
              <p className="mt-1 text-[11px] leading-snug text-[var(--ink-muted)] sm:text-sm">
                Featured Projects
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Developer Illustration Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
          className="relative min-w-0 lg:col-span-5"
        >
          <div className="glass-card gradient-border relative rounded-3xl p-4 sm:p-6">
            <motion.img
              src={heroIllustration}
              alt="Frontend and Shopify developer workstation illustration"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="h-auto w-full rounded-2xl object-contain"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
