# The Judgment Ritual — Production Bible

## 1. Project intent
A premium website hero in which an ancient marble judge appears to awaken through scroll. The experience must feel like a sacred ritual rather than a conventional web animation: slow, controlled, physically plausible, luxurious, and ominous.

**Primary emotional sequence:** reverence → acceptance → judgment → blessing → revelation → silence.

## 2. Locked creative direction
- Preserve the uploaded hooded figure closely: narrow hood opening, long facial proportions, white draped robe, cathedral throne, open book, and raised blessing hand.
- Visual blend: 70% museum-restored Renaissance marble sculpture, 20% high-end digital concept art, 10% oil-painted softness.
- Background: absolute onyx black (#000000), with no environment, fog, texture, halo, or gradient.
- Only the right hand is gloved. The left hand and all other exposed anatomy remain white marble.
- Face: a living articulated face carved from irregular angular black-diamond facets; no straps, chainmail, chrome, sequins, or smooth fashion-mask construction.
- Eyes: cold white, nearly invisible while bowed, fully revealed only during the final head lift.
- Smile: controlled, heavy, and unsettling; not comical, gory, or unnaturally stretched.
- Robe: pristine Carrara marble with pores and delicate hairline marks, never dirty, metallic, or fabric-photoreal.
- Throne: massive ancient cathedral stone, broad armrests, restrained ornament, always secondary to the figure.
- Book: heavy Book of Judgment with stone covers, antique silver hinges, thick pale pages, and extremely faint white page-edge illumination.
- Diamonds: physically motivated glints only when glove, face, light, or camera angle changes.

## 3. Character material bible
### Marble
Carrara-white with neutral-to-slightly-warm undertones. Micro-rough surface, soft subsurface response, pores visible only at close range, sparse hairline marks. Deep folds remain charcoal gray rather than crushed black.

### Black-diamond face
A coherent human face built from irregular, angular, glossy black facets at multiple scales. The anatomy must remain readable beneath the facets: brows, sockets, nose bridge, cheek planes, lips, and jaw. Most facets remain near-black; only a few catch sharp white reflections. Avoid repeated bead patterns.

### Iced right glove
Platinum articulated foundation with individually set brilliant-cut white micro-pavé diamonds, larger stones over knuckles, fitted diamond cuff, and fully believable finger joints. Palm must remain anatomically correct. Sparkles are brief optical events, not particles.

### Book
Substantial mass. Stone or mineral covers, dull antique-silver hardware, thick ivory pages. No readable language, symbols, runes, or pseudo-text. Page-edge light is soft and sacred, never a magic beam.

## 4. Camera and composition
- Master lens language: 50mm equivalent.
- Base camera: chest height with a very slight low angle.
- Camera remains fixed through standing, sitting, retrieval, opening, and blessing.
- Final revelation adds only a 10–15% push-in.
- Desktop/ultrawide master: 21:9, subject and throne approximately 40% of canvas width.
- Mobile master: 9:16, crop around figure without cutting the raised hand, hood, book, or throne seat.
- Keep central silhouette stable to reduce generative morphing and simplify scroll continuity.

## 5. Lighting bible
1. Soft narrow overhead key, neutral white.
2. Very faint book bounce after the cover opens.
3. No visible fill source; preserve deep shadows without losing robe detail.
4. No rim-light halo or visible environment.
5. Bowed mask receives sparse reflections. Raised mask faces the key and becomes dramatically more legible.
6. White eyes activate late and remain contained inside the sockets.

## 6. Scroll choreography
### Phase 1 — Reverence (0–14%)
Standing before the throne. Head bowed. Hands separated at waist height, palms open upward. Closed book rests on the viewer-right armrest. Near-stillness.

### Phase 2 — Acceptance (14–34%)
A slow, anatomically correct sit. Hips travel backward; knees bend; torso inclines slightly; a marble hand uses the armrest; robe compresses. Head never rises.

### Phase 3 — Judgment (34–55%)
The left marble hand retrieves the heavy book. Right diamond glove assists. Book moves to lap and opens with convincing mass. Faint page light begins only after opening.

### Phase 4 — Blessing (55–72%)
Right iced glove rises into a calm open-palm blessing. Head remains bowed. Glove catches a few restrained flashes.

### Phase 5 — Revelation (72–92%)
Pause, then head lifts slowly. Black-diamond facets face the key light. White eyes ignite late. Grin emerges gradually. Camera pushes in by 10–15%.

### Phase 6 — Silence (92–100%)
Hold. No new gesture. Only robe settling, faint page glow, minimal eye stability, and rare facet reflections.

## 7. Timing target
Design the source animation as approximately 27 seconds at 24 fps (648 frames). The browser scrubs by normalized scroll progress rather than playing in real time.

| Phase | Seconds | Frames | Scroll |
|---|---:|---:|---:|
| Reverence | 3.8 | 0–91 | 0–14% |
| Acceptance | 5.4 | 92–221 | 14–34% |
| Judgment | 5.7 | 222–358 | 34–55% |
| Blessing | 4.6 | 359–469 | 55–72% |
| Revelation | 5.4 | 470–599 | 72–92% |
| Silence | 2.0 | 600–647 | 92–100% |

## 8. Continuity rules
- Never change hood width, face length, shoulder width, throne geometry, robe pattern, glove coverage, book dimensions, or camera axis between shots.
- Keep one character reference image and one material reference attached to every generation.
- Generate one phase per clip; do not request the full ritual in one video.
- Each clip needs 12–24 frames of still handles at beginning and end.
- Book stays on viewer-right armrest until retrieval.
- Only right hand receives diamonds in every frame.
- Eye glow is prohibited before revelation.

## 9. Responsive delivery
### Desktop / ultrawide
Use a 3840×1646 or 2560×1080 master. Encode AV1 or VP9 WebM plus H.264 MP4 fallback. Keep text and secondary edge assets outside the central 40% safety region.

### Mobile
Generate or reframe a separate 1080×1920 master. Do not rely on cropping the ultrawide video because the raised hand and book may be lost. Reduce scroll distance to approximately 420vh and simplify the final push-in.

### Reduced motion
Show the final approved still with no scrubbed video. Preserve all site copy and calls to action.

## 10. Acceptance checklist
- Same character identity across every phase.
- Right glove only; left hand always marble.
- Correct five-finger anatomy and stable palm orientation.
- Book never floats, duplicates, or changes size.
- Head stays bowed until Phase 5.
- Eyes remain unlit until Phase 5.
- No constant glitter, particles, fog, fake writing, or phone UI.
- No visible jump at clip boundaries.
- Desktop and mobile preserve hood, blessing hand, and book.
