# 06 — Video Generation Prompts (Gemini Omni / Veo 3)

## How to use this file

You are generating **five segments**, not one video. Each segment starts on one approved keyframe and ends on the next. This is the only reliable way to keep a 28-second performance on-model.

| Segment | Start frame | End frame | Duration | Phase |
|---|---|---|---|---|
| S1 | KF01 Reverence | KF02 Descent | 5 s | Descent begins |
| S2 | KF02 Descent | KF03 Enthroned | 4 s | Seating completes |
| S3 | KF03 Enthroned | KF04 Blessing | 8 s | Reach, lift, open, raise hand |
| S4 | KF04 Blessing | KF05 Revelation | 7 s | The head raise |
| S5 | KF05 Revelation | KF06 Silence | 4 s | The smile |

Plus a 3.5 s **idle loop** on KF01 for the landing state before the user scrolls.

**Always supply both the start image and the end image** if your tool supports first/last frame conditioning. If it only takes a start frame, paste the end-frame description into the prompt as "the shot must end exactly like this".

---

## Universal continuity block

Prepend this to **every** segment prompt.

```
A restored white marble statue of a hooded figure, face carved from thousands
of black diamond facets, right hand in a fully iced-out white diamond glove
with platinum settings, left hand bare marble, on an ancient stone cathedral
throne that recedes into darkness, with a stone-covered Book of Judgment with
faintly glowing blank cream pages. Absolute pure black background, no
environment. One soft overhead key light from 35 degrees above front-left,
plus a faint warm glow from the book pages. 50mm lens, slight low angle at
chest height. Locked-off camera unless stated otherwise.

MOTION LAW: real time, no speed ramping, no slow motion. The body is heavy
carved stone that moves with true human joint order and real weight — hips
before shoulders, shoulders before head, head before eyes. The marble robe
moves only 5-10 percent of natural cloth: it settles and compresses, it never
flows or billows. Nothing floats. Nothing is weightless.

DIAMOND LAW: the diamonds NEVER twinkle idly. A stone flashes only when the
movement of the hand, the head or the light changes its facet angle, and each
flash lasts a fraction of a second and is gone. No sparkle particles, no
glitter overlay, no star filter, no floating light motes.

FORBIDDEN: camera shake, handheld, orbit, dolly, dutch angle, zoom (unless
stated), fog, smoke, light rays, dust, lens flare, colour grading shifts, text,
any second figure, any background element whatsoever.
```

---

## IDLE — Landing loop (3.5 s, seamless)

> `[CONTINUITY BLOCK]`
>
> The figure **stands perfectly still**, head bowed deeply, both palms open and cupped upward at waist level in a receiving gesture with a gap between them. The closed Book of Judgment sits on the throne's armrest behind and to the right.
>
> **Almost nothing happens.** Over 3.5 seconds the heaviest robe fold shifts by a millimetre, as if the stone is breathing once. One — at most two — diamond facets on the glove flicker faintly and go dark. The bowed mask stays a void.
>
> The shot must **start and end on the identical pose** so it loops seamlessly. No camera movement.

---

## S1 — Descent begins (5 s)

> `[CONTINUITY BLOCK]`
>
> From the standing reverent pose, the figure **begins to lower itself onto the throne behind it.** The knees bend, the hips travel backwards and down, the torso hinges very slightly forward to hold balance. The **bare marble left hand reaches back and takes hold of the front edge of the massive stone armrest**, visibly bearing weight; the gloved right hand drops from the waist and moves toward the opposite armrest, fingers relaxing open.
>
> The robe compresses and gathers at the hips and behind the knees as the body folds. The heavy hood shifts by a few millimetres with the change in momentum, then settles.
>
> **The head never rises. The bow angle stays constant throughout.** The mask remains near-black with only two or three brief facet flickers as it tilts.
>
> The shot ends **mid-descent**, hips still above the seat, weight carried on the left arm.

---

## S2 — Seating completes (4 s)

> `[CONTINUITY BLOCK]`
>
> Continuing from mid-descent, the figure **settles fully onto the throne.** The hips make contact with the stone seat and the weight transfers off the left arm; the shoulders drop by two centimetres as the load releases. The back eases against the high stone backrest. Both forearms come to rest along the massive armrests — bare marble left, diamond-gloved right, its fingertips coming to rest beside the closed Book of Judgment.
>
> The robe compresses under the body and the folds redistribute over the seat edge, then stop moving entirely. There is a final, almost imperceptible settle.
>
> **The head remains bowed at the same angle throughout.** As the gloved hand comes to rest, a short sweep of flashes runs across the pavé and dies out.
>
> The shot ends in **complete stillness**, seated.

