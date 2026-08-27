# Narrative Overlay Beats & Progress Orchestration

A critical element of the Ritual Hero scroll effect is synchronizing narrative copy, typography, dark scrim overlays, and CTA interactive buttons to the video frame scrubbing sequence.

---

## 1. Defining Narrative Beats

A narrative beat represents a distinct story phase that reveals text when the user reaches a specific normalized scroll window `[enter, exit]`.

### Example Beat Configuration Schema

```typescript
type Beat = {
  eyebrow: string    // Chapter index or secondary tag (e.g. "I — The Premise")
  heading: string    // Main title text (multiline supported via \n)
  body: string       // Supporting descriptive copy
  align: 'left' | 'right' | 'center' // Layout alignment on screen
  enter: number      // Scroll progress percentage to trigger fade-in (0.0 to 1.0)
  exit: number       // Scroll progress percentage to trigger fade-out (0.0 to 1.0)
}
```

---

## 2. Scroll Progress Timeline Mapping

For a typical 600vh scroll pin distance (`TOTAL_FRAMES = 800`):

```text
Progress (0.00 - 1.00)
|--- 0.00 - 0.05 ---| Wordmark & Scroll Hint visible
|--- 0.08 - 0.30 ---| BEAT I (Left aligned): Introduction & Premise
|--- 0.40 - 0.62 ---| BEAT II (Right aligned): Proof & Architecture
|--- 0.68 - 0.88 ---| BEAT III (Left/Center aligned): Promise & Vision
|--- 0.90 - 1.00 ---| Scrim darkening, Video push-in scale (1.12x), CTA button reveal
```

---

## 3. Smoothstep Interpolation Formula

Avoid linear fading (`opacity = progress`), which creates mechanical-looking text reveals. Use cubic smoothstep easing to make text enter and exit gracefully:

```javascript
function smoothstep(t) {
  // Clamped cubic easing curve
  return t * t * (3 - 2 * t);
}

function fadeRange(progress, enter, exit, fadeDuration = 0.05) {
  if (progress < enter) return 0;
  if (progress < enter + fadeDuration) return smoothstep((progress - enter) / fadeDuration);
  if (progress < exit - fadeDuration) return 1;
  if (progress < exit) return 1 - smoothstep((progress - (exit - fadeDuration)) / fadeDuration);
  return 0;
}
```

---

## 4. Scrim Overlays & CTA Gating

As the scroll approaches the end of the sequence (progress `> 0.90`), the underlying video canvas should be subtly darkened using a radial scrim to ensure maximum legibility for the final call to action.

```javascript
// Scrim opacity ramp (0.90 -> 0.97)
const scrimOpacity = Math.min(Math.max((progress - 0.90) / 0.07, 0), 1);
scrimElement.style.opacity = scrimOpacity.toFixed(3);

// CTA reveal & pointer events gating (0.94 -> 0.99)
const ctaProgress = Math.min(Math.max((progress - 0.94) / 0.05, 0), 1);
ctaElement.style.opacity = ctaProgress.toFixed(3);
ctaElement.style.transform = `translateX(-50%) translateY(${(1 - ctaProgress) * 16}px)`;
ctaElement.style.pointerEvents = ctaProgress > 0.6 ? 'auto' : 'none';
```

---

## 5. Responsive Beat Layout Rules

1. **Mobile Padding & Font Scale**: On screens `< 768px`, collapse `left` and `right` beat alignments to center or full width with `padding: 0 1.5rem` to prevent text truncation.
2. **Line Heights**: Set tight line height (`line-height: 1.1` to `1.2`) on hero headings to keep text blocks compact and clear of video focal points.
3. **Contrast**: Use high contrast colors (#ffffff for headings, #a1a1aa for eyebrows, #d4d4d8 for body text) with dark background canvas.
