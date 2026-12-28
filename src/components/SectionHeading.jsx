import { motion } from 'framer-motion'

/**
 * Consistent animated heading block shared across portfolio sections.
 */
export default function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className="mx-auto mb-10 max-w-2xl text-center sm:mb-14"
    >
      {eyebrow && (
        <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-pill)] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-1)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-2)]" />
          {eyebrow}
        </span>
      )}
      <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
