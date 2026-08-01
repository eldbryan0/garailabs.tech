# 11 — QA Checklist

Run these before anything ships. Anything that fails is a reject, not a note.

---

## A. Per keyframe

- [ ] Glove on the **right hand only**; left hand bare marble
- [ ] Exactly **five solitaires** — four knuckles + thumb joint
- [ ] Five fingers, correct joints, no fusion, no extras, no bent-wrong wrist
- [ ] **Zero text** anywhere — especially the book pages
- [ ] Background samples `#000000` at all four corners
- [ ] No floating sparkle particles — every glint sits on a stone
- [ ] Throne stays darker than the robe and does not compete
- [ ] Head pitch correct: −55° for KF01–04, 0° for KF05–06
- [ ] Mask reads as a carved gemstone face, not beads, sequins or mosaic
- [ ] Marble is clean and restored — not dirty, mossy, chipped or ruined
- [ ] No gold, no coloured gems, no embroidery
- [ ] Same object as KF04, not a cousin

## B. Per video segment

- [ ] Head **never rises** in segments 1–3
- [ ] No camera movement except the 12% push-in in segment 4
- [ ] Robe moves 5–10%, never flows like fabric
- [ ] Weight is visible: the left hand takes load when sitting, the book is heavy
- [ ] Diamonds flash **only** on movement — no idle twinkle, no glitter overlay
- [ ] No fog, smoke, light rays, dust or lens flare has crept in
- [ ] First and last frames match the bounding keyframes closely enough to butt-splice
- [ ] Mask identity is unchanged from the previous segment
- [ ] Real-time speed — no ramping, no slow motion

## C. Master conform

- [ ] Exactly 28.0 s at 30 fps (840 frames)
- [ ] No visible pop at any of the five splice points
- [ ] Blacks are true `#000000` after grading, with robe shadows still holding detail
- [ ] Mask ignition curve is exponential — two thirds of the brightness arrives in the last quarter of the head raise
- [ ] The pause before the head raise survived the edit

## D. Web implementation

- [ ] Page background is `#000000` and matches the video exactly — no visible seam
- [ ] Scrubbing is smooth both directions on a mid-range Android and on Safari iOS
- [ ] Video is `muted playsinline preload="auto"` and does not autoplay audibly
- [ ] Poster image shows before the video is ready — never a blank black hole
- [ ] Nothing overlaps the figure between 75% and 100% progress
- [ ] CTA appears only after 94%
- [ ] `prefers-reduced-motion` path shows the static hero with all copy accessible
- [ ] Total hero payload under ~8 MB on desktop, under ~4 MB on mobile
- [ ] Pin releases cleanly at 100% into a `#000000` next section
- [ ] Keyboard users can reach the CTA without scrolling through the whole pin
- [ ] Copy meets WCAG AA contrast against black

## E. The taste test

Watch it once, top to bottom, on a phone, in a dark room, without touching anything.

- [ ] Did the reveal make you sit up?
- [ ] Did the pause feel intentional or broken?
- [ ] Does the glove look expensive or does it look like plastic rhinestones?
- [ ] Is the last frame something you would put on a poster?

If the answer to any of these is wrong, the fix is almost always **slower and darker**, not more.
