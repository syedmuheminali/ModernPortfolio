'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { StatusDot } from '@/components/common/status-dot'
import { DownloadCvButton } from '@/components/sections/download-cv-button'
import { HeroCodePlayground } from '@/components/sections/hero-code-playground'

const OFFICE_VIBES = [
  { emoji: '👨‍💻', label: 'Coding' },
  { emoji: '☕', label: 'Coffee' },
  { emoji: '⚡', label: 'Building' },
  { emoji: '🚀', label: 'Shipping' },
]

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const orbY = useTransform(scrollYProgress, [0, 0.4], [0, -80])
  const [vibeIndex, setVibeIndex] = useState(0)

  useEffect(() => {
    if (prefersReducedMotion) return
    const timer = setInterval(() => {
      setVibeIndex(prev => (prev + 1) % OFFICE_VIBES.length)
    }, 2400)
    return () => clearInterval(timer)
  }, [prefersReducedMotion])

  const currentVibe = OFFICE_VIBES[vibeIndex]

  return (
    <section id="home" className="relative mx-auto flex min-h-[auto] max-w-6xl items-center overflow-hidden px-4 pb-16 pt-24 sm:px-6 sm:pb-20 sm:pt-36 lg:min-h-[740px] lg:px-8">
      <motion.div
        style={{ y: orbY }}
        className="pointer-events-none absolute right-[-5%] top-20 -z-0 size-[200px] rounded-full bg-[radial-gradient(circle_at_35%_35%,rgba(180,210,255,.55),rgba(231,218,255,.35)_32%,transparent_67%)] blur-2xl sm:size-[440px] sm:blur-3xl lg:size-[480px]"
      />
      <div className="grid w-full items-start gap-10 sm:gap-14 lg:grid-cols-[.96fr_1.04fr] lg:items-center">
        <div className="relative z-10 min-w-0">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground sm:mb-7"
          >
            <StatusDot size="xs" />
            <motion.span
              className="truncate"
              animate={prefersReducedMotion ? undefined : { opacity: [1, 0.94, 1] }}
              transition={prefersReducedMotion ? undefined : { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              Available for Hire • Karachi, Pakistan &amp; Remote Worldwide
            </motion.span>
            <span className="inline-flex shrink-0 items-center gap-1 border-l border-border/80 pl-2">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={currentVibe.emoji}
                  title={currentVibe.label}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 5, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -5, scale: 0.8 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block text-sm leading-none"
                >
                  {currentVibe.emoji}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl font-semibold leading-[1.08] tracking-tight sm:text-4xl md:text-5xl lg:text-[3.25rem]"
          >
            <span className="block text-foreground">Syed Muhemin Ali</span>
            <span className="mt-2 block text-lg font-medium tracking-tight text-foreground/90 sm:text-2xl md:text-3xl lg:text-[1.85rem]">
              Full Stack &amp; MERN Stack Developer
            </span>
            <span className="mt-2 block text-sm font-normal tracking-normal leading-relaxed text-muted-foreground sm:text-base md:text-lg">
              Building Scalable Web &amp; Mobile Applications in Karachi, Pakistan
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-4 max-w-lg text-sm leading-6 text-muted-foreground sm:mt-5 sm:text-[15px] sm:leading-7"
          >
            I&apos;m a Full Stack Developer specializing in MERN Stack (MongoDB, Express.js, React.js, Node.js), Next.js, and React Native. I build modern, scalable, and high-performance web applications and mobile apps for companies and clients worldwide.
          </motion.p>

          <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-9">
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background shadow-lg shadow-black/10 transition hover:scale-[1.03]"
            >
              Discuss project{' '}
              <ArrowUpRight className="size-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
            <DownloadCvButton />
          </div>

          <a
            href="#projects"
            className="mt-8 inline-flex items-center gap-2 text-xs font-medium text-muted-foreground hover:text-foreground sm:mt-12"
          >
            View my work <ArrowUpRight className="size-3.5" />
          </a>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto w-full max-w-[540px] pb-6 sm:pb-8"
        >
          <div className="relative overflow-hidden rounded-2xl bg-[#151515] p-3 shadow-2xl shadow-black/10 sm:rounded-[2rem] sm:p-4">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,#596a87,transparent_28%),radial-gradient(circle_at_20%_90%,#474747,transparent_35%)] opacity-80" />
            <HeroCodePlayground />
          </div>
          <div className="absolute -bottom-2 left-2 rounded-xl border border-border bg-card p-2.5 shadow-xl sm:-bottom-5 sm:-left-6 sm:rounded-2xl sm:p-4">
            <div className="mb-1 text-[10px] text-muted-foreground sm:mb-2 sm:text-xs">Currently building</div>
            <div className="flex items-center gap-2 text-[11px] font-medium sm:text-sm">
              <StatusDot /> products that matter
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
