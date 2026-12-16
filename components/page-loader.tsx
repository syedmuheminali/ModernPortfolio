'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

const LOADER_SNOW_PARTICLES = [
  { left: '10%', top: '18%', size: 3, delay: 0, duration: 3.4 },
  { left: '22%', top: '34%', size: 2, delay: 0.4, duration: 2.9 },
  { left: '36%', top: '14%', size: 4, delay: 0.2, duration: 3.8 },
  { left: '52%', top: '24%', size: 2.5, delay: 0.7, duration: 3.1 },
  { left: '68%', top: '12%', size: 3.5, delay: 0.1, duration: 3.6 },
  { left: '80%', top: '30%', size: 2, delay: 0.5, duration: 2.8 },
  { left: '90%', top: '16%', size: 3, delay: 0.9, duration: 3.5 },
  { left: '16%', top: '62%', size: 2.5, delay: 0.3, duration: 3.2 },
  { left: '44%', top: '70%', size: 3, delay: 0.6, duration: 3.0 },
  { left: '74%', top: '66%', size: 2.5, delay: 0.8, duration: 3.3 },
]

function BicycleWheel({ cx, cy, reducedMotion }: { cx: number; cy: number; reducedMotion: boolean | null }) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <circle r="19" fill="none" stroke="rgba(226, 232, 240, 0.9)" strokeWidth="2.6" />
      <circle r="15.5" fill="none" stroke="rgba(148, 163, 184, 0.35)" strokeWidth="1" />
      <motion.g
        animate={reducedMotion ? undefined : { rotate: 360 }}
        transition={reducedMotion ? undefined : { duration: 0.75, repeat: Infinity, ease: 'linear' }}
      >
        {[0, 45, 90, 135].map(angle => (
          <line
            key={angle}
            x1={-15.5}
            y1={0}
            x2={15.5}
            y2={0}
            stroke="rgba(226, 232, 240, 0.55)"
            strokeWidth="1.1"
            transform={`rotate(${angle})`}
          />
        ))}
      </motion.g>
      <circle r="3.2" fill="#f8fafc" />
    </g>
  )
}

