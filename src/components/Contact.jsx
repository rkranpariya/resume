import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  AlertCircle,
  Check,
  Copy,
  Github,
  Info,
  MapPin,
  Send,
} from 'lucide-react'
import SectionHeading from './SectionHeading'
import { PERSONAL_INFO } from '../data/portfolioData'

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

function validateContactForm(values) {
  const errors = {}

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.'
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.'
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please enter a subject.'
  } else if (values.subject.trim().length < 3) {
    errors.subject = 'Subject must be at least 3 characters.'
  }

  if (!values.message.trim()) {
    errors.message = 'Please write a message.'
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters.'
  }

  return errors
}

/**
 * Contact section with client-side validation and transparent static-site status feedback.
 */
export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [validatedPayload, setValidatedPayload] = useState(null)
  const [copied, setCopied] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    const updated = { ...formData, [name]: value }
    setFormData(updated)

    if (touched[name]) {
      const nextErrors = validateContactForm(updated)
      setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }))
    }
    if (validatedPayload) {
      setValidatedPayload(null)
    }
  }

  const handleBlur = (event) => {
    const { name } = event.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    const nextErrors = validateContactForm(formData)
    setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const validationErrors = validateContactForm(formData)
    setErrors(validationErrors)
    setTouched({
      name: true,
      email: true,
      subject: true,
      message: true,
    })

    if (Object.keys(validationErrors).length > 0) {
      setValidatedPayload(null)
      return
    }

    setValidatedPayload({
      name: formData.name.trim(),
      email: formData.email.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
    })
    setCopied(false)
  }

  const handleCopyMessage = async () => {
    if (!validatedPayload || !navigator.clipboard) return
    const formatted = [
      `Name: ${validatedPayload.name}`,
      `Email: ${validatedPayload.email}`,
      `Subject: ${validatedPayload.subject}`,
      `Message:\n${validatedPayload.message}`,
    ].join('\n')

    try {
      await navigator.clipboard.writeText(formatted)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  const inputBaseClass =
    'w-full rounded-xl border bg-[var(--bg-surface-solid)] px-4 py-3 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] transition-colors focus:outline-none focus:ring-2'

  return (
    <section id="contact" className="relative py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Contact Me"
          subtitle="Interested in collaborating on a frontend or Shopify project? Let’s connect."
        />

        <div className="grid gap-6 sm:gap-8 lg:grid-cols-12">
          {/* Left Info Panel */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="glass-card gradient-border flex min-w-0 flex-col justify-between rounded-3xl p-5 sm:p-8 lg:col-span-5"
          >
            <div>
              <h3 className="font-display text-2xl font-bold text-[var(--ink-primary)]">
                Let&apos;s build something great together
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                I&apos;m open to frontend web development opportunities, React.js UI work, and
                Shopify Liquid theme customization projects.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-solid)] p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-pill)] text-[var(--accent-1)]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                      Location
                    </p>
                    <p className="mt-1 font-medium text-[var(--ink-primary)]">
                      {PERSONAL_INFO.location}
                    </p>
                  </div>
                </div>

                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-solid)] p-4 transition-colors hover:border-[var(--border-strong)]"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[color-mix(in_srgb,var(--accent-2)_28%,transparent)] bg-[color-mix(in_srgb,var(--accent-2)_12%,transparent)] text-[var(--accent-2)] transition-transform group-hover:scale-105">
                    <Github className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                      GitHub Profile
                    </p>
                    <p className="mt-1 break-all font-medium text-[var(--ink-primary)] group-hover:text-[var(--accent-1)]">
                      github.com/rkranpariya
                    </p>
                  </div>
                </a>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-solid)] p-4 text-xs leading-relaxed text-[var(--ink-muted)]">
              <span className="font-semibold text-[var(--ink-primary)]">Note:</span> This portfolio
              runs as a static frontend application. The contact form validates all fields locally
              without a backend email server.
            </div>
          </motion.div>

          {/* Right Form Panel */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="glass-card gradient-border min-w-0 rounded-3xl p-5 sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                {/* Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-sm font-medium text-[var(--ink-primary)]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    className={`${inputBaseClass} ${
                      errors.name
                        ? 'border-rose-500 focus:ring-rose-500/20'
                        : 'border-[var(--border-strong)] focus:border-[var(--accent-1)] focus:ring-[var(--accent-1)]/20'
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="name-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-sm font-medium text-[var(--ink-primary)]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    className={`${inputBaseClass} ${
                      errors.email
                        ? 'border-rose-500 focus:ring-rose-500/20'
                        : 'border-[var(--border-strong)] focus:border-[var(--accent-1)] focus:ring-[var(--accent-1)]/20'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="email-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-sm font-medium text-[var(--ink-primary)]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Project inquiry or collaboration"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'subject-error' : undefined}
                  className={`${inputBaseClass} ${
                    errors.subject
                      ? 'border-rose-500 focus:ring-rose-500/20'
                      : 'border-[var(--border-strong)] focus:border-[var(--accent-1)] focus:ring-[var(--accent-1)]/20'
                  }`}
                />
                {errors.subject && (
                  <p
                    id="subject-error"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-medium text-[var(--ink-primary)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Tell me about your website or Shopify project..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  className={`${inputBaseClass} resize-y ${
                    errors.message
                      ? 'border-rose-500 focus:ring-rose-500/20'
                      : 'border-[var(--border-strong)] focus:border-[var(--accent-1)] focus:ring-[var(--accent-1)]/20'
                  }`}
                />
                {errors.message && (
                  <p
                    id="message-error"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="accent-btn inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 sm:w-auto"
              >
                <Send className="h-4 w-4" />
                <span>Send Message</span>
              </button>

              {/* Honest static-form feedback after validation passes */}
              {validatedPayload && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  role="status"
                  className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-pill)] p-4 text-sm text-[var(--ink-primary)]"
                >
                  <div className="flex items-start gap-3">
                    <Info className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-1)]" />
                    <div className="space-y-3">
                      <p className="leading-relaxed text-[var(--ink-secondary)]">
                        <span className="font-semibold text-[var(--ink-primary)]">
                          Form validated successfully.
                        </span>{' '}
                        No backend email service is configured on this static site yet, so this
                        message has not been transmitted. You can copy your formatted message or
                        connect directly on GitHub.
                      </p>
                      <div className="flex flex-wrap gap-2.5">
                        <button
                          type="button"
                          onClick={handleCopyMessage}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface-solid)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-1)] transition-colors hover:bg-[var(--bg-hover)]"
                        >
                          {copied ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-600" />
                              <span>Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>Copy Message</span>
                            </>
                          )}
                        </button>
                        <a
                          href={PERSONAL_INFO.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[color-mix(in_srgb,var(--accent-2)_28%,transparent)] bg-[var(--bg-surface-solid)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-2)] transition-colors hover:bg-[color-mix(in_srgb,var(--accent-2)_12%,transparent)]"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>Visit GitHub</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
