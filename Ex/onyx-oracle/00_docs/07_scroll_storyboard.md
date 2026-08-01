# 07 — Scroll Storyboard

## 1. The scroll contract

The hero section is **pinned**. While it is pinned, the page does not move — scroll input drives the playhead of a 28-second video instead. When the playhead reaches the end, the pin releases and normal scrolling resumes.

| | Value |
|---|---|
| Master duration | **28.0 s** at 30 fps = 840 frames |
| Scroll distance mapped to it | **300 vh** (i.e. `end: "+=300%"`) |
| Scroll-to-time ratio | ~10.7 vh of scroll per second of footage |
| Direction | Fully scrubbable both ways — scrolling up rewinds the ritual |
| Before first scroll | The 3.5 s idle loop plays on its own |

> **Why 300 vh?** Less than 250 vh makes the ritual feel rushed and users blow past the reveal. More than 400 vh and people think the page is broken. 300 vh tests best for a ~28 s performance.

---

## 2. Master timing sheet

| Phase | Name | Time | Frames | Scroll progress | What happens |
|---|---|---|---|---|---|
| — | **Idle** | pre-roll | loop | 0% | Standing, bowed, palms cupped. One breath of stone. |
| 1 | **Reverence** | 0.0 – 1.5 s | 0–45 | 0 – 5% | Held. The user's first scroll only buys stillness. Deliberate. |
| 2 | **Descent** | 1.5 – 10.5 s | 45–315 | 5 – 37.5% | Knees bend, left hand takes the armrest, hips lower, body settles onto the throne, robe compresses. Head never rises. |
| 3 | **Judgment** | 10.5 – 18.5 s | 315–555 | 37.5 – 66% | Left hand takes the Book, lifts it with weight, opens the stone cover. Warm page light hits the bowed mask. |
| 4 | **Blessing** | 18.5 – 21.0 s | 555–630 | 66 – 75% | Right arm rises, palm opens. The glove ignites finger by finger. Head still bowed. |
| 5 | **Revelation** | 21.0 – 26.0 s | 630–780 | 75 – 93% | The pause, then the slow head raise. Mask ignites exponentially. White eyes emerge. Camera pushes in 12%. |
| 6 | **Silence** | 26.0 – 28.0 s | 780–840 | 93 – 100% | The grin spreads as a ripple of facet flashes. Then absolute stillness. Pin releases. |

---

## 3. Overlay choreography

The figure occupies the **centre ~40%** of the viewport. Everything else is black space for your copy. Overlays are driven by the **same scroll progress**, so they are part of the ritual rather than decoration on top of it.

| Element | Enters | Exits | Position | Motion |
|---|---|---|---|---|
| Brand wordmark | 0% (already visible) | 12% | Top-centre | Fade out only |
| Headline block A | 8% | 30% | Left third | Fade + 24 px rise |
| Headline block B | 40% | 62% | Right third | Fade + 24 px rise |
| Headline block C | 68% | 88% | Left third | Fade + 24 px rise |
| Scroll hint (“scroll” + line) | idle only | 3% | Bottom-centre | Fade, subtle pulse |
| Primary CTA | **94%** | stays | Bottom-centre | Fade + 16 px rise |

**Hard rule: nothing overlaps the figure between 75% and 100%.** The reveal gets the screen to itself. The CTA only arrives after the smile has landed.

Suggested copy rhythm (three beats, one idea each, short):
- A — the premise
- B — the proof
- C — the promise

---

## 4. Sound (optional, off by default)

If you add audio, it must be **muted by default** with a discreet toggle, and it should be one continuous ambient bed rather than synced effects — scrubbed audio sounds broken.

- 0 – 66%: a sub-bass drone, barely audible, ~40 Hz.
- 66 – 93%: the drone slowly rises in pitch and intensity.
- 93%: one deep impact on the smile, then silence.

---

## 5. Mobile variant

Mobile gets the **same ritual, shorter**: 22 s, mapped to 250 vh, using the 9:16 renders.

- Trim Phase 2 (descent) from 9 s to 6 s, and Phase 3 from 8 s to 6 s. Never trim Phase 5 or 6.
- Overlay copy stacks bottom-centre instead of left/right thirds.
- If the device reports `prefers-reduced-motion` or a saveData connection, skip the video entirely and show the **KF04 hero still** with the copy statically laid out, plus a tap-to-reveal that cross-fades to KF06.

---

## 6. The three things that will make or break this

1. **Do not let the head rise early.** If a user can see the face before 75%, the entire piece collapses.
2. **Protect the pause at 75–78%.** The instinct in QA will be to cut the dead air. Do not. The discomfort is the design.
3. **The exit must be clean.** When the pin releases at 100%, the next section should begin against the same `#000000` so the figure appears to simply scroll away rather than a panel sliding over him.