function SantaBicycleIllustration({ reducedMotion }: { reducedMotion: boolean | null }) {
  return (
    <motion.svg
      viewBox="0 0 210 125"
      className="h-28 w-48 overflow-visible drop-shadow-[0_12px_24px_rgba(0,0,0,0.45)] sm:h-32 sm:w-56"
      aria-hidden="true"
      animate={reducedMotion ? undefined : { y: [0, -1.8, 0] }}
      transition={reducedMotion ? undefined : { duration: 0.45, repeat: Infinity, ease: 'easeInOut' }}
    >
      <defs>
        <linearGradient id="headlight-beam" x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="rgba(253, 224, 71, 0.55)" />
          <stop offset="100%" stopColor="rgba(253, 224, 71, 0)" />
        </linearGradient>
        <linearGradient id="santa-coat" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ef4444" />
          <stop offset="100%" stopColor="#b91c1c" />
        </linearGradient>
      </defs>

      {/* Warm golden headlight beam illuminating snowy path */}
      <polygon points="134,54 208,38 208,76" fill="url(#headlight-beam)" />

      {/* Visible smoke / exhaust trail behind rear wheel */}
      {!reducedMotion && (
        <g>
          {[
            { cx: 28, cy: 100, r: 4.5, dx: -42, dy: -8, duration: 0.75, delay: 0 },
            { cx: 24, cy: 96, r: 5.5, dx: -52, dy: -14, duration: 0.9, delay: 0.15 },
            { cx: 26, cy: 103, r: 4, dx: -38, dy: -5, duration: 0.7, delay: 0.3 },
            { cx: 22, cy: 98, r: 6.5, dx: -60, dy: -18, duration: 1.0, delay: 0.45 },
            { cx: 25, cy: 101, r: 5, dx: -48, dy: -11, duration: 0.85, delay: 0.6 },
          ].map((puff, idx) => (
            <motion.circle
              key={idx}
              cx={puff.cx}
              cy={puff.cy}
              r={puff.r}
              fill="rgba(226, 232, 240, 0.75)"
              animate={{
                x: [0, puff.dx],
                y: [0, puff.dy],
                scale: [0.6, 1.8],
                opacity: [0.85, 0.45, 0],
              }}
              transition={{
                duration: puff.duration,
                delay: puff.delay,
                repeat: Infinity,
                ease: 'easeOut',
              }}
            />
          ))}
        </g>
      )}

      {/* Rear & Front Spinning Wheels */}
      <BicycleWheel cx={46} cy={90} reducedMotion={reducedMotion} />
      <BicycleWheel cx={136} cy={90} reducedMotion={reducedMotion} />

      {/* Rear Gift Carrier & Festive Present Sack */}
      <path
        d="M36 69 L65 69 L46 90"
        fill="none"
        stroke="#cbd5e1"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Wrapped gift box peeking from sack */}
      <rect x="33" y="45" width="12" height="11" rx="1.8" fill="#10b981" transform="rotate(-12 39 50)" />
      <line x1="39" y1="45" x2="39" y2="56" stroke="#fbbf24" strokeWidth="1.6" transform="rotate(-12 39 50)" />
      {/* Sack */}
      <path
        d="M30 68 C26 57, 36 49, 49 52 C57 54, 60 63, 55 68 Z"
        fill="#991b1b"
        stroke="#fbbf24"
        strokeWidth="1.3"
      />
      <path d="M40 52 C43 49, 48 49, 50 52" fill="none" stroke="#fbbf24" strokeWidth="1.8" strokeLinecap="round" />

      {/* Vintage Bicycle Frame */}
      <path
        d="M46 90 L82 90 L116 58 L70 61 Z M70 61 L82 90 M116 58 L136 90"
        fill="none"
        stroke="#e11d48"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Handlebar Stem & Curved Bar */}
      <path
        d="M116 58 L113 46 C113 43, 121 42, 124 45"
        fill="none"
        stroke="#e2e8f0"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {/* Front Headlight */}
      <circle cx="131" cy="54" r="3.4" fill="#fde047" />

      {/* Saddle */}
      <path d="M62 56 L77 56" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" />
      <path d="M69 56 L70 61" stroke="#e2e8f0" strokeWidth="2.4" strokeLinecap="round" />

      {/* Pedaling Crank & Boot */}
      <g transform="translate(82, 90)">
        <motion.g
          animate={reducedMotion ? undefined : { rotate: 360 }}
          transition={reducedMotion ? undefined : { duration: 0.75, repeat: Infinity, ease: 'linear' }}
        >
          <line x1="0" y1="0" x2="0" y2="9" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="-4" y="8" width="8" height="3" rx="1.2" fill="#0f172a" />
        </motion.g>
        <circle r="4.2" fill="#cbd5e1" />
      </g>

      {/* Santa's Leg & Boot */}
      <path
        d="M72 56 L86 73 L82 88"
        fill="none"
        stroke="#b91c1c"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M79 88 L88 88" stroke="#0f172a" strokeWidth="4.5" strokeLinecap="round" />

      {/* Santa Torso (Crimson Coat + White Fur Trim + Belt) */}
      <path
        d="M62 54 C61 36, 75 28, 88 33 C95 36, 97 46, 91 56 Z"
        fill="url(#santa-coat)"
      />
      {/* White fur hem */}
      <path d="M61 55 Q77 58 92 55" fill="none" stroke="#f8fafc" strokeWidth="4" strokeLinecap="round" />
      {/* Black belt + Gold buckle */}
      <path d="M64 47 Q79 50 93 47" fill="none" stroke="#0f172a" strokeWidth="3.2" />
      <rect x="78" y="45" width="5.5" height="5" rx="1" fill="none" stroke="#fbbf24" strokeWidth="1.5" />

      {/* Santa Arm reaching handlebars */}
      <path
        d="M84 36 L104 44 L120 45"
        fill="none"
        stroke="#dc2626"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* White cuff & glove */}
      <circle cx="117" cy="45" r="2.6" fill="#f8fafc" />
      <circle cx="122" cy="45" r="3" fill="#0f172a" />

      {/* Santa Head & Rosy Face */}
      <circle cx="88" cy="24" r="8.5" fill="#fed7aa" />
      {/* Eye */}
      <circle cx="92.5" cy="23" r="1" fill="#0f172a" />
      {/* Rosy cheek */}
      <circle cx="90.5" cy="25.5" r="1.6" fill="#fb7185" opacity="0.7" />

      {/* Flowing White Beard */}
      <path
        d="M82 26 C81 35, 90 38, 97 32 C98 28, 95 25, 90 26 Z"
        fill="#f8fafc"
      />

      {/* Santa Hat + Animated Wind Pom-Pom */}
      <motion.g
        animate={reducedMotion ? undefined : { rotate: [-2, 3, -2] }}
        transition={reducedMotion ? undefined : { duration: 0.7, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '88px 18px' }}
      >
        <path
          d="M79 20 C80 9, 93 8, 96 18 L70 15 C74 11, 78 13, 79 20 Z"
          fill="#dc2626"
        />
        {/* White hat brim */}
        <rect x="78.5" y="16.5" width="18" height="4.2" rx="2.1" fill="#f8fafc" />
        {/* Fluffy pom-pom */}
        <circle cx="68.5" cy="14.5" r="3.2" fill="#f8fafc" />
      </motion.g>
    </motion.svg>
  )
}

