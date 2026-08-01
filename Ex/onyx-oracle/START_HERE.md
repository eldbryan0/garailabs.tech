# THE ONYX ORACLE — final export

Everything for the scroll-driven hero: creative direction, the six finished
keyframes, a **working site you can open right now**, deployable production
source, and the prompts for the video you still need to generate.

---

## Open this first

```
07_working_site/index.html
```

Double-click it. No build, no install, no server. Scroll and the ritual plays.

Jump straight to any moment with a hash:

| URL | Moment |
|---|---|
| `index.html#p=0.00` | Standing in reverence |
| `index.html#p=0.30` | The descent |
| `index.html#p=0.55` | Enthroned, book open |
| `index.html#p=0.82` | The blessing |
| `index.html#p=1.00` | The grin, and the CTA |

---

## What's in the box

| Folder | Contents |
|---|---|
| `00_docs/` | The 12-document production bible — creative direction, character design, lighting, materials, storyboard, technical guide, QA |
| `02_keyframes/approved/` | The six finished keyframes, full resolution |
| `05_web_export/` | The same six, normalised to 1080×1920 WebP + poster. ~0.63 MB total |
| `06_prompts_used/` | Every prompt, the anchoring strategy, the guardrails, and the one rejection with reasons |
| `07_working_site/` | The runnable prototype (vanilla, zero dependencies) |
| `07_working_site/production-nextjs/` | Deployable Next.js + GSAP + Lenis source |
| `03_video_segments/`, `04_master/` | Empty — waiting on your Veo output |

---

## Two builds, and why

**`07_working_site/index.html`** — the prototype. Six stills cross-dissolved and
driven by scroll. It proves the timing, the copy rhythm, the push-in and the
CTA gate. It is honest about what it is: the transitions read as dissolves, not
as a body moving.

**`07_working_site/production-nextjs/`** — the real thing. Identical scroll
architecture, but it scrubs the finished video instead of dissolving stills.
Drop your footage in and it works.

The scroll logic is the same in both. Nothing you validate in the prototype gets
thrown away.

---

## What only you can do

1. **Generate the five video segments.** Prompts in `00_docs/06_video_prompts_
   gemini_veo.md`, start/end frame pairs in `02_keyframes/approved/`.
   IDLE 3.5s loop, S1 5s, S2 4s, S3 8s, S4 7s, S5 4s — **28.0s at 30fps**.
2. **Re-encode with `-g 1`.** Command in `production-nextjs/README.md`. Skip this
   and scrubbing stutters no matter how correct the code is. This is the most
   common way this kind of build fails.
3. **Drop the files into `public/hero/`** and follow the four-step swap in the
   prototype README.
4. **Write the real copy.** The three beats and the CTA are placeholders that
   exist to prove timing — they are not your messaging.
5. **`npm install` and deploy.**

---

## The three rules that must not be broken

1. The background is absolute `#000000` — on the page and inside every asset.
   Never a near-black, never a gradient.
2. Diamonds flash only when the facet, light or camera angle changes. 3–6 frames
   at 30fps. No idle twinkle, no particles, no sparkle overlays.
3. **The head does not rise before 75%.** The entire piece is built on that
   withheld reveal. Everything else is negotiable; this isn't.

---

## Decisions already made for you

- **Camera A:** 50mm equivalent, slight low angle at chest height, medium shot.
- **Camera B:** identical, with a 12% push-in eased across the 7-second head
  raise. No orbits, no shake, no dutch angles.
- **Stack:** Next.js + GSAP ScrollTrigger + Lenis, scrubbing pre-rendered video.
  Explicitly **not** Three.js — realtime WebGL cannot match faceted diamond
  dispersion on marble within any sane frame budget, and would cost more payload
  for a worse result.

---

## Known open item

KF02 reads as a ¾-turned lean rather than a true mid-crouch. It works as a
bridge frame and the Veo footage for S1→S2 replaces it completely — but if you
ever ship the stills-only version, regenerate that one frame first.
