'use client'

import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import { useTheme } from 'next-themes'

interface Snowflake {
  x: number
  y: number
  radius: number
  speedY: number
  swayAmp: number
  swayFreq: number
  phase: number
  opacity: number
  softGlow: boolean
  tintIndex: number
}

/**
 * Lightweight, theme-aware canvas snowfall overlay that keeps portfolio
 * content readable and responsive across both light and dark modes.
 */
export function Snowfall() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const prefersReducedMotion = useReducedMotion()
  const { resolvedTheme } = useTheme()
  const isDarkRef = useRef(false)

  useEffect(() => {
    isDarkRef.current = resolvedTheme === 'dark'
  }, [resolvedTheme])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = window.innerWidth
    let height = window.innerHeight
    let animationFrameId = 0
    let lastTime = performance.now()
    let elapsed = 0

    const getFlakeCount = (w: number) => Math.min(72, Math.max(30, Math.floor(w / 22)))

    const createFlake = (randomY: boolean): Snowflake => {
      const layer = Math.random()
      const radius =
        layer < 0.5 ? 1 + Math.random() * 0.7 : layer < 0.85 ? 1.7 + Math.random() * 0.8 : 2.5 + Math.random() * 1.1

      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -10 - Math.random() * 40,
        radius,
        speedY: 0.42 + radius * 0.34 + Math.random() * 0.25,
        swayAmp: 0.2 + Math.random() * 0.55,
        swayFreq: 0.6 + Math.random() * 0.9,
        phase: Math.random() * Math.PI * 2,
        opacity: layer < 0.5 ? 0.3 + Math.random() * 0.2 : 0.45 + Math.random() * 0.3,
        softGlow: radius > 2.3,
        tintIndex: Math.random() > 0.35 ? 0 : 1,
      }
    }

    let flakes: Snowflake[] = Array.from({ length: getFlakeCount(width) }, () => createFlake(true))

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const targetCount = getFlakeCount(width)
      if (flakes.length < targetCount) {
        flakes = [
          ...flakes,
          ...Array.from({ length: targetCount - flakes.length }, () => createFlake(true)),
        ]
      } else if (flakes.length > targetCount) {
        flakes = flakes.slice(0, targetCount)
      }
    }

    const drawFlakes = (dtFactor: number) => {
      ctx.clearRect(0, 0, width, height)
      const isDark = isDarkRef.current

      for (let i = 0; i < flakes.length; i++) {
        const flake = flakes[i]

        if (!prefersReducedMotion) {
          flake.y += flake.speedY * dtFactor
          flake.x += Math.sin(elapsed * flake.swayFreq + flake.phase) * flake.swayAmp * dtFactor

          if (flake.y > height + 12) {
            flake.y = -12
            flake.x = Math.random() * width
          }
          if (flake.x > width + 12) flake.x = -12
          else if (flake.x < -12) flake.x = width + 12
        }

        const alpha = isDark ? flake.opacity : flake.opacity * 0.72
        const rgb = isDark
          ? flake.tintIndex === 0
            ? '255, 255, 255'
            : '205, 230, 255'
          : flake.tintIndex === 0
            ? '148, 174, 206'
            : '176, 198, 224'

        if (flake.softGlow) {
          const gradient = ctx.createRadialGradient(
            flake.x,
            flake.y,
            0,
            flake.x,
            flake.y,
            flake.radius * 1.9
          )
          gradient.addColorStop(0, `rgba(${rgb}, ${alpha})`)
          gradient.addColorStop(0.55, `rgba(${rgb}, ${alpha * 0.45})`)
          gradient.addColorStop(1, `rgba(${rgb}, 0)`)
          ctx.fillStyle = gradient
          ctx.beginPath()
          ctx.arc(flake.x, flake.y, flake.radius * 1.9, 0, Math.PI * 2)
          ctx.fill()
        } else {
          ctx.fillStyle = `rgba(${rgb}, ${alpha})`
          ctx.beginPath()
          ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }

    resizeCanvas()

    if (prefersReducedMotion) {
      drawFlakes(0)
      window.addEventListener('resize', resizeCanvas)
      return () => window.removeEventListener('resize', resizeCanvas)
    }

    const animate = (now: number) => {
      if (!document.hidden) {
        const dt = Math.min((now - lastTime) / 16.67, 2.5)
        elapsed += dt * 0.016
        drawFlakes(dt)
      }
      lastTime = now
      animationFrameId = requestAnimationFrame(animate)
    }

    animationFrameId = requestAnimationFrame(animate)
    window.addEventListener('resize', resizeCanvas)

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', resizeCanvas)
    }
  }, [prefersReducedMotion])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 size-full"
    />
  )
}
