'use client'

/**
 * THE ONYX ORACLE — Continuous Video Scroll Ritual Engine
 * ---------------------------------------------------------------------------
 * Production implementation: Next.js + GSAP ScrollTrigger + Lenis.
 * Directly scrubs /hero/ritual_1440.mp4 driven 1:1 by user scroll.
 */

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const PUSH_START = 0.75
const PUSH_AMOUNT = 0.12
const DURATION = 26.819 // Master video duration in seconds (from animation.mp4)

type Beat = {
  eyebrow: string
  heading: string
  body: string
  align: 'left' | 'right'
  enter: number
  exit: number
}

const BEATS: Beat[] = [
  {
    eyebrow: 'I — The Premise',
    heading: 'Not every verdict\nis announced.',
    body: 'Some are simply carried out. We build the systems that decide before anyone thinks to ask.',
    align: 'left',
    enter: 0.08,
    exit: 0.30,
  },
  {
    eyebrow: 'II — The Proof',
    heading: 'The record\nwas already open.',
    body: 'Nine years. Two hundred builds. Every one of them still standing in absolute opacity.',
    align: 'right',
    enter: 0.40,
    exit: 0.62,
  },
  {
    eyebrow: 'III — The Promise',
    heading: 'You will not\nneed to speak.',
    body: 'Tell us the outcome. We will handle everything between here and there.',
    align: 'left',
    enter: 0.68,
    exit: 0.88,
  },
]

interface RitualHeroProps {
  onOpenModal: () => void
}

export default function RitualHero({ onOpenModal }: RitualHeroProps) {
  const root = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const wordmarkRef = useRef<HTMLDivElement>(null)
  const hintRef = useRef<HTMLDivElement>(null)
  const scrimRef = useRef<HTMLDivElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = root.current
    const vid = videoRef.current
    if (!el || !vid) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const mobile = window.matchMedia('(max-width: 768px)').matches

    function smooth(t: number) {
      return t * t * (3 - 2 * t)
    }

    function fadeRange(p: number, enter: number, exit: number) {
      const IN = 0.05
      const OUT = 0.05
      if (p < enter) return 0
      if (p < enter + IN) return smooth((p - enter) / IN)
      if (p < exit - OUT) return 1
      if (p < exit) return 1 - smooth((p - (exit - OUT)) / OUT)
      return 0
    }

    // Force video paused state initially
    vid.pause()
    vid.currentTime = 0

    const ctx = gsap.context(() => {
      let targetTime = 0
      const playhead = { time: 0 }

      // Silky smooth rAF lerp for continuous video scrubbing
      const syncVideoFrame = () => {
        if (!vid) return
        if (vid.readyState >= 2) {
          playhead.time += (targetTime - playhead.time) * 0.15
          if (Math.abs(targetTime - playhead.time) < 0.001) {
            playhead.time = targetTime
          }
          try {
            vid.currentTime = playhead.time
          } catch {
            // Ignore seek interruptions
          }
        }
      }

      gsap.ticker.add(syncVideoFrame)

      // Optimal 500vh scroll distance for responsive, smooth video scrub
      const scrollDistance = mobile ? '+=400%' : '+=500%'

      const st = ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: scrollDistance,
        pin: true,
        scrub: 0.4,
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress

          // 1. Direct Video Scrubbing Target
          targetTime = p * DURATION

          // 2. Camera B Push-In (12% push starting at 75% scroll progress)
          const push = p <= PUSH_START ? 0 : smooth((p - PUSH_START) / (1 - PUSH_START))
          const scaleVal = (1 + PUSH_AMOUNT * push).toFixed(4)
          gsap.set(vid, { scale: scaleVal, force3D: true })

          // 3. Header Wordmark & Scroll Hint
          if (wordmarkRef.current) {
            wordmarkRef.current.style.opacity = Math.max(0, 1 - p / 0.12).toFixed(3)
          }
          if (hintRef.current) {
            hintRef.current.style.opacity = Math.max(0, 1 - p / 0.03).toFixed(3)
          }

          // 4. Scrim & CTA gate
          const c = Math.min(Math.max((p - 0.94) / 0.05, 0), 1)
          if (scrimRef.current) {
            scrimRef.current.style.opacity = Math.min(Math.max((p - 0.90) / 0.07, 0), 1).toFixed(3)
          }
          if (ctaRef.current) {
            ctaRef.current.style.opacity = c.toFixed(3)
            ctaRef.current.style.transform = `translateX(-50%) translateY(${((1 - c) * 16).toFixed(2)}px)`
            ctaRef.current.style.pointerEvents = c > 0.6 ? 'auto' : 'none'
          }
        },
      })

      // Copy beats scroll animation
      gsap.utils.toArray<HTMLElement>('[data-beat]').forEach((node) => {
        const enter = parseFloat(node.dataset.enter!)
        const exit = parseFloat(node.dataset.exit!)
        ScrollTrigger.create({
          trigger: el,
          start: 'top top',
          end: scrollDistance,
          scrub: true,
          onUpdate: (self) => {
            const p = self.progress
            const o = fadeRange(p, enter, exit)
            gsap.set(node, { opacity: o, y: (1 - o) * 22, force3D: true })
          },
        })
      })

      return () => {
        gsap.ticker.remove(syncVideoFrame)
        st.kill()
      }
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={root} className="ritual">
      <div className="ritual__stage">
        <video
          ref={videoRef}
          className="ritual__video"
          poster="/hero/poster.webp"
          playsInline
          muted
          preload="auto"
          onLoadedData={(e) => {
            const v = e.currentTarget
            v.pause()
            v.currentTime = 0
          }}
        >
          <source src="/hero/ritual_1440.mp4" type="video/mp4" />
        </video>

        <div ref={scrimRef} className="ritual__scrim" />

        <div className="overlay">
          <div ref={wordmarkRef} className="wordmark">
            The Onyx Oracle
          </div>

          {BEATS.map((b) => (
            <div
              key={b.eyebrow}
              data-beat
              data-enter={b.enter}
              data-exit={b.exit}
              className={`beat ${b.align}`}
            >
              <p className="eyebrow">{b.eyebrow}</p>
              <h2>
                {b.heading.split('\n').map((line, idx) => (
                  <span key={idx}>
                    {line}
                    <br />
                  </span>
                ))}
              </h2>
              <p>{b.body}</p>
            </div>
          ))}

          <div ref={hintRef} className="hint">
            Scroll<span />
          </div>

          <div ref={ctaRef} className="cta">
            <button onClick={onOpenModal} className="oracle-cta-link">
              Request an Audience
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
