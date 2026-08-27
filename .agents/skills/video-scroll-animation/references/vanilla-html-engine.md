# Vanilla HTML5 & JavaScript Canvas Scroll Engine

This document provides a clean, dependency-minimal Vanilla HTML/CSS/JS implementation of the Ritual Hero scroll animation effect.

---

## 1. Directory Structure

```text
my-project/
  index.html
  style.css
  script.js
  assets/
    frames/
      f_0001.jpg
      f_0002.jpg
      ...
```

---

## 2. HTML Markup (`index.html`)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Ritual Hero Video Scroll</title>
  <link rel="stylesheet" href="style.css">
  <!-- GSAP & ScrollTrigger CDN -->
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
</head>
<body>

  <!-- Pinning Stage -->
  <div id="hero-stage" class="hero">
    <canvas id="hero-canvas"></canvas>
    <div id="hero-scrim" class="scrim"></div>

    <div class="overlay">
      <div id="wordmark" class="wordmark">Project Gaia</div>

      <!-- Narrative Beats -->
      <div class="beat beat-left" data-beat data-enter="0.08" data-exit="0.30">
        <p class="eyebrow">Phase I</p>
        <h2>Autonomous<br>Intelligence</h2>
        <p>Direct event-driven execution with continuous validation.</p>
      </div>

      <div class="beat beat-right" data-beat data-enter="0.40" data-exit="0.62">
        <p class="eyebrow">Phase II</p>
        <h2>Zero Latency<br>Precision</h2>
        <p>Continuous model signals anchored to closed bar bounds.</p>
      </div>

      <div class="beat beat-left" data-beat data-enter="0.68" data-exit="0.88">
        <p class="eyebrow">Phase III</p>
        <h2>Absolute<br>Alignment</h2>
        <p>Institutional precision engineered for production resilience.</p>
      </div>

      <div id="scroll-hint" class="hint">Scroll to begin</div>

      <div id="hero-cta" class="cta">
        <button id="cta-button">Launch Console</button>
      </div>
    </div>
  </div>

  <!-- Following Content Section -->
  <section class="next-section">
    <h2>System Ready</h2>
    <p>The canvas sequence completes seamlessly into standard document flow.</p>
  </section>

  <script src="script.js"></script>
</body>
</html>
```

---

## 3. JavaScript Engine (`script.js`)

```javascript
document.addEventListener('DOMContentLoaded', () => {
  gsap.registerPlugin(ScrollTrigger);

  const TOTAL_FRAMES = 804;
  const FRAME_PATH = 'assets/frames/f_';
  const PUSH_START = 0.75;
  const PUSH_AMOUNT = 0.12;

  const stage = document.getElementById('hero-stage');
  const canvas = document.getElementById('hero-canvas');
  const ctx = canvas.getContext('2d');
  const scrim = document.getElementById('hero-scrim');
  const wordmark = document.getElementById('wordmark');
  const hint = document.getElementById('scroll-hint');
  const cta = document.getElementById('hero-cta');

  let images = [];
  let targetFrame = 0;
  let currentFrame = 0;
  let activeFrame = -1;

  // 1. Async Preload Frames
  for (let i = 1; i <= TOTAL_FRAMES; i++) {
    const img = new Image();
    const pad = String(i).padStart(4, '0');
    img.src = `${FRAME_PATH}${pad}.jpg`;
    images.push(img);
  }

  // Helper smoothstep function
  function smoothstep(t) {
    return t * t * (3 - 2 * t);
  }

  function calculateOpacity(p, enter, exit) {
    const fade = 0.05;
    if (p < enter) return 0;
    if (p < enter + fade) return smoothstep((p - enter) / fade);
    if (p < exit - fade) return 1;
    if (p < exit) return 1 - smoothstep((p - (exit - fade)) / fade);
    return 0;
  }

  // 2. Resize Handler
  function resizeCanvas() {
    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  // 3. Render Image to Canvas with Cover Scale
  function drawFrame(img, scale) {
    const cw = canvas.width;
    const ch = canvas.height;
    ctx.clearRect(0, 0, cw, ch);

    const iw = img.naturalWidth || 1920;
    const ih = img.naturalHeight || 1080;
    const imageAspect = iw / ih;
    const canvasAspect = cw / ch;

    let rw = cw;
    let rh = ch;

    if (canvasAspect > imageAspect) {
      rh = ch;
      rw = ch * imageAspect;
    } else {
      rw = cw;
      rh = cw / imageAspect;
    }

    rw *= scale;
    rh *= scale;

    const x = (cw - rw) / 2;
    const y = (ch - rh) / 2;

    ctx.drawImage(img, x, y, rw, rh);
  }

  // 4. Lerp Ticker Loop
  function tick() {
    currentFrame += (targetFrame - currentFrame) * 0.14;
    const drawIdx = Math.min(Math.max(Math.round(currentFrame), 0), TOTAL_FRAMES - 1);

    if (drawIdx !== activeFrame) {
      activeFrame = drawIdx;
      const progress = drawIdx / TOTAL_FRAMES;
      const push = progress <= PUSH_START ? 0 : smoothstep((progress - PUSH_START) / (1 - PUSH_START));
      const scale = 1 + PUSH_AMOUNT * push;

      const img = images[drawIdx];
      if (img && img.complete && img.naturalWidth > 0) {
        drawFrame(img, scale);
      }
    }
  }

  gsap.ticker.add(tick);

  // 5. ScrollTrigger Controller
  ScrollTrigger.create({
    trigger: stage,
    start: 'top top',
    end: '+=600%',
    pin: true,
    scrub: 0.5,
    onUpdate: (self) => {
      const p = self.progress;
      targetFrame = Math.floor(p * (TOTAL_FRAMES - 1));

      if (wordmark) wordmark.style.opacity = Math.max(0, 1 - p / 0.12).toFixed(3);
      if (hint) hint.style.opacity = Math.max(0, 1 - p / 0.03).toFixed(3);

      const ctaP = Math.min(Math.max((p - 0.94) / 0.05, 0), 1);
      if (scrim) scrim.style.opacity = Math.min(Math.max((p - 0.90) / 0.07, 0), 1).toFixed(3);
      if (cta) {
        cta.style.opacity = ctaP.toFixed(3);
        cta.style.transform = `translateX(-50%) translateY(${((1 - ctaP) * 16).toFixed(2)}px)`;
        cta.style.pointerEvents = ctaP > 0.6 ? 'auto' : 'none';
      }
    }
  });

  // 6. Narrative Beats Fading
  document.querySelectorAll('[data-beat]').forEach((node) => {
    const enter = parseFloat(node.dataset.enter);
    const exit = parseFloat(node.dataset.exit);

    ScrollTrigger.create({
      trigger: stage,
      start: 'top top',
      end: '+=600%',
      scrub: true,
      onUpdate: (self) => {
        const o = calculateOpacity(self.progress, enter, exit);
        gsap.set(node, { opacity: o, y: (1 - o) * 22 });
      }
    });
  });
});
```
