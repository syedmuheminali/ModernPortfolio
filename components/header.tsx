'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { ThemeToggle } from '@/components/theme-toggle'
import { NavbarBrand } from '@/components/navbar-brand'

export const navItems = ['About', 'Skills', 'Projects', 'Experience', 'Services', 'Blog']

function LetsTalkCta({
  href,
  onClick,
  fullWidth = false,
}: {
  href: string
  onClick?: () => void
  fullWidth?: boolean
}) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      whileHover={prefersReducedMotion ? undefined : { scale: 1.03, y: -1 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative inline-flex rounded-full p-[1.5px] shadow-[0_6px_20px_rgba(59,130,246,0.14)] transition-shadow duration-300 hover:shadow-[0_8px_24px_rgba(59,130,246,0.28)] ${
        fullWidth ? 'w-full' : ''
      }`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-0.5 rounded-full bg-gradient-to-r from-sky-400/35 via-emerald-400/30 to-indigo-400/35 opacity-60 blur-sm transition-opacity duration-300 group-hover:opacity-100"
      />
      <Link
        href={href}
        onClick={onClick}
        className={`relative inline-flex items-center justify-center gap-1.5 overflow-hidden rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-colors ${
          fullWidth ? 'w-full py-2.5' : ''
        }`}
      >
        {!prefersReducedMotion && (
          <motion.span
            aria-hidden="true"
            initial={{ x: '-140%' }}
            animate={{ x: '240%' }}
            transition={{
              duration: 1.3,
              repeat: Infinity,
              repeatDelay: 2.6,
              ease: 'easeInOut',
            }}
            className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-20 bg-gradient-to-r from-transparent via-background/25 to-transparent"
          />
        )}
        <span className="relative">Let&apos;s talk</span>
        <ArrowUpRight className="relative size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </Link>
    </motion.div>
  )
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()
  const isHome = pathname === '/'

  const getHref = (item: string) => {
    if (item === 'Blog') return '/blog'
    return isHome ? `#${item.toLowerCase()}` : `/#${item.toLowerCase()}`
  }

  const isItemActive = (item: string) => {
    if (item === 'Blog' && pathname?.startsWith('/blog')) return true
    return false
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 py-4 sm:px-6 lg:px-8">
      <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-border bg-card/80 px-4 py-3 shadow-[0_8px_30px_rgb(0,0,0,.04)] backdrop-blur-xl sm:px-5">
        <NavbarBrand />

        <div className="hidden items-center gap-5 text-sm text-muted-foreground md:flex">
          {navItems.map(item => {
            const active = isItemActive(item)
            return (
              <Link
                key={item}
                href={getHref(item)}
                className={`transition-colors hover:text-foreground ${
                  active ? 'font-medium text-foreground' : ''
                }`}
              >
                {item}
              </Link>
            )
          })}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          <LetsTalkCta href={isHome ? '#contact' : '/#contact'} />
        </div>

        <div className="flex items-center gap-1.5 md:hidden">
          <ThemeToggle />
          <button
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-full p-2 text-foreground transition hover:bg-muted"
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mt-2 max-w-6xl rounded-3xl border border-border bg-card p-4 shadow-lg md:hidden"
        >
          <div className="grid gap-1">
            {navItems.map(item => (
              <Link
                onClick={() => setMenuOpen(false)}
                key={item}
                href={getHref(item)}
                className={`block rounded-xl px-3 py-2.5 text-sm font-medium transition hover:bg-muted hover:text-foreground ${
                  isItemActive(item) ? 'bg-muted text-foreground' : 'text-muted-foreground'
                }`}
              >
                {item}
              </Link>
            ))}
          </div>
          <div className="mt-3 border-t border-border pt-3">
            <LetsTalkCta
              href={isHome ? '#contact' : '/#contact'}
              onClick={() => setMenuOpen(false)}
              fullWidth
            />
          </div>
        </motion.div>
      )}
    </header>
  )
}