export function PageLoader() {
  const [isLoading, setIsLoading] = useState(true)
  const [loaderProgress, setLoaderProgress] = useState(1)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    let startTime: number | null = null
    let animationFrame = 0
    let finishTimer: ReturnType<typeof setTimeout> | undefined
    const duration = prefersReducedMotion ? 750 : 2300

    function updateProgress(timestamp: number) {
      if (startTime === null) startTime = timestamp
      const fraction = Math.min((timestamp - startTime) / duration, 1)
      setLoaderProgress(Math.max(1, Math.ceil(fraction * 100)))

      if (fraction < 1) {
        animationFrame = requestAnimationFrame(updateProgress)
      } else {
        finishTimer = setTimeout(() => {
          setIsLoading(false)
          if (typeof window !== 'undefined') {
            ;(window as Window & { __portfolioLoaderDone?: boolean }).__portfolioLoaderDone = true
            window.dispatchEvent(new Event('portfolio-loader-complete'))
          }
        }, 140)
      }
    }

    animationFrame = requestAnimationFrame(updateProgress)
    return () => {
      cancelAnimationFrame(animationFrame)
      if (finishTimer) clearTimeout(finishTimer)
    }
  }, [prefersReducedMotion])

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="page-loader"
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: prefersReducedMotion ? 1 : 1.015 }}
          transition={{ duration: prefersReducedMotion ? 0.15 : 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-[#090d16] px-6 text-white"
        >
          {/* Subtle Midnight Winter Glow */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(148,184,235,0.14),transparent_60%)]" />

          {/* Gentle Backdrop Snowfall */}
          {!prefersReducedMotion &&
            LOADER_SNOW_PARTICLES.map((p, idx) => (
              <motion.span
                key={idx}
                className="absolute rounded-full bg-white/60"
                style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
                animate={{ y: [0, 32, 0], opacity: [0.2, 0.75, 0.2] }}
                transition={{
                  duration: p.duration,
                  delay: p.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            ))}

          <div className="relative w-full max-w-md text-center">
            {/* Santa Riding Bicycle Across Snowy Track */}
            <div className="relative mx-auto flex h-36 w-full items-end justify-center overflow-hidden">
              <motion.div
                initial={prefersReducedMotion ? { x: 0, opacity: 1 } : { x: '-125%', opacity: 0 }}
                animate={
                  prefersReducedMotion
                    ? { x: 0, opacity: 1 }
                    : {
                        x: ['-125%', '-14%', '14%', '135%'],
                        opacity: [0, 1, 1, 0],
                      }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0.3 }
                    : {
                        duration: 2.35,
                        times: [0, 0.24, 0.74, 1],
                        ease: 'easeInOut',
                      }
                }
                className="mb-1"
              >
                <SantaBicycleIllustration reducedMotion={prefersReducedMotion} />
              </motion.div>

              {/* Frosted Snowy Track Line */}
              <div className="absolute inset-x-0 bottom-1.5 h-px bg-gradient-to-r from-transparent via-sky-200/40 to-transparent" />
              <div className="absolute inset-x-10 bottom-1 h-2 bg-gradient-to-r from-transparent via-sky-300/10 to-transparent blur-sm" />
            </div>

            <p className="mt-5 text-sm font-semibold tracking-wide text-white">Syed Muhemin Ali</p>
            <p className="mt-1 text-xs text-slate-400">Winter Edition · Crafting digital experiences</p>

            <div className="mx-auto mt-6 h-1.5 w-64 max-w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-red-500 via-amber-300 to-emerald-400"
                style={{ width: `${loaderProgress}%` }}
              />
            </div>

            <div className="mx-auto mt-2.5 flex w-64 max-w-full items-center justify-between text-[10px] font-medium tracking-[.16em] text-slate-400">
              <span>LOADING</span>
              <span className="font-mono text-white">{String(loaderProgress).padStart(2, '0')}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
