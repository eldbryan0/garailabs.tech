'use client'

/**
 * THE ONYX ORACLE — Apple-Grade Canvas Image Sequence Scroll Engine
 * ---------------------------------------------------------------------------
 * Renders 804 high-resolution JPG frames on an HTML5 Canvas using GSAP ScrollTrigger + Lenis.
 * Features progressive frame preloading, zero decoder latency, instant poster fallback,
 * and 100% deterministic scroll locking across Vercel CDN deployment.
 */

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const TOTAL_FRAMES = 804
const BASE_SCALE = 0.80 // Shrunk down by 20% across the entire video
const PUSH_START = 0.75
const PUSH_AMOUNT = 0.12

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
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const wordmarkRef = useRef<HTMLDivElement>(null)
  const hintRef = useRef<HTMLDivElement>(null)
  const scrimRef = useRef<HTMLDivElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)

  const imagesRef = useRef<(HTMLImageElement | null)[]>([])
  const activeFrameRef = useRef(-1)
  const posterImgRef = useRef<HTMLImageElement | null>(null)

  useEffect(() => {
    // 1. Instant poster image load
    const poster = new Image()
    poster.src = '/hero/poster.webp'
    posterImgRef.current = poster

    // 2. Preload 804 JPG frames asynchronously
    const imgs: (HTMLImageElement | null)[] = new Array(TOTAL_FRAMES).fill(null)

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image()
      const padIndex = String(i).padStart(4, '0')
      img.src = `/hero/frames/f_${padIndex}.jpg`
      imgs[i - 1] = img
    }
    imagesRef.current = imgs
  }, [])

  useEffect(() => {
    const el = root.current
    const canvas = canvasRef.current
    if (!el || !canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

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

    // Set canvas dimensions to viewport size
    const setCanvasSize = () => {
      canvas.width = window.innerWidth * (window.devicePixelRatio || 1)
      canvas.height = window.innerHeight * (window.devicePixelRatio || 1)
    }
    setCanvasSize()
    window.addEventListener('resize', setCanvasSize)

    let targetFrame = 0
    let currentFrame = 0

    // Render image to canvas with object-fit contain scaling & 20% shrink factor
    const drawImageToCanvas = (img: HTMLImageElement, scale: number) => {
      const cw = canvas.width
      const ch = canvas.height
      ctx.clearRect(0, 0, cw, ch)

      const iw = img.naturalWidth || 1920
      const ih = img.naturalHeight || 1080
      const imageAspect = iw / ih
      const canvasAspect = cw / ch

      let renderWidth = cw
      let renderHeight = ch

      if (canvasAspect > imageAspect) {
        renderHeight = ch
        renderWidth = ch * imageAspect
      } else {
        renderWidth = cw
        renderHeight = cw / imageAspect
      }

      // Apply base shrink factor (20% smaller) and scroll push-in scale
      renderWidth *= BASE_SCALE * scale
      renderHeight *= BASE_SCALE * scale

      const x = (cw - renderWidth) / 2
      const y = (ch - renderHeight) / 2

      ctx.drawImage(img, x, y, renderWidth, renderHeight)
    }

    const renderCanvasFrame = (frameIdx: number, scale: number) => {
      const img = imagesRef.current[frameIdx]
      if (img && img.complete && img.naturalWidth > 0) {
        drawImageToCanvas(img, scale)
      } else if (posterImgRef.current && posterImgRef.current.complete) {
        drawImageToCanvas(posterImgRef.current, scale)
      }
    }

    // Smooth physics lerp loop (rAF)
    const tick = () => {
      currentFrame += (targetFrame - currentFrame) * 0.14
      const frameToDraw = Math.min(Math.max(Math.round(currentFrame), 0), TOTAL_FRAMES - 1)

      if (frameToDraw !== activeFrameRef.current) {
        activeFrameRef.current = frameToDraw
        const push = frameToDraw / TOTAL_FRAMES <= PUSH_START ? 0 : smooth((frameToDraw / TOTAL_FRAMES - PUSH_START) / (1 - PUSH_START))
        const scaleVal = 1 + PUSH_AMOUNT * push
        renderCanvasFrame(frameToDraw, scaleVal)
      }
    }

    gsap.ticker.add(tick)

    // Smooth 600vh scroll distance for satisfying, responsive feel
    const scrollDistance = mobile ? '+=500%' : '+=600%'

    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: scrollDistance,
      pin: true,
      scrub: 0.5,
      anticipatePin: 1,
      onUpdate: (self) => {
        const p = self.progress

        // Map scroll progress 0.00 to 1.00 directly to target frame 0 to 803
        targetFrame = Math.floor(p * (TOTAL_FRAMES - 1))

        // Header Wordmark & Scroll Hint
        if (wordmarkRef.current) {
          wordmarkRef.current.style.opacity = Math.max(0, 1 - p / 0.12).toFixed(3)
        }
        if (hintRef.current) {
          hintRef.current.style.opacity = Math.max(0, 1 - p / 0.03).toFixed(3)
        }

        // Scrim & CTA gate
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
      window.removeEventListener('resize', setCanvasSize)
      gsap.ticker.remove(tick)
      st.kill()
    }
  }, [])

  return (
    <div ref={root} className="ritual">
      <div className="ritual__stage">
        {/* Apple-style Canvas Engine */}
        <canvas
          ref={canvasRef}
          className="ritual__video"
          style={{ width: '100%', height: '100%', objectFit: 'contain' }}
        />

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
