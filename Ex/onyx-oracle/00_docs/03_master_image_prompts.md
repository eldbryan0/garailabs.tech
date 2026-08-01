# 03 — Master Image Prompts

Six keyframes. Generate **KF04 first** — it is the anchor — then feed it back as an image reference for the other five.

Every prompt below already contains the full style + lighting spec so it can be pasted standalone. Always pair with `04_negative_prompt.md`.

---

## The reusable style header

Every prompt starts with this block. Do not paraphrase it between frames — identical wording is what keeps the character identical.

```
Hyper-realistic digital artwork of a restored Renaissance marble statue:
70% museum-quality carved white marble, 20% cinematic concept art, 10% soft
oil-painting influence. Clean, upscaled, sculptural, ancient perfection — not
dirty, not eroded. A hooded figure in heavy white marble ceremonial robes with
deep carved folds, faint warm-grey veining, stone pores and hairline
micro-cracks. The face is carved entirely from thousands of black diamond
facets — sharp 2-4mm brilliant cuts tiling serene closed features like a
polished obsidian geode sculpted into a human face, base value near-black.
The right hand wears a fully iced-out white diamond glove: micro-pave stones
down every individually-set finger, a large round-brilliant solitaire over
each of the four knuckles and the thumb joint, a wide three-row diamond cuff
at the wrist, platinum settings and prongs between the stones, physically
accurate dispersion and fire with tiny cyan/amber/green flecks inside hard
white specular cores. The left hand is bare marble.

LIGHTING: one soft overhead key light 35 degrees above and 20 degrees to
camera-left, plus a faint warm #FFF6E2 radiance from the pages of the Book of
Judgment. No fill, no rim light, no atmosphere. Absolute pure #000000 black
void background — no floor, no wall, no environment, no fog, no light rays.
Deep contrast, soft-edged shadows, cinematic falloff.

CAMERA: 50mm lens equivalent, slight low angle with the lens at chest height,
medium shot, subject centered, generous black negative space around and above.

QUALITY: maximum fidelity, 8K, physically based materials, accurate ambient
occlusion, razor-sharp edges, no noise, no grain, no banding.
```

---

## KF01 — Reverence (the landing frame)

> `[STYLE HEADER]`
>
> **POSE:** The figure is **standing**, full upper body and thighs visible, robe pooling into darkness at the bottom of frame. Head bowed deeply, roughly 55 degrees down, chin toward the chest, hood shadowing the diamond face almost completely. Both hands held at waist level in front of the body, **palms open and turned upward and inward, cupped and receiving — like the 🤲 gesture, NOT pressed together in prayer.** A visible gap of about 15 cm between the two palms. The diamond glove on the right hand catches only restrained light from below. The left hand is bare marble.
>
> **SET:** The ancient stone cathedral throne stands behind and to the right, 80% swallowed by darkness — only the front edge of its massive armrest and a sliver of its high squared back catch the key light. **The closed Book of Judgment rests on the right armrest**: thick grey stone covers, aged silver hinges and corner caps, a faint warm glow escaping between the cream page edges.
>
> **MOOD:** Total stillness. Reverence. He is receiving, not performing. The diamond mask shows at most a dozen sparse cool-white glints along the brow and nose ridge — it reads as a void, not as jewellery.

---

## KF02 — Descent (mid-sit)

> `[STYLE HEADER]`
>
> **POSE:** Caught mid-motion, **halfway into sitting**. Hips lowered to roughly 40 cm above the seat, knees bent, torso hinged slightly forward for balance, weight visibly carried. The **left marble hand grips the front edge of the massive stone armrest**, taking the load, fingers wrapped over the stone. The gloved right hand hovers just off the other armrest, fingers relaxed and spread. Head still bowed at the same 55 degrees — the gaze never lifts.
>
> **CLOTH:** The heavy marble robe compresses and gathers at the hips and behind the knees, folds bunching where the body bends. Motion is minimal — statue-cloth inertia, at most 5–10% of natural fabric flow.
>
> **SET:** The throne is now closer and slightly more lit at the armrests. The closed Book still rests on the right armrest, undisturbed.
>
> **MOOD:** Weight and consequence. The body is heavy stone and the frame should make you feel it.

