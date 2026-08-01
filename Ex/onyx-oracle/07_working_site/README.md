# The Onyx Oracle — working scroll hero

## Run it

Open `index.html` in any browser. That's it — no build step, no dependencies, no server required. (A local server is nicer but not needed.)

```bash
python3 -m http.server 8080   # then visit http://localhost:8080
```

## What this is

A complete, working implementation of the scroll ritual using the **six generated keyframes**, cross-dissolved and driven by scroll position, with the 12% camera push-in, the copy beats, and the CTA gate all wired to the storyboard timings.

It is the real architecture. When you have the Veo/Gemini video, you swap the image layer for a `<video>` and everything else stays exactly as it is.

## QA hook

Append a hash to freeze the stage at any scroll position — useful for screenshots and for checking a specific beat:

```
index.html#p=0.00   landing, standing in reverence
index.html#p=0.30   descent
index.html#p=0.55   enthroned, beat II
index.html#p=0.82   blessing
index.html#p=1.00   the grin + CTA
```

## Where the storyboard lives in the code

Everything tunable is at the top of the script block:

```js
var STOPS      = [0.00, 0.20, 0.375, 0.66, 0.90, 1.00]; // keyframe scroll stops
var DISSOLVE   = 0.055;   // cross-fade length
var PUSH_START = 0.75;    // Camera B begins
var PUSH_AMT   = 0.12;    // 12% push-in
```

Scroll length is set by `.track { height: 400vh }` in the CSS. Copy beats are positioned by `data-enter` / `data-exit` attributes directly on the markup.

## Swapping in the video later

1. Drop `ritual_1440.mp4` / `.webm` into `assets/`.
2. Replace the six `<img>` tags inside `#figure` with the `<video>` element from `00_docs/08_technical_implementation_guide.md` §3.3.
3. In `render()`, replace the `frameOpacities` block with `video.currentTime = p * 28`.
4. Everything else — push-in, beats, scrim, CTA, reduced-motion path — needs no changes.

**Critical:** the video must be re-encoded with every frame as a keyframe or scrubbing will stutter badly. The ffmpeg command is in §2 of the technical guide.

## Accessibility

`prefers-reduced-motion: reduce` drops the pin entirely and renders a static hero with all copy in normal document flow. Test it with DevTools → Rendering → Emulate CSS media feature.

## Known limitations of this build

- Six stills cross-dissolved, not continuous motion. The transitions read as dissolves, not as a body moving. That is exactly what the video replaces.
- The keyframes were generated independently, so small identity details drift slightly between them (fold placement, throne brightness). The composite alignment in `compose.sh` hides most of it.
- The throne in the seated frames is brighter than the design spec wants. Worth one more generation pass.
