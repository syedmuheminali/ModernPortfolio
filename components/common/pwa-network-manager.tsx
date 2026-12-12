'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Wifi, WifiOff } from 'lucide-react'

type NetworkBannerState = 'hidden' | 'offline' | 'restored'

/**
 * Registers the PWA Service Worker (/sw.js) and displays real-time
 * offline / internet-restored notifications.
 */
export function PwaNetworkManager() {
  const [bannerState, setBannerState] = useState<NetworkBannerState>('hidden')
  const wasOfflineRef = useRef(false)
  const restoreTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(err => {
        console.error('Service Worker registration failed:', err)
      })
    }

    if (!navigator.onLine) {
      wasOfflineRef.current = true
      setBannerState('offline')
    }

    const handleOffline = () => {
      if (restoreTimerRef.current) clearTimeout(restoreTimerRef.current)
      wasOfflineRef.current = true
      setBannerState('offline')
    }

    const handleOnline = () => {
      if (wasOfflineRef.current) {
        wasOfflineRef.current = false
        setBannerState('restored')
        restoreTimerRef.current = setTimeout(() => {
          setBannerState('hidden')
        }, 3800)
      }
    }

    window.addEventListener('offline', handleOffline)
    window.addEventListener('online', handleOnline)

    return () => {
      window.removeEventListener('offline', handleOffline)
      window.removeEventListener('online', handleOnline)
      if (restoreTimerRef.current) clearTimeout(restoreTimerRef.current)
    }
  }, [])

  return (
    <AnimatePresence>
      {bannerState !== 'hidden' && (
        <motion.div
          key={bannerState}
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.96 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-4 right-4 z-[98] max-w-[calc(100vw-2rem)]"
        >
          {bannerState === 'offline' ? (
            <div className="flex items-center gap-2.5 rounded-full border border-amber-500/35 bg-card/95 px-4 py-2.5 text-xs font-medium text-foreground shadow-xl backdrop-blur-md sm:text-sm">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-amber-500/15 text-amber-500">
                <WifiOff className="size-3.5" />
              </span>
              <span>Internet offline — viewing cached portfolio</span>
            </div>
          ) : (
            <div className="flex items-center gap-2.5 rounded-full border border-emerald-500/35 bg-card/95 px-4 py-2.5 text-xs font-medium text-foreground shadow-xl backdrop-blur-md sm:text-sm">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-emerald-500/15 text-emerald-500">
                <Wifi className="size-3.5" />
              </span>
              <span>Internet restored — back online!</span>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
