# 08 — Technical Implementation Guide

> **This file is the handoff document for the AI coding agent.** It is written to be pasted in whole. It assumes no knowledge of the rest of the project.

---

## 1. Brief for the coding agent

Build a **pinned, scroll-scrubbed video hero section**. While the hero is pinned, the user's scroll drives the playhead of a 28-second video instead of moving the page. Text overlays fade in and out at fixed scroll progress points. When the sequence completes, the pin releases and the page scrolls normally.

The video shows a marble statue performing a slow ritual against a pure black background. **The page background and the video background are both `#000000`, so the figure must appear to float in the page itself with no visible video edge.**

### Chosen stack — use this

| Layer | Choice | Why |
|---|---|---|
| Framework | **Next.js (App Router) + React + TypeScript** | Best asset handling and deployment story |
| Scroll engine | **GSAP + ScrollTrigger** | The only mature, reliable scrubbing + pinning solution |
| Smooth scroll | **Lenis** | Fixes the jittery native-scroll scrub on Windows and trackpads |
| Playback | **Native `<video>` with `currentTime` scrubbing** | Far lighter than WebGL for pre-rendered footage |
| Fallback | Static `<img>` + CSS | For reduced-motion, save-data and failed decode |
| Styling | Tailwind or CSS modules | No preference |

**Do not use** Three.js or React Three Fiber. There is no live 3D — the assets are pre-rendered video, and WebGL would add weight for zero gain.

---

## 2. Assets delivered

All files live in `/public/hero/`.

| File | Notes |
|---|---|
| `ritual_1440.mp4` | H.264, 28.0 s, 30 fps, **keyframe every frame** |
| `ritual_1440.webm` | VP9, same |
| `ritual_720.mp4` / `.webm` | Low-bandwidth desktop |
| `ritual_mobile_720.mp4` / `.webm` | 9:16, 22 s |
| `idle_loop_720.webm` | 3.5 s seamless loop, pre-scroll state |
| `poster_kf01.webp` | First frame poster |
| `poster_kf04.webp` | Reduced-motion hero still |
| `poster_kf06.webp` | Final frame |

### CRITICAL: the video must be all-keyframe

Scrubbing `currentTime` on a normally-encoded video is unusably slow because the browser must decode from the nearest keyframe. Re-encode with a GOP of 1:

```bash
# MP4 / H.264 — every frame a keyframe
ffmpeg -i master_ritual_2160p.mp4 \
  -vf "scale=2560:-2" -an \
  -c:v libx264 -preset slow -crf 20 \
  -g 1 -keyint_min 1 -sc_threshold 0 \
  -pix_fmt yuv420p -movflags +faststart \
  ritual_1440.mp4

# WebM / VP9
ffmpeg -i master_ritual_2160p.mp4 \
  -vf "scale=2560:-2" -an \
  -c:v libvpx-vp9 -crf 30 -b:v 0 \
  -g 1 -keyint_min 1 \
  ritual_1440.webm
```

This inflates file size roughly 3–5×. That is the correct trade. Keep `ritual_1440.mp4` under ~8 MB and the mobile file under ~4 MB by lowering resolution before you lower the keyframe density.

---

## 3. Implementation

### 3.1 Install

```bash
npm i gsap lenis
```

### 3.2 Smooth scroll provider

```tsx
// app/providers/SmoothScroll.tsx
"use client"
import { useEffect } from "react"
import Lenis from "lenis"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.9 })
    lenis.on("scroll", ScrollTrigger.update)

    const raf = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
    }
  }, [])

  return <>{children}</>
}
```

### 3.3 The hero component

