import { motion } from 'framer-motion'
import {
  FaBootstrap,
  FaCss3Alt,
  FaHtml5,
  FaReact,
  FaShopify,
} from 'react-icons/fa'
import { SiJavascript, SiTailwindcss } from 'react-icons/si'
import SectionHeading from './SectionHeading'
import { SKILLS } from '../data/portfolioData'

const SKILL_ICON_MAP = {
  HTML5: FaHtml5,
  CSS3: FaCss3Alt,
  JavaScript: SiJavascript,
  'React.js': FaReact,
  Bootstrap: FaBootstrap,
  'Tailwind CSS': SiTailwindcss,
  'Shopify Liquid': FaShopify,
}

/**
 * Animated skill cards grid showcasing Rinkal's core frontend and Shopify technologies.
 */
export default function Skills() {
  return (
    <section id="skills" className="relative py-16 sm:py-24 lg:py-28">
      <div
        aria-hidden="true"
        style={{ backgroundColor: 'var(--orb-2)' }}
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-96 w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55 blur-[130px]"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Tech Stack"
          title="Skills &amp; Technologies"
          subtitle="The core frontend languages, styling frameworks, and e-commerce tools I use to build modern web experiences."
        />

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
          {SKILLS.map((skill, index) => {
            const Icon = SKILL_ICON_MAP[skill.name]
            return (
              <motion.article
                key={skill.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                whileHover={{ y: -6 }}
                className={`group glass-card relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:border-[var(--border-strong)] hover:shadow-xl ${skill.glow}`}
              >
                <span
                  aria-hidden="true"
                  style={{
                    background:
                      'linear-gradient(90deg, var(--accent-1), var(--accent-2), var(--accent-3))',
                  }}
                  className="absolute inset-x-0 top-0 h-1 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                <div className="flex items-start justify-between gap-3">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border bg-gradient-to-br transition-transform duration-300 group-hover:scale-110 sm:h-14 sm:w-14 ${skill.accent}`}
                  >
                    {Icon && <Icon className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />}
                  </div>
                  <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-solid)] px-2.5 py-1 text-right text-[11px] font-medium text-[var(--ink-muted)]">
                    {skill.category}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-1)]">
                  {skill.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {skill.description}
                </p>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
