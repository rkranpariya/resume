import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Palette } from 'lucide-react'
import { PORTFOLIO_THEMES } from '../data/themes'

/**
 * Floating live color-palette switcher allowing instant previews of 4 unique themes.
 */
export default function ThemeSwitcher({ activeTheme, onSelectTheme }) {
  const [open, setOpen] = useState(false)
  const current =
    PORTFOLIO_THEMES.find((item) => item.id === activeTheme) || PORTFOLIO_THEMES[0]

  return (
    <div className="fixed bottom-4 right-4 z-40 flex max-w-[calc(100vw-2rem)] flex-col items-end gap-2.5 sm:bottom-5 sm:right-5">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="glass-card gradient-border w-60 max-w-full rounded-2xl p-3 shadow-xl"
            role="menu"
            aria-label="Choose color palette"
          >
            <p className="mb-2 px-1 text-[11px] font-bold uppercase tracking-wider text-[var(--ink-muted)]">
              Color Palettes
            </p>
            <div className="space-y-1.5">
              {PORTFOLIO_THEMES.map((theme) => {
                const isSelected = theme.id === activeTheme
                return (
                  <button
                    key={theme.id}
                    type="button"
                    role="menuitemradio"
                    aria-checked={isSelected}
                    onClick={() => {
                      onSelectTheme(theme.id)
                      setOpen(false)
                    }}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-semibold transition-all ${
                      isSelected
                        ? 'bg-[var(--bg-pill)] text-[var(--ink-primary)]'
                        : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-hover)]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="flex -space-x-1">
                        {theme.swatches.map((hex) => (
                          <span
                            key={hex}
                            className="h-3.5 w-3.5 rounded-full border border-[var(--bg-surface-solid)] shadow-sm"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </span>
                      <span>{theme.name}</span>
                    </span>
                    {isSelected && (
                      <Check className="h-3.5 w-3.5 text-[var(--accent-1)]" />
                    )}
                  </button>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Toggle unique color theme switcher"
        className="glass-card gradient-border flex items-center gap-2.5 rounded-full px-4 py-2.5 text-xs font-semibold text-[var(--ink-primary)] shadow-lg transition-transform hover:-translate-y-0.5"
      >
        <Palette className="h-4 w-4 text-[var(--accent-1)]" />
        <span className="hidden sm:inline">{current.name}</span>
        <span className="flex -space-x-1">
          {current.swatches.map((hex) => (
            <span
              key={hex}
              className="h-3 w-3 rounded-full border border-[var(--bg-surface-solid)]"
              style={{ backgroundColor: hex }}
            />
          ))}
        </span>
      </button>
    </div>
  )
}
