# Next.js / React TypeScript Canvas Scroll Engine

This document provides a production-grade React component implementation for the Ritual Hero video scroll animation engine.

---

## 1. Required Dependencies

Ensure `gsap` is installed in your project:

```bash
npm install gsap
```

---

## 2. Component Implementation (`VideoScrollHero.tsx`)

```tsx
'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const TOTAL_FRAMES = 804 // Update to match your exact total frame count
const FRAME_PATH = '/hero/frames/f_' // Path prefix for frame images
const PUSH_START = 0.75 // Progress at which scale push begins (0.0 - 1.0)
const PUSH_AMOUNT = 0.12 // Maximum scale factor (1.12x)

export type NarrativeBeat = {
  eyebrow: string
  heading: string
  body: string
  align: 'left' | 'right' | 'center'
  enter: number
  exit: number
}

const DEFAULT_BEATS: NarrativeBeat[] = [
  {
    eyebrow: '01 / INITIATION',
    heading: 'A new dimension\nof motion.',
    body: 'Frame-by-frame scrub rendering driven by smooth scroll momentum.',
    align: 'left',
    enter: 0.08,
    exit: 0.30,
  },
  {
    eyebrow: '02 / PRECISION',
    heading: 'Hardware accelerated.\nSub-frame exact.',
    body: 'Zero seek latency across desktop and mobile viewports.',
    align: 'right',
    enter: 0.40,
    exit: 0.62,
  },
  {
    eyebrow: '03 / CULMINATION',
    heading: 'The future\nis responsive.',
    body: 'Seamless transition into your primary application call to action.',
    align: 'left',
    enter: 0.68,
    exit: 0.88,
  },
]

interface VideoScrollHeroProps {
  totalFrames?: number
  framePath?: string
  beats?: NarrativeBeat[]
  onCtaClick?: () => void
  ctaText?: string
}

export default function VideoScrollHero({
  totalFrames = TOTAL_FRAMES,
  framePath = FRAME_PATH,
  beats = DEFAULT_BEATS,
  onCtaClick,
  ctaText = 'Explore Architecture',
}: VideoScrollHeroProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const wordmarkRef = useRef<HTMLDivElement>(null)
  const hintRef = useRef<HTMLDivElement>(null)
  const scrimRef = useRef<HTMLDivElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)

  const imagesRef = useRef<(HTMLImageElement | null)[]>([])
  const activeFrameRef = useRef(-1)

  // 1. Asynchronously preload frame images
  useEffect(() => {
    const imgs: (HTMLImageElement | null)[] = new Array(totalFrames).fill(null)

    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image()
      const padIndex = String(i).padStart(4, '0')
      img.src = `${framePath}${padIndex}.jpg`
      imgs[i - 1] = img
    }
    imagesRef.current = imgs
  }, [totalFrames, framePath])

  // 2. Set up Canvas, ScrollTrigger, and Ticker Physics Loop
  useEffect(() => {
    const rootEl = rootRef.current
    const canvas = canvasRef.current
    if (!rootEl || !canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Reduced motion accessibility check
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return

    const isMobile = window.matchMedia('(max-width: 768px)').matches

    function smoothstep(t: number) {
      return t * t * (3 - 2 * t)
    }

    function calculateOpacity(progress: number, enter: number, exit: number) {
      const fadeDuration = 0.05
      if (progress < enter) return 0
      if (progress < enter + fadeDuration) return smoothstep((progress - enter) / fadeDuration)
      if (progress < exit - fadeDuration) return 1
      if (progress < exit) return 1 - smoothstep((progress - (exit - fadeDuration)) / fadeDuration)
      return 0
    }

    // Set canvas dimensions to viewport size with Retina devicePixelRatio support
    const updateCanvasDimensions = () => {
      const dpr = window.devicePixelRatio || 1
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
    }
    updateCanvasDimensions()
    window.addEventListener('resize', updateCanvasDimensions)

    let targetFrame = 0
    let currentFrame = 0

    // Render frame to canvas with aspect-ratio cover scaling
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

      // Apply subtle scroll push-in scale
      renderWidth *= scale
      renderHeight *= scale

      const x = (cw - renderWidth) / 2
      const y = (ch - renderHeight) / 2

      ctx.drawImage(img, x, y, renderWidth, renderHeight)
    }

    const renderFrameIndex = (index: number, scale: number) => {
      const img = imagesRef.current[index]
      if (img && img.complete && img.naturalWidth > 0) {
        drawImageToCanvas(img, scale)
      }
    }

    // Smooth physics lerp loop evaluated on GSAP ticker
    const tick = () => {
      // Lerp factor 0.14 provides luxurious momentum physics
      currentFrame += (targetFrame - currentFrame) * 0.14
      const frameToDraw = Math.min(Math.max(Math.round(currentFrame), 0), totalFrames - 1)

      if (frameToDraw !== activeFrameRef.current) {
        activeFrameRef.current = frameToDraw
        const pushProgress =
          frameToDraw / totalFrames <= PUSH_START
            ? 0
            : smoothstep((frameToDraw / totalFrames - PUSH_START) / (1 - PUSH_START))
        const scaleVal = 1 + PUSH_AMOUNT * pushProgress
        renderFrameIndex(frameToDraw, scaleVal)
      }
    }

    gsap.ticker.add(tick)

    const pinDistance = isMobile ? '+=500%' : '+=600%'

    // Main ScrollTrigger Pin Instance
    const st = ScrollTrigger.create({
      trigger: rootEl,
      start: 'top top',
      end: pinDistance,
      pin: true,
      scrub: 0.5,
      anticipatePin: 1,
      onUpdate: (self) => {
        const p = self.progress

        // Direct scroll progress mapping (0.0 -> 1.0) to frame index
        targetFrame = Math.floor(p * (totalFrames - 1))

        // Wordmark and Scroll Hint fading
        if (wordmarkRef.current) {
          wordmarkRef.current.style.opacity = Math.max(0, 1 - p / 0.12).toFixed(3)
        }
        if (hintRef.current) {
          hintRef.current.style.opacity = Math.max(0, 1 - p / 0.03).toFixed(3)
        }

        // Scrim background darkening and CTA trigger at final sequence stage
        const ctaProgress = Math.min(Math.max((p - 0.94) / 0.05, 0), 1)
        if (scrimRef.current) {
          scrimRef.current.style.opacity = Math.min(Math.max((p - 0.90) / 0.07, 0), 1).toFixed(3)
        }
        if (ctaRef.current) {
          ctaRef.current.style.opacity = ctaProgress.toFixed(3)
          ctaRef.current.style.transform = `translateX(-50%) translateY(${((1 - ctaProgress) * 16).toFixed(2)}px)`
          ctaRef.current.style.pointerEvents = ctaProgress > 0.6 ? 'auto' : 'none'
        }
      },
    })

    // Narrative Beats positioning & opacity animation
    const beatNodes = rootEl.querySelectorAll<HTMLElement>('[data-beat]')
    beatNodes.forEach((node) => {
      const enter = parseFloat(node.dataset.enter || '0')
      const exit = parseFloat(node.dataset.exit || '1')

      ScrollTrigger.create({
        trigger: rootEl,
        start: 'top top',
        end: pinDistance,
        scrub: true,
        onUpdate: (self) => {
          const opacity = calculateOpacity(self.progress, enter, exit)
          gsap.set(node, { opacity, y: (1 - opacity) * 22, force3D: true })
        },
      })
    })

    // Teardown event listeners and tickers on component unmount
    return () => {
      window.removeEventListener('resize', updateCanvasDimensions)
      gsap.ticker.remove(tick)
      st.kill()
    }
  }, [totalFrames])

  return (
    <div ref={rootRef} className="ritual-hero">
      <div className="ritual-hero__stage">
        {/* Frame Sequence Canvas */}
        <canvas ref={canvasRef} className="ritual-hero__canvas" />

        {/* Gradient Scrim for CTA contrast */}
        <div ref={scrimRef} className="ritual-hero__scrim" />

        {/* Synchronized Overlays */}
        <div className="ritual-hero__overlay">
          <div ref={wordmarkRef} className="ritual-hero__wordmark">
            Vanguard System
          </div>

          {beats.map((b) => (
            <div
              key={b.eyebrow}
              data-beat
              data-enter={b.enter}
              data-exit={b.exit}
              className={`ritual-hero__beat ritual-hero__beat--${b.align}`}
            >
              <p className="ritual-hero__eyebrow">{b.eyebrow}</p>
              <h2 className="ritual-hero__heading">
                {b.heading.split('\n').map((line, idx) => (
                  <span key={idx}>
                    {line}
                    <br />
                  </span>
                ))}
              </h2>
              <p className="ritual-hero__body">{b.body}</p>
            </div>
          ))}

          <div ref={hintRef} className="ritual-hero__hint">
            Scroll to Explore
          </div>

          <div ref={ctaRef} className="ritual-hero__cta">
            <button onClick={onCtaClick} className="ritual-hero__button">
              {ctaText}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
```

