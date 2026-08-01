# The Onyx Oracle — production build (Next.js + GSAP + Lenis)

This is the deployable version. The vanilla prototype in the folder above proves
the timing with stills; this one scrubs the finished video.

## Install

```bash
npm install
npm run dev
```

`gsap` and `lenis` are both in `package.json`. Nothing else is required — no
Three.js, no Framer Motion, no scroll library beyond Lenis.

## File placement

```
app/layout.tsx
app/page.tsx
app/globals.css
components/RitualHero.tsx
components/SmoothScroll.tsx
public/hero/ritual_1440.mp4     <- you produce this
public/hero/ritual_1440.webm    <- optional, better compression
public/hero/poster.webp         <- supplied, in 05_web_export/
```

Add the `@/*` path alias to `tsconfig.json` if your project doesn't have it:

```json
{ "compilerOptions": { "paths": { "@/*": ["./*"] } } }
```

## The three things that will break it

**1. Encoding without `-g 1`.** Every frame must be a keyframe. If you skip
this, each scroll seek decodes from the nearest I-frame and the scrub stutters
regardless of how good the code is. This is the single most common failure.

```bash
ffmpeg -i master_ritual_2160p.mp4 -vf "scale=2560:-2" -an \
  -c:v libx264 -preset slow -crf 20 -g 1 -keyint_min 1 -sc_threshold 0 \
  -pix_fmt yuv420p -movflags +faststart public/hero/ritual_1440.mp4
```

The file will be large — that is expected and unavoidable for scrubbing.

**2. Writing `currentTime` from the scroll handler.** `RitualHero` deliberately
routes every seek through a proxy and a single GSAP ticker callback. Don't
"simplify" that into a direct assignment in `onUpdate`.

**3. `DURATION` drifting from the encode.** It's `28` in `RitualHero.tsx`. If
the final cut lands at a different length, change it there or the playhead and
the copy beats desynchronise.

## Tuning

| What | Where |
|---|---|
| Scroll length | `end: '+=300%'` in `RitualHero.tsx` |
| Scrub weight | `scrub: 0.6` |
| Push-in start / amount | `PUSH_START`, `PUSH_AMOUNT` |
| Push-in focal point | `transform-origin` on `.ritual__video` |
| Copy beat timing | `enter` / `exit` in the `BEATS` array |
| Scroll momentum | `duration: 1.1` in `SmoothScroll.tsx` |

## Checks before you ship

- Scrub up **and** down. Reverse scrubbing is where bad encodes reveal themselves.
- Throttle to mid-range mobile in DevTools and confirm 60fps.
- DevTools → Rendering → Emulate `prefers-reduced-motion` and confirm the static
  fallback reads properly.
- Real iOS Safari. The muted-autoplay-then-pause trick in `onLoadedData` is what
  unlocks seeking there; simulators can mask problems with it.
- Confirm nothing overlaps the figure between 75% and 100%.
