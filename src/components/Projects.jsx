import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Eye, Github, X } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { PROJECTS } from '../data/portfolioData'

/**
 * Projects showcase with animated cards, GitHub links, and an interactive quick-view modal.
 */
export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null)

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setSelectedProject(null)
      }
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [])

  return (
    <section id="projects" className="relative py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Featured Projects"
          subtitle="Selected responsive websites and e-commerce storefront projects built with clean frontend architecture."
        />

        <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className={`group glass-card gradient-border relative flex flex-col overflow-hidden rounded-3xl transition-shadow duration-300 hover:shadow-xl ${project.glowClass || ''}`}
            >
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 z-10 h-1 bg-gradient-to-r opacity-75 transition-opacity duration-300 group-hover:opacity-100 ${project.topBarClass || 'from-[var(--accent-1)] to-[var(--accent-2)]'}`}
              />
              {/* Preview Image */}
              <div className="relative aspect-[16/10] overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-canvas-alt)]">
                <img
                  src={project.image}
                  alt={`${project.title} project preview`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Card Content */}
              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-2)]">
                    {project.subtitle}
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl font-bold text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-1)]">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {project.description}
                  </p>

                  {/* Technology Badges */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-lg border px-2.5 py-1 text-xs font-medium ${project.accentClass || 'border-[var(--border-subtle)] bg-[var(--bg-pill)] text-[var(--accent-1)]'}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Action Buttons */}
                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-5">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="accent-btn inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-300"
                  >
                    <Eye className="h-4 w-4 shrink-0" />
                    <span>View Project</span>
                  </button>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} source code on GitHub`}
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface-solid)] px-4 py-2.5 text-sm font-semibold text-[var(--ink-primary)] transition-colors duration-200 hover:border-[var(--accent-1)] hover:text-[var(--accent-1)]"
                  >
                    <Github className="h-4 w-4 shrink-0 text-[var(--accent-1)]" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-3 backdrop-blur-md sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(event) => event.stopPropagation()}
              className="glass-card gradient-border relative max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-[var(--bg-surface-solid)] p-5 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface-solid)] text-[var(--ink-primary)] shadow-sm transition-colors hover:text-[var(--accent-1)] sm:right-5 sm:top-5"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
                <img
                  src={selectedProject.image}
                  alt={`${selectedProject.title} detailed preview`}
                  className="h-auto w-full object-cover"
                />
              </div>

              <div className="mt-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-2)]">
                  {selectedProject.subtitle}
                </span>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-display text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                  {selectedProject.details}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-pill)] px-3 py-1 text-xs font-medium text-[var(--accent-1)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <ul className="mt-6 space-y-2.5">
                  {selectedProject.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-sm text-[var(--ink-secondary)]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-3)]" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-col-reverse gap-3 border-t border-[var(--border-subtle)] pt-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-end">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface-solid)] px-4 py-2.5 text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)] sm:w-auto"
                  >
                    Close
                  </button>
                  <a
                    href={selectedProject.viewproject}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="accent-btn inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all sm:w-auto"
                  >
                    <Github className="h-4 w-4" />
                    <span>Open GitHub Repository</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