---

## 3. Associated CSS Stylesheet (`VideoScrollHero.css`)

```css
.ritual-hero {
  position: relative;
  width: 100%;
  height: 100vh;
  background-color: #050505;
  overflow: hidden;
}

.ritual-hero__stage {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.ritual-hero__canvas {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.ritual-hero__scrim {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at center, transparent 30%, rgba(0, 0, 0, 0.85) 100%);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.3s ease;
}

.ritual-hero__overlay {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 10;
}

.ritual-hero__wordmark {
  position: absolute;
  top: 2rem;
  left: 2rem;
  font-family: monospace, sans-serif;
  font-size: 0.875rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.7);
}

.ritual-hero__beat {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  max-width: 480px;
  padding: 0 2rem;
  opacity: 0;
  will-change: transform, opacity;
}

.ritual-hero__beat--left {
  left: 5%;
}

.ritual-hero__beat--right {
  right: 5%;
  text-align: right;
}

.ritual-hero__beat--center {
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
}

.ritual-hero__eyebrow {
  font-family: monospace;
  font-size: 0.75rem;
  letter-spacing: 0.15em;
  color: #a1a1aa;
  text-transform: uppercase;
  margin-bottom: 0.75rem;
}

.ritual-hero__heading {
  font-size: 2.5rem;
  line-height: 1.1;
  font-weight: 600;
  color: #ffffff;
  margin-bottom: 1rem;
}

.ritual-hero__body {
  font-size: 1rem;
  line-height: 1.5;
  color: #d4d4d8;
}

.ritual-hero__hint {
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  font-size: 0.75rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.5);
}

.ritual-hero__cta {
  position: absolute;
  bottom: 15%;
  left: 50%;
  transform: translateX(-50%);
  opacity: 0;
  pointer-events: none;
}

.ritual-hero__button {
  background: #ffffff;
  color: #000000;
  border: none;
  padding: 1rem 2.5rem;
  font-size: 0.875rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  border-radius: 9999px;
  cursor: pointer;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.ritual-hero__button:hover {
  background: #e4e4e7;
  transform: scale(1.03);
}
```
