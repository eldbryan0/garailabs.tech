---
name: video-scroll-animation
description: >-
  Build Apple-grade frame-scrubbing video scroll animations ("Ritual Hero effect") using GSAP ScrollTrigger, HTML5 Canvas 2D image sequences, and Lerp physics momentum. Use when asked to turn a video asset into a smooth, interactive scroll sequence with synced narrative text cards, pinning, and responsive controls.
---

# Video Scroll Animation Skill (The Ritual Hero Effect)

This skill equips an AI agent with the end-to-end blueprint to transform any video asset into a high-performance, frame-scrubbed interactive scroll hero experience.

---

## 1. Core Architecture & Why Canvas Image Sequence Wins

Traditional scroll-driven video using `<video>.currentTime` seeking suffers from high latency, keyframe stuttering, variable browser decode support (especially on iOS Safari), and high CPU overhead.

The **Ritual Hero Architecture** solves this using:
1. **FFmpeg Frame Extraction**: Pre-processing the source video into a sequence of high-quality, lightweight image frames (WebP or high-compression JPG).
2. **HTML5 Canvas 2D Rendering**: Drawing individual frame images directly to a responsive 2D canvas, giving 60fps locked, sub-frame accurate scrubbing across all devices and browsers.
3. **Dual-Loop Physics (Lerp Momentum)**:
   - **GSAP ScrollTrigger**: Listens to page scroll progress (0.0 to 1.0) and updates a target frame index.
   - **RequestAnimationFrame Ticker**: Smoothly interpolates (`currentFrame += (targetFrame - currentFrame) * 0.14`) towards target frame. This eliminates scroll jitter and introduces luxury physical weight.
4. **Synchronized Overlay Beats**: Text cards, background scrims, and interactive call-to-action buttons fade in/out based on precise normalized scroll progress intervals.
5. **Reduced Motion & Mobile Adaptations**: Gracefully falls back to a static hero image when `prefers-reduced-motion: reduce` is enabled, and scales down pin distance and frame dimensions on mobile viewports.

---

## 2. Technical Workflow Step-by-Step

### Phase 1: Video Asset Preparation
Convert the target video file into an optimized image sequence.
- Refer to `[ffmpeg-processing.md](file://references/ffmpeg-processing.md)` for exact FFmpeg commands, resolution targets, quality flags, and file naming conventions (`/public/hero/frames/f_0001.jpg`).

### Phase 2: Canvas Engine Implementation
Set up the canvas container, responsive aspect-ratio cover-fitting math, high DPI device pixel ratio scaling, image preloading, and physics ticker loop.
- For React / Next.js implementation: see `[react-canvas-engine.md](file://references/react-canvas-engine.md)`.
- For Vanilla HTML/CSS/JS implementation: see `[vanilla-html-engine.md](file://references/vanilla-html-engine.md)`.

### Phase 3: GSAP ScrollTrigger Pinning & Ticker Binding
Pin the container for a scroll distance (e.g. `+=600%` on desktop, `+=500%` on mobile) and bind `onUpdate` to set `targetFrame`.
- Ensure Lenis smooth scroll or native smooth scrolling is initialized.
- Clean up ticker and ScrollTrigger instances on unmount/teardown to avoid memory leaks.

### Phase 4: Synchronizing Narrative Beats & UI Overlays
Structure animated copy blocks, title cards, subtle radial background scrims, and interactive CTA buttons triggered by normalized scroll progress.
- Refer to `[narrative-overlay-beats.md](file://references/narrative-overlay-beats.md)` for layout patterns, fade range smoothstep functions, and CTA gating.

---

## 3. Key Technical Rules & Safeguards

1. **Cover Aspect Fitting**:
   Compute `imageAspect = width / height` and `canvasAspect = canvasWidth / canvasHeight`. Scale render width/height so the video completely covers the viewport without black bars or letterboxing.
2. **Scroll Scale Push-In**:
   Add a subtle scale push (e.g. `1 + 0.12 * progress`) during the final 25% of the scroll progression to create depth and seamless transition into subsequent page content.
3. **No Black Flash Loading**:
   Display a static poster image or first frame immediately on canvas mount so the user never sees a blank dark canvas while frames load asynchronously.
4. **Memory Management**:
   Preload frame images into an array ref (`HTMLImageElement[]`). Clean up event listeners and GSAP tickers when navigating away or unmounting components.
5. **No Emojis**:
   Keep all generated code, comments, string literals, and documentation strictly ASCII-clean.

---

## 4. Reference Files Summary

| File | Content |
| --- | --- |
| `[ffmpeg-processing.md](file://references/ffmpeg-processing.md)` | Video frame extraction commands, directory layout, image compression, mobile assets |
| `[react-canvas-engine.md](file://references/react-canvas-engine.md)` | Complete Next.js/React TypeScript implementation of Ritual Hero scroll engine |
| `[vanilla-html-engine.md](file://references/vanilla-html-engine.md)` | Standalone HTML5 + Vanilla JS scroll engine implementation |
| `[narrative-overlay-beats.md](file://references/narrative-overlay-beats.md)` | Narrative beat configuration, smoothstep math, overlay scrims, CTA gating |
