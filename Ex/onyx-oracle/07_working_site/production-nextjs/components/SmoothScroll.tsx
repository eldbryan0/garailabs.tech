'use client'

/**
 * Lenis <-> GSAP ScrollTrigger bridge.
 *
 * Lenis gives the scroll its weight. Without it the scrub is technically
 * correct but feels mechanical — the ritual needs momentum.
 *
 * Two things matter here and both are easy to get wrong:
 *
 * 1. Lenis must drive ScrollTrigger's update, not the native scroll event.
 *    Otherwise ScrollTrigger reads a stale scroll position and the footage
 *    lags a frame or two behind the copy.
 *
 * 2. Lenis must be stepped from GSAP's ticker, not its own internal rAF.
 *    Two independent rAF loops produce visible micro-jitter during scrub.
 */

import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      // Leave touch alone. Hijacked momentum on mobile feels broken and
      // fights the platform's own scroll physics.
      syncTouch: false,
    })

    lenis.on('scroll', ScrollTrigger.update)

    const step = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(step)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(step)
      lenis.destroy()
    }
  }, [])

  return <>{children}</>
}
