# 09 — Lighting & Material Consistency Guide

The purpose of this file is simple: **make every generated frame look like the same object, photographed on the same day, on the same set.** Read it before generating anything, and re-read it whenever a frame "feels off" but you cannot say why.

---

## 1. The lighting rig — never changes

| Light | Position | Quality | Colour | Intensity |
|---|---|---|---|---|
| **Key** | 35° above eye line, 20° to camera-left, ~2.5 m from subject | Soft — a 1 m diffused overhead source | Neutral white `#FFFFFF` | 100% (reference) |
| **Book glow** | On the open pages, at lap height | Very soft, broad, area | Warm `#FFF6E2` | 12% |
| **Diamond bounce** | Emitted, not placed | Hard specular returns | Cool white + dispersion | Variable, physically derived |

**There is no fill light, no rim light, no background light, no practicals.** If a frame has a light source you cannot name from this table, it is wrong.

### Consequences you must preserve in every frame

- The **top of the hood** and the **left shoulder** are the brightest marble.
- The **right side of the figure** falls into near-total shadow. Do not rescue it.
- The **face is lit only by the book** until Phase 5.
- The **raised gloved hand** is the brightest object in frame whenever it is up, because it is the closest surface to the key.
- Shadows are **soft-edged and deep**, terminating at `#3A3833`, not at pure black — except at contact points (under the book, under the thigh) where full occlusion is correct.

---

## 2. Material spec sheet

| Material | Base colour | Roughness | Specular behaviour | Notes |
|---|---|---|---|---|
| Restored marble | `#EDE8E0` | 0.45 | Broad soft highlight | Subsurface scattering ~2 mm at thin edges (hood rim, fingers). Faint warm-grey veining. |
| Black diamond (mask) | `#0A0A0C` | 0.02 | Hard pinpoints, IOR 2.42 | Facets 2–4 mm. Negligible transmission — reads as a void that occasionally catches light. |
| White diamond (glove) | `#FFFFFF` | 0.01 | Hard pinpoints + dispersion | Full fire: cyan/amber/green flecks inside white cores. Star glints only on the 5 solitaires. |
| Platinum settings | `#B9BCC2` | 0.25 | Tight anisotropic | Visible only as thin lines between stones. |
| Throne stone | `#8C8880` (2–3 stops under marble) | 0.65 | Almost none | Must recede. If the throne competes with the figure, darken it. |
| Book covers | `#7E7A73` stone | 0.6 | Minimal | Silver hardware `#C4C7CC`, roughness 0.3. |
| Book pages | `#F7EFDF` emissive | — | Emissive 12% | Blank. No text ever. |

---

## 3. Diamond behaviour law

> **Diamonds flash only when the angle between the surface normal, the key light and the camera changes.**

In practice, for both stills and video prompts:

- **Static frames:** a fixed, believable, sparse set of glints. Same stones, same places, frame to frame.
- **During motion:** flashes sweep across the stones as the hand rotates or the head tilts. A flash lasts 3–6 frames at 30 fps and is gone.
- **During the held pause (Phase 6):** almost nothing. One or two slow flickers from micro-vibration at most.
- **Forbidden:** ambient twinkle, animated sparkle overlays, particle systems, star-filter effects on small stones, any glint not attached to a physical facet.

This restraint is the difference between luxury and a screensaver.

---

## 4. The mask ignition curve

This is the emotional engine of the whole piece. Map mask brightness against head pitch:

| Head pitch | Mask lit facets | Reads as |
|---|---|---|
| −55° (fully bowed) | 8–14 glints | A void |
| −40° | ~30 | Something is there |
| −25° | ~80, brow and cheek catch | It is a face |
| −10° | ~250, eyes begin to emerge | It is looking |
| 0° (level, into key) | 400+, full constellation, eyes at full white | It has always been looking |

The curve is **exponential, not linear.** Two thirds of the ignition happens in the last quarter of the head raise. Say this explicitly in the video prompt.

---

## 5. Background discipline

- Asset background: `#000000`, sampled and verified, not "looks black".
- Page background: `#000000`, identical.
- **Never** add a vignette, a radial gradient, or a subtle glow behind the head. The one overhead spotlight may show a faint cone at the very top of the frame — that is the only permitted deviation and it must fade to true black within 15% of the frame height.
- After every generation, run the levels crush from `05_asset_generation_plan.md` §4. Assume the model added noise to the black even when your eye cannot see it.

---

## 6. Consistency checklist — run on every new frame

1. Is the brightest marble the top of the hood and the left shoulder?
2. Is the right side of the figure still in deep shadow?
3. Is the glove on the **right hand only**, left hand bare marble?
4. Are there exactly five solitaires (four knuckles + thumb)?
5. Is the face lit **only** by the book, unless this is Phase 5/6?
6. Is the background sampling `#000000` in at least four corners?
7. Is there zero text anywhere — especially on the pages?
8. Does the throne stay darker than the robe?
9. Are all glints attached to a stone, none floating in air?
10. Does it look like the hero frame's twin, or like a cousin? Cousins get rejected.
