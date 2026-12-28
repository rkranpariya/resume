import { motion } from 'framer-motion'
import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { EXPERIENCE_ITEMS } from '../data/portfolioData'

/**
 * Experience timeline highlighting frontend web development and Shopify Liquid work.
 */
export default function Experience() {
  return (
    <section id="experience" className="relative py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Journey"
          title="Experience"
          subtitle="Focused hands-on experience building responsive user interfaces, React components, and Shopify storefronts."
        />

        <div className="relative space-y-8 before:absolute before:left-5 before:top-4 before:h-[calc(100%-2rem)] before:w-0.5 before:bg-gradient-to-b before:from-[var(--accent-1)] before:via-[var(--accent-2)] before:to-transparent sm:before:left-8">
          {EXPERIENCE_ITEMS.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.55, delay: index * 0.1 }}
              className="relative pl-12 sm:pl-20"
            >
              {/* Timeline node icon */}
              <div className="absolute left-0 top-6 flex h-10 w-10 items-center justify-center rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface-solid)] text-[var(--accent-1)] shadow-md sm:left-2 sm:h-12 sm:w-12">
                <Briefcase className="h-5 w-5" />
              </div>

              <div className="glass-card gradient-border rounded-3xl p-5 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3 sm:gap-4">
                  <div className="min-w-0">
                    <h3 className="font-display text-xl font-bold text-[var(--ink-primary)] sm:text-2xl">
                      {item.title}
                    </h3>
                    <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-[var(--ink-muted)]">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent-1)]">
                        <Calendar className="h-4 w-4" />
                        {item.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-4 w-4 text-[var(--accent-2)]" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <span className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-pill)] px-3.5 py-1 text-xs font-semibold text-[var(--accent-1)]">
                    Frontend &amp; Shopify
                  </span>
                </div>

                <p className="mt-5 text-base leading-relaxed text-[var(--ink-secondary)]">
                  {item.summary}
                </p>

                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {item.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-solid)] p-3.5 text-sm leading-relaxed text-[var(--ink-secondary)]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-3)]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
