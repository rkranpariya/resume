import { motion } from 'framer-motion'
import { Briefcase, Code2, Layers, MapPin } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { PERSONAL_INFO } from '../data/portfolioData'

const ABOUT_CARDS = [
  {
    icon: MapPin,
    label: 'Location',
    value: PERSONAL_INFO.location,
    accent: 'text-[var(--accent-1)] bg-[var(--bg-pill)] border-[var(--border-subtle)]',
  },
  {
    icon: Briefcase,
    label: 'Experience',
    value: `${PERSONAL_INFO.experience} Hands-On`,
    accent: 'text-[var(--accent-2)] bg-[color-mix(in_srgb,var(--accent-2)_12%,transparent)] border-[color-mix(in_srgb,var(--accent-2)_28%,transparent)]',
  },
  {
    icon: Code2,
    label: 'Frontend Stack',
    value: 'React.js, JS & Tailwind CSS',
    accent: 'text-[var(--accent-3)] bg-[color-mix(in_srgb,var(--accent-3)_12%,transparent)] border-[color-mix(in_srgb,var(--accent-3)_28%,transparent)]',
  },
  {
    icon: Layers,
    label: 'E-Commerce',
    value: 'Shopify Liquid Customization',
    accent: 'text-[var(--accent-1)] bg-[color-mix(in_srgb,var(--accent-1)_12%,transparent)] border-[color-mix(in_srgb,var(--accent-1)_28%,transparent)]',
  },
]

/**
 * About section introducing Rinkal Dholariya's background, focus areas, and key highlights.
 */
export default function About() {
  return (
    <section id="about" className="relative py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Crafting Clean, Responsive Web Experiences"
          subtitle="Bridging thoughtful UI design with reliable frontend engineering and Shopify e-commerce customization."
        />

        <div className="grid items-stretch gap-6 sm:gap-8 lg:grid-cols-12">
          {/* Narrative Card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="glass-card gradient-border flex min-w-0 flex-col justify-between rounded-3xl p-5 sm:p-8 lg:col-span-7 lg:p-9"
          >
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-pill)] px-3.5 py-1 text-xs font-semibold text-[var(--accent-1)]">
                <span>{PERSONAL_INFO.role}</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl">
                Turning ideas into modern, user-friendly interfaces
              </h3>
              <p className="mt-5 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
                {PERSONAL_INFO.aboutSummary}
              </p>
              <p className="mt-4 text-base leading-relaxed text-[var(--ink-muted)]">
                Whether building reusable component systems in React.js, styling pixel-precise
                responsive layouts with Tailwind CSS and Bootstrap, or customizing Shopify Liquid
                storefronts, my focus is always on clarity, speed, and intuitive user experience.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-[var(--border-subtle)] pt-6">
              {[
                'Responsive Design',
                'Clean UI Architecture',
                'Shopify Storefronts',
                'Modern JavaScript',
              ].map((pill) => (
                <span
                  key={pill}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-solid)] px-3 py-1.5 text-xs font-medium text-[var(--ink-secondary)]"
                >
                  {pill}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Highlight Tiles */}
          <div className="grid min-w-0 gap-4 sm:grid-cols-2 lg:col-span-5">
            {ABOUT_CARDS.map((card, index) => {
              const Icon = card.icon
              return (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="glass-card flex min-w-0 flex-col justify-between rounded-2xl p-5 transition-all duration-300 hover:border-[var(--border-strong)] xl:p-6"
                >
                  <div
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${card.accent}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="mt-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                      {card.label}
                    </p>
                    <p className="mt-1.5 font-display text-base font-semibold text-[var(--ink-primary)]">
                      {card.value}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