---

## KF03 — Enthroned (seated, book still closed)

> `[STYLE HEADER]`
>
> **POSE:** Fully **seated and settled** on the ancient cathedral throne. Back against the high stone backrest, both forearms resting along the massive armrests, knees at 90 degrees, robe pooling over the seat edge and pouring into darkness. Head bowed 55 degrees, face fully shadowed by the hood. Left hand bare marble on the left armrest; gloved right hand resting flat on the right armrest, **fingertips just touching the closed Book of Judgment beside it.**
>
> **SET:** The throne is now the widest it will ever read, yet still 2–3 values darker than the robe, receding into black. Only the armrest front edges and a faint sliver of backrest are lit.
>
> **MOOD:** Arrival. Authority taken, not claimed. Absolute stillness.

---

## KF04 — Judgment / **HERO FRAME** (generate this one first)

> `[STYLE HEADER]`
>
> **POSE:** Seated on the throne, head bowed, **the Book of Judgment open across the lap**, held by the bare marble left hand at the lower edge. The **right arm is raised**, elbow at roughly 90 degrees, **palm open, fingers together and pointing upward in a gesture of blessing.** The diamond glove is the brightest object in the frame — the open palm faces the key light and reads almost as a single sheet of white fire, with hard pinpoint highlights and four-point star glints on the five solitaires only.
>
> **BOOK:** Thick grey stone covers, aged silver hinges and corner caps, roughly 400 very thick cream deckle-edged pages, **completely blank — no text, letters, runes or glyphs of any kind.** The open spread emits a faint warm `#FFF6E2` radiance at about 12% intensity that under-lights the bowed diamond mask and the inside of the hood.
>
> **MASK:** Bowed away from the key light, so it reads 85–90% pure black with only 8–14 restrained cool-white glints on the brow ridge, nose ridge and upper cheek. **No eyes visible — the sockets are pure shadow.**
>
> **MOOD:** Sacred authority. He blesses without looking up. This is the frame the entire site is built around.

---

## KF05 — Revelation (head level, eyes lit, no smile yet)

> `[STYLE HEADER]`
>
> **POSE:** Identical seated position and raised blessing hand as the hero frame — nothing below the neck has changed. **The head is now level, the diamond face turned directly into the overhead key light.**
>
> **THE IGNITION:** The mask transforms. Hundreds of black diamond facets now catch the key at once and the face becomes a dense constellation of hard cool-white pinpoints across a still-black substrate. **Two pure white glowing eyes have emerged from the shadow of the sockets** — soft-edged, no pupil, no iris, a faint 6px bloom, like windows onto a white-hot interior. The mouth line remains calm and closed.
>
> **CAMERA:** The same 50mm framing, pushed in 12% — marginally tighter than the hero frame.
>
> **MOOD:** Recognition. He knows he is being watched. Not yet amused.

---

## KF06 — Silence (the grin, final resting frame)

> `[STYLE HEADER]`
>
> **POSE:** Identical to KF05 — seated, book open on the lap, right hand raised in blessing, head level, face full into the key light, mask fully ignited into a constellation of hundreds of specular pinpoints, white glowing eyes at full intensity.
>
> **THE SMILE:** The mouth line carved into the black diamond face has **parted and curved upward into a slow, controlled, unsettling grin** — the register of the Statue of God from Solo Leveling. Calm, deliberate, knowing, faintly amused. **The corners pull wide but stop at the cheekbones. No teeth. No cartoon curvature.** The unease comes from the fact that a carved gemstone face should not be able to do this at all.
>
> **CAMERA:** Held at the 12% push-in.
>
> **MOOD:** The payoff. Absolute stillness, heavier than any of the motion that preceded it. He was never the one being judged.

---

## Alternate angle (optional, for a mid-page section)

For a secondary section or a mobile crop, regenerate **KF04 and KF06 only** with this camera swap, keeping every other word identical:

```
CAMERA: 85mm lens equivalent, three-quarter view from 25 degrees camera-right,
slight low angle at chest height, tighter portrait crop from mid-chest up.
```

This gives you profile-lit diamond facets on the mask and a raking highlight down the side of the glove — a very different read from the same character. Do not use it for the main scroll sequence; use it as a still.
