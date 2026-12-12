'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Check, Download, Smile, X } from 'lucide-react'

type DownloadState = 'idle' | 'loading' | 'success'

const CV_HREF = '/Syed-Muhemin-Ali-Software-Engineer-CV.pdf'
const CV_FILENAME = 'Syed-Muhemin-Ali-Software-Engineer-CV.pdf'

/**
 * Premium glassmorphic Download CV button with animated gradient rim,
 * continuous shine sweep, active download icon animation, and success popup modal.
 */
export function DownloadCvButton() {
  const prefersReducedMotion = useReducedMotion()
  const [status, setStatus] = useState<DownloadState>('idle')
  const [showModal, setShowModal] = useState(false)
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([])

  useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout)
    }
  }, [])

  useEffect(() => {
    if (!showModal) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowModal(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [showModal])

  const handleClick = () => {
    if (status === 'loading') return
    timersRef.current.forEach(clearTimeout)
    setStatus('loading')

    const toSuccess = setTimeout(() => {
      setStatus('success')
      setShowModal(true)
    }, prefersReducedMotion ? 150 : 850)

    const toIdle = setTimeout(() => {
      setStatus('idle')
    }, prefersReducedMotion ? 1800 : 3200)

    const closeModal = setTimeout(() => {
      setShowModal(false)
    }, prefersReducedMotion ? 4500 : 6200)

    timersRef.current = [toSuccess, toIdle, closeModal]
  }

  return (
    <>
      <motion.div
        whileHover={prefersReducedMotion ? undefined : { scale: 1.03, y: -1.5 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="group relative inline-flex rounded-full p-[1.5px] shadow-[0_8px_24px_rgba(59,130,246,0.16)] transition-shadow duration-300 hover:shadow-[0_10px_30px_rgba(59,130,246,0.28)]"
      >
        {/* Subtle Ambient Glow */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-0.5 rounded-full bg-gradient-to-r from-sky-400/40 via-emerald-400/35 to-indigo-400/40 opacity-75 blur-md transition-opacity duration-300 group-hover:opacity-100"
        />

        {/* Animated Rotating Gradient Border */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
        >
          <motion.span
            animate={prefersReducedMotion ? undefined : { rotate: 360 }}
            transition={
              prefersReducedMotion
                ? undefined
                : { duration: 4.5, repeat: Infinity, ease: 'linear' }
            }
            className="absolute -inset-[100%]"
            style={{
              background:
                'conic-gradient(from 0deg, rgba(56,189,248,0.35), rgba(255,255,255,0.95), rgba(16,185,129,0.75), rgba(99,102,241,0.5), rgba(56,189,248,0.35))',
            }}
          />
        </span>

        {/* Glassmorphic Interactive Link */}
        <a
          href={CV_HREF}
          download={CV_FILENAME}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleClick}
          aria-live="polite"
          className="relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full bg-card/90 px-5 py-3 text-sm font-medium text-foreground backdrop-blur-md transition-colors hover:bg-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          {/* Continuous Diagonal Shine Sweep */}
          {!prefersReducedMotion && (
            <motion.span
              aria-hidden="true"
              initial={{ x: '-140%' }}
              animate={{ x: '240%' }}
              transition={{
                duration: 1.35,
                repeat: Infinity,
                repeatDelay: 2.2,
                ease: 'easeInOut',
              }}
              className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-20 bg-gradient-to-r from-transparent via-white/30 to-transparent dark:via-white/20"
            />
          )}

          {/* Active Download Progress Bar */}
          {status === 'loading' && !prefersReducedMotion && (
            <motion.span
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.82, ease: 'easeInOut' }}
              style={{ transformOrigin: 'left' }}
              className="pointer-events-none absolute inset-x-3 bottom-0 h-[2px] rounded-full bg-gradient-to-r from-sky-400 via-emerald-400 to-sky-400"
            />
          )}

          {/* Icon State */}
          <span className="relative flex size-5 shrink-0 items-center justify-center">
            <AnimatePresence mode="wait" initial={false}>
              {status === 'loading' ? (
                <motion.span
                  key="loading"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.15 }}
                  className="relative grid size-5 place-items-center rounded-full bg-sky-500/15 ring-1 ring-sky-400/50"
                >
                  <motion.span
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : { y: [-2, 2.5, -2], opacity: [1, 0.75, 1] }
                    }
                    transition={
                      prefersReducedMotion
                        ? undefined
                        : { duration: 0.52, repeat: Infinity, ease: 'easeInOut' }
                    }
                  >
                    <Download className="size-3.5 text-sky-400" />
                  </motion.span>
                </motion.span>
              ) : status === 'success' ? (
                <motion.span
                  key="success"
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.18 }}
                  className="grid size-5 place-items-center rounded-full bg-emerald-500/15 ring-1 ring-emerald-400/40"
                >
                  <Check className="size-3.5 text-emerald-500" />
                </motion.span>
              ) : (
                <motion.span
                  key="idle"
                  animate={prefersReducedMotion ? undefined : { y: [0, 1.5, 0] }}
                  transition={
                    prefersReducedMotion
                      ? undefined
                      : { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }
                  }
                  className="transition-transform duration-200 group-hover:translate-y-0.5"
                >
                  <Download className="size-4" />
                </motion.span>
              )}
            </AnimatePresence>
          </span>

          {/* Label State */}
          <span className="relative whitespace-nowrap">
            {status === 'loading'
              ? 'Downloading...'
              : status === 'success'
                ? 'CV Downloaded'
                : 'Download CV'}
          </span>
        </a>
      </motion.div>

      {/* Download Success Popup Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            key="cv-success-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setShowModal(false)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="cv-success-title"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={e => e.stopPropagation()}
              className="relative w-full max-w-sm overflow-hidden rounded-3xl border border-border bg-card p-6 text-center shadow-2xl sm:max-w-md sm:p-8"
            >
              {/* Subtle Top Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 left-1/2 size-44 -translate-x-1/2 rounded-full bg-emerald-500/15 blur-2xl"
              />

              <button
                type="button"
                onClick={() => setShowModal(false)}
                aria-label="Close popup"
                className="absolute right-4 top-4 rounded-full p-1.5 text-muted-foreground transition hover:bg-muted hover:text-foreground"
              >
                <X className="size-4" />
              </button>

              {/* Animated Smiley Icon */}
              <motion.div
                initial={prefersReducedMotion ? undefined : { scale: 0.6, rotate: -10 }}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { scale: [1, 1.08, 1], rotate: [0, 5, -5, 0] }
                }
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="relative mx-auto grid size-16 place-items-center rounded-2xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-500 shadow-lg shadow-emerald-500/10"
              >
                <Smile className="size-9" strokeWidth={1.8} />
              </motion.div>

              <p
                id="cv-success-title"
                className="mt-4 text-xs font-semibold uppercase tracking-[.16em] text-emerald-500"
              >
                CV Downloaded Successfully
              </p>

              <p className="mt-3 text-sm font-medium leading-relaxed text-foreground sm:text-base">
                After reviewing my CV, if my skills and experience align with what you&apos;re looking
                for, feel free to hire me right away!
              </p>

              <div className="mt-6 flex items-center justify-center gap-3">
                <a
                  href="#contact"
                  onClick={() => setShowModal(false)}
                  className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-xs font-semibold text-background transition hover:scale-[1.03] sm:text-sm"
                >
                  Hire Me <ArrowUpRight className="size-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-full border border-border px-4 py-2.5 text-xs font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground sm:text-sm"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