```tsx
// app/components/RitualHero.tsx
"use client"
import { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const DURATION = 28 // seconds of footage
const SCROLL_DISTANCE = "+=300%" // 300vh of scroll drives it

export default function RitualHero() {
  const root = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (mq.matches) { setReduced(true); return }

    const v = video.current!
    const ctx = gsap.context(() => {
      // A proxy object we tween, so GSAP interpolates smoothly and we
      // write to currentTime on rAF instead of on every scroll event.
      const playhead = { time: 0 }

      const start = () => {
        gsap.to(playhead, {
          time: DURATION,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: SCROLL_DISTANCE,
            scrub: 0.6,          // the buttery feel lives here
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              root.current!.dataset.progress = self.progress.toFixed(3)
            },
          },
          onUpdate: () => {
            if (v.readyState >= 2) v.currentTime = playhead.time
          },
        })

        // Copy overlays, driven by the same scroll range.
        const copy = gsap.utils.toArray<HTMLElement>("[data-copy]")
        copy.forEach((el) => {
          const enter = Number(el.dataset.enter)
          const exit = Number(el.dataset.exit)
          gsap.fromTo(el,
            { opacity: 0, y: 24 },
            {
              opacity: 1, y: 0, ease: "none",
              scrollTrigger: {
                trigger: root.current,
                start: `top+=${enter * 3}% top`,
                end: `top+=${(enter + 4) * 3}% top`,
                scrub: true,
              },
            })
          gsap.to(el, {
            opacity: 0, y: -16, ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: `top+=${(exit - 4) * 3}% top`,
              end: `top+=${exit * 3}% top`,
              scrub: true,
            },
          })
        })
      }

      if (v.readyState >= 2) start()
      else v.addEventListener("loadeddata", start, { once: true })
    }, root)

    return () => ctx.revert()
  }, [])

  if (reduced) {
    return (
      <section className="relative min-h-screen bg-black">
        <img src="/hero/poster_kf04.webp" alt=""
             className="mx-auto h-screen w-auto object-contain" />
        {/* render all copy blocks statically here */}
      </section>
    )
  }

  return (
    <section ref={root} className="relative h-screen w-full overflow-hidden bg-black">
      <video
        ref={video}
        className="absolute inset-0 h-full w-full object-cover"
        poster="/hero/poster_kf01.webp"
        muted playsInline preload="auto"
        // @ts-expect-error vendor attr
        disablePictureInPicture
      >
        <source src="/hero/ritual_1440.webm" type="video/webm" />
        <source src="/hero/ritual_1440.mp4" type="video/mp4" />
      </video>

      <div className="pointer-events-none absolute inset-0">
        <div data-copy data-enter="8"  data-exit="30" className="absolute left-[8%] top-[38%] max-w-sm text-white">
          {/* Headline A — the premise */}
        </div>
        <div data-copy data-enter="40" data-exit="62" className="absolute right-[8%] top-[38%] max-w-sm text-right text-white">
          {/* Headline B — the proof */}
        </div>
        <div data-copy data-enter="68" data-exit="88" className="absolute left-[8%] top-[38%] max-w-sm text-white">
          {/* Headline C — the promise */}
        </div>
        <div data-copy data-enter="94" data-exit="101" className="pointer-events-auto absolute bottom-[10%] left-1/2 -translate-x-1/2">
          {/* CTA */}
        </div>
      </div>
    </section>
  )
}
```

### 3.4 iOS Safari unlock

Safari refuses to decode a video that has never been played. Without this, mobile shows a black rectangle.

```tsx
useEffect(() => {
  const v = video.current!
  const unlock = () => {
    v.play().then(() => { v.pause(); v.currentTime = 0 }).catch(() => {})
    window.removeEventListener("touchstart", unlock)
    window.removeEventListener("click", unlock)
  }
  window.addEventListener("touchstart", unlock, { once: true, passive: true })
  window.addEventListener("click", unlock, { once: true })
}, [])
```

### 3.5 Idle loop before first scroll

Show `idle_loop_720.webm` autoplaying muted on top of the main video. On the first scroll event (progress > 0.005), cross-fade it out over 400 ms and hand over to the scrubbed video. Do not swap `src` on a single element — use two stacked `<video>` elements and animate opacity.

---

## 4. Scroll progress map — authoritative

| Progress | Time | Phase | Rule |
|---|---|---|---|
| 0 – 5% | 0.0–1.5 s | Reverence | Held stillness. Do not shorten. |
| 5 – 37.5% | 1.5–10.5 s | Descent | Sitting down |
| 37.5 – 66% | 10.5–18.5 s | Judgment | Book lifted and opened |
| 66 – 75% | 18.5–21.0 s | Blessing | Right hand raised, glove ignites |
| 75 – 93% | 21.0–26.0 s | Revelation | Head raise, eyes ignite, 12% push-in |
| 93 – 100% | 26.0–28.0 s | Silence | The grin, then stillness |

**Hard rule: no overlay may cover the figure between 75% and 100%.** The reveal owns the screen. The CTA enters at 94%.

---

## 5. Performance requirements

- Hero payload: **≤ 8 MB desktop, ≤ 4 MB mobile.**
- Serve `ritual_720.*` when `navigator.connection.saveData` is true or `effectiveType` is `3g` or slower.
- `<link rel="preload" as="video">` is not reliable; instead render the `<video>` immediately with `preload="auto"` and keep the poster visible until `loadeddata`.
- Never write `currentTime` more than once per animation frame. The proxy-object pattern above already guarantees this.
- Target a sustained 60 fps scrub on a mid-range Android. If it drops, lower the video resolution before you lower the keyframe density.
- Lazy-mount the hero's ScrollTriggers only after `loadeddata` to avoid a layout thrash on first paint.

---

## 6. Accessibility requirements

- `prefers-reduced-motion: reduce` → static `poster_kf04.webp` with all copy rendered normally in the document flow. No pin, no Lenis.
- The video is decorative: `aria-hidden="true"`, empty `alt` on posters.
- All headline copy must exist in the DOM as real text at full opacity for screen readers even when visually faded — use `opacity` transitions, never `display:none` or `visibility:hidden`.
- The CTA must be keyboard-reachable without scrolling through the entire pinned section — add a visually-hidden skip link at the top of the hero.
- WCAG AA contrast for all copy on `#000000`.

---

## 7. Definition of done

1. Scrubbing is smooth in both directions on Chrome desktop, Safari desktop, iOS Safari and a mid-range Android.
2. No visible seam between the video edge and the page background at any viewport size.
3. Poster is visible from first paint — never a blank black hole.
4. The pin releases cleanly at 100% into a `#000000` next section.
5. Reduced-motion path renders fully and is not degraded content.
6. Lighthouse performance ≥ 85 on mobile.
7. Nothing overlaps the figure after 75%.
