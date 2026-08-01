'use client'

/**
 * THE ONYX ORACLE — Deterministic 1:1 Frame-Scrubbing Ritual Hero Engine
 * ---------------------------------------------------------------------------
 * Production implementation: Next.js + GSAP ScrollTrigger + Lenis.
 *
 * 80% Frame Rate Reduction on Scroll Sensitivity:
 * Quantizes frame updates strictly to discrete 1/30s steps with 5x expanded track distance (+=4000%).
 * A single scroll notch advances exactly 1 frame without runaway multi-frame rendering.
 */

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const STOPS = [0.00, 0.20, 0.375, 0.66, 0.90, 1.00]
const DISSOLVE = 0.055
const PUSH_START = 0.75
const PUSH_AMOUNT = 0.12
const DURATION = 26.819 // Master video duration in seconds
const FPS = 30
const FRAME_DURATION = 1 / FPS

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
  const figureRef = useRef<HTMLDivElement>(null)
  const wordmarkRef = useRef<HTMLDivElement>(null)
  const hintRef = useRef<HTMLDivElement>(null)
  const scrimRef = useRef<HTMLDivElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const imgsRef = useRef<(HTMLImageElement | null)[]>([])

  const [useVideo, setUseVideo] = useState(true)

  useEffect(() => {
    // Probe video availability
    const testVid = document.createElement('video')
    testVid.src = '/hero/ritual_1440.mp4'
    testVid.oncanplay = () => setUseVideo(true)
    testVid.onerror = () => setUseVideo(false)
  }, [])

  useEffect(() => {
    const el = root.current
    const figure = figureRef.current
    const vid = videoRef.current
    if (!el) return

    // FORCE PAUSE VIDEO AT ALL TIMES
    if (vid) {
      vid.pause()
      vid.currentTime = 0
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const mobile = window.matchMedia('(max-width: 768px)').matches

    function smooth(t: number) {
      return t * t * (3 - 2 * t)
    }

    function frameOpacities(p: number) {
      const out = new Array(STOPS.length).fill(0)
      if (p <= STOPS[0]) {
        out[0] = 1
        return out
      }
      if (p >= STOPS[STOPS.length - 1]) {
        out[STOPS.length - 1] = 1
        return out
      }

      for (let i = 0; i < STOPS.length - 1; i++) {
        const a = STOPS[i]
        const b = STOPS[i + 1]
        if (p >= a && p <= b) {
          const span = b - a
          const d = Math.min(DISSOLVE, span * 0.9)
          const startFade = b - d
          if (p < startFade) {
            out[i] = 1
          } else {
            const t = smooth((p - startFade) / d)
            out[i] = 1 - t
            out[i + 1] = t
          }
          return out
        }
      }
      return out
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

    const ctx = gsap.context(() => {
      // 5x Expanded scroll distance (+=4000% desktop / +=3000% mobile) for 80% reduced frame rendering per scroll
      const scrollDistance = mobile ? '+=3000%' : '+=4000%'

      const st = ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: scrollDistance,
        pin: true,
        scrub: 0.05, // Instant discrete frame lock
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress

          // 1. Direct Discrete Frame-Quantized Seeking
          if (useVideo && vid) {
            if (!vid.paused) vid.pause()
            const rawTime = p * DURATION
            // Quantize to discrete 1/30s frame boundary so 1 scroll notch = 1 discrete frame
            const quantizedTime = Math.round(rawTime / FRAME_DURATION) * FRAME_DURATION
            if (vid.readyState >= 2 && Math.abs(vid.currentTime - quantizedTime) >= FRAME_DURATION * 0.5) {
              vid.currentTime = quantizedTime
            }
          } else {
            const ops = frameOpacities(p)
            imgsRef.current.forEach((img, idx) => {
              if (img) img.style.opacity = ops[idx].toFixed(4)
            })
          }

          // 2. Camera B Push-In (12% push starting at 75% scroll progress)
          const push = p <= PUSH_START ? 0 : smooth((p - PUSH_START) / (1 - PUSH_START))
          const scaleVal = (1 + PUSH_AMOUNT * push).toFixed(4)
          if (useVideo && vid) {
            gsap.set(vid, { scale: scaleVal, force3D: true })
          } else if (figure) {
            figure.style.transform = `scale(${scaleVal})`
          }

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
        st.kill()
      }
    }, root)

    return () => ctx.revert()
  }, [useVideo])

  return (
    <div ref={root} className="ritual">
      <div className="ritual__stage">
        {useVideo ? (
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
        ) : (
          <div ref={figureRef} className="figure" aria-hidden="true">
            {[1, 2, 3, 4, 5, 6].map((num, i) => (
              <img
                key={num}
                ref={(el) => { imgsRef.current[i] = el }}
                src={`/hero/kf0${num}.webp`}
                alt=""
                data-kf={i}
                data-static={i === 0 ? true : undefined}
                style={{ opacity: i === 0 ? 1 : 0 }}
              />
            ))}
          </div>
        )}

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
