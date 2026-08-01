# Prompt log — The Onyx Oracle keyframes

Model: **nano-banana** (Google), image-to-image throughout.
All six frames were generated from a reference image, never from text alone.

---

## Anchoring strategy (important — this changed mid-production)

`05_asset_generation_plan.md` originally specified **backwards chaining**: each
frame generated from its nearest neighbour (KF06 from KF05, KF05 from KF04, and
so on).

**That plan was abandoned.** Chaining compounds drift — aspect ratio, framing and
costume detail all wander a little at each hop, and by the third hop the figure
is visibly a different statue.

**What actually worked:** anchoring almost every frame directly back to **KF04**,
the hero. KF04 is the frame derived from the user's own attachment, so it is the
only true source of identity. KF01 and KF02 were generated from KF03v2 because
they needed the throne present in shot, and KF03v2 was itself anchored to KF04.

Anchor graph:

```
user attachment
      |
    KF04  (hero anchor)
      |-- KF05 -- KF06
      |-- KF03v2
              |-- KF01
              |-- KF02
```

---

## Guardrails that proved necessary

These phrases were added after observed failures and should be kept in any
regeneration:

- **`CRITICAL HAND RULE`** — "the glove is on the figure's RIGHT hand, which
  appears on the LEFT SIDE OF THE FRAME. Do not swap them." Without this the
  model mirrors the glove roughly half the time.
- **"IDENTICAL TALL VERTICAL 9:16 PORTRAIT FRAMING"** — without it the output
  drifts toward 4:3.
- **Throne:** "several values DARKER than the white marble so it almost
  completely disappears into the black."
- **Inline negatives** (nano-banana has no separate negative field): "No text or
  writing anywhere, no glitter particles, no fog or light rays, no grey or
  gradient background, no extra fingers, no gold."

---

## Frame-by-frame

| ID | Anchor | Output | Status |
|---|---|---|---|
| `kf04_blessing` | user attachment | 688×1529 | **HERO ANCHOR** — accepted |
| `kf05_revelation` | KF04 | 688×1529 | accepted |
| `kf03_enthroned` v1 | KF04 | 848×1264 | **REJECTED** |
| `kf03_enthroned` v2 | KF04 | 768×1376 | accepted |
| `kf06_silence` | KF05 | 688×1529 | accepted |
| `kf01_reverence` | KF03v2 | 848×1264 | accepted |
| `kf02_descent` | KF03v2 | 848×1264 | accepted with reservation |

### KF03 v1 — rejected

Four independent failures in one generation:

1. Aspect ratio drifted to 848×1264 instead of matching the hero's 9:16.
2. The diamond glove appeared on the **frame-right** hand — mirrored.
3. The glove was resting **on top of** the book rather than at the armrest.
4. The throne rendered bright light-grey and competed with the figure.

The corrected prompt introduced all four guardrails above. That corrected
pattern was then reused for KF01 and KF02 and worked first time in both cases.

### KF02 — accepted with reservation

Reads as a ¾-turned transitional lean rather than a true mid-crouch. Usable as a
bridge frame in the still prototype, and it will be **superseded entirely** by
the Veo footage for segment S1→S2, so it was not worth another pass. If you ever
ship the stills-only version, regenerate this one.

---

## Known open item

The throne in KF01–KF03 generated brighter than the design spec wants. Rather
than regenerate KF03 — which would have broken continuity with KF01 and KF02,
both of which were anchored to it — this was corrected in post, via a harder
per-frame black point in `07_working_site/compose.sh` (14–15% on the seated
frames vs 5–6% on the close-ups). The throne now recedes into the background.

Side effect, and it happens to be on-spec: the bowed mask in those frames now
reads as nearly dormant, which matches the brief's "only slight bling when
bowed, much more when he looks up."