---

## S3 — The Book (8 s)

> `[CONTINUITY BLOCK]`
>
> Seated and still, the figure **takes up the Book of Judgment.**
>
> 0–2 s: The bare marble left hand slides along the armrest and closes around the stone cover of the book.
> 2–4 s: It **lifts the book with visible effort** — it weighs eight to ten kilograms. The shoulder and forearm carry the strain, the movement is slow and controlled, and the book settles onto the lap with a small compression of the robe beneath it.
> 4–6 s: The **heavy stone cover swings open** with convincing mass and slight resistance from the silver hinges. As it opens, **soft warm light spills out of the pages and washes upward across the bowed black diamond mask and the inside of the hood** — the first time the face has been lit at all. Perhaps a dozen facets catch this warm underlight.
> 6–8 s: Without any change in the head angle, the **right arm rises** — elbow bending to ninety degrees, palm opening upward and outward into a gesture of blessing. As the glove rotates into the overhead key light, **flashes sweep across the pavé finger by finger and the five knuckle solitaires ignite in sequence.** The glove becomes the brightest object in the frame.
>
> **The head stays bowed the entire time. No eyes are visible.** The shot ends held, blessing hand raised, book open, face still in shadow.

---

## S4 — The head raise (7 s) — the most important shot

> `[CONTINUITY BLOCK]`
>
> Held on the blessing pose. **Nothing below the neck moves for the entire shot** — the raised gloved hand, the open book, the seated body are all locked.
>
> 0–1.5 s: **A long, deliberate pause.** Total stillness. Let it become uncomfortable.
> 1.5–6 s: **The head begins to rise, almost imperceptibly slowly.** The neck lifts, the hood slides back a few centimetres to reveal more of the black diamond faceplate, and the face rotates up toward the overhead key light. The ignition is **exponential, not linear** — for the first two thirds the mask is still mostly a void with a growing scatter of cool-white glints along the brow and cheekbones; in the final third **hundreds of facets catch the key light at once and the entire face becomes a dense constellation of hard white pinpoints.** In the last second, **two pure white glowing eyes emerge out of the darkness of the sockets** — soft-edged, no pupil, no iris, blooming gently up to full intensity.
> 6–7 s: The head arrives level, face fully into the light, eyes burning white. **The mouth stays closed and calm.**
>
> **CAMERA:** the only camera move in the entire piece — an extremely slow push-in of **12 percent**, easing in across the full seven seconds. It should be felt, not noticed.

---

## S5 — The smile (4 s)

> `[CONTINUITY BLOCK]`
>
> Held on the revealed face: head level, mask fully ignited, white eyes at full intensity, gloved hand still raised.
>
> 0–1 s: Stillness. The eyes hold.
> 1–3 s: **The mouth line carved into the black diamond face slowly parts and curves upward into a controlled, unsettling grin.** The facets along the cheeks re-catch the light as the geometry changes, so the smile arrives as a **spreading ripple of specular flashes** across the lower half of the face. The corners pull wide but stop at the cheekbones. **No teeth. No cartoon stretch.** The register is the Statue of God from Solo Leveling: calm, knowing, faintly amused, and deeply wrong.
> 3–4 s: **It holds.** Everything stops. One or two diamond facets flicker from micro-vibration. The book glow continues. The last of the robe settles.
>
> The shot ends on a **completely static frame** that can be held indefinitely.

---

## Generation notes

- **Generate 6–10 takes per segment.** Video models fail this brief constantly — they add camera drift, they make the robe flow like silk, they add idle glitter. Reject aggressively.
- **Biggest single risk:** the model raises the head early in S1–S3. If a take does this, discard it immediately, no matter how good it otherwise looks; the reveal is the entire product.
- **Second biggest risk:** identity drift on the mask between segments. Mitigate by always passing the end keyframe as the last-frame condition.
- Render at **3840×2160 or the highest available**, 30 fps, no motion blur if the setting is exposed.
- Keep each segment's first and last frames pixel-comparable to the keyframes — you will be butt-splicing them and any mismatch will pop.
