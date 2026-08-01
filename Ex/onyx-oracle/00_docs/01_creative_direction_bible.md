# 01 — Creative Direction Bible

## 1. The idea

This is not a hero animation. It is a **ritual the visitor accidentally walks in on**.

The figure is a restored marble statue of a hooded judge. He is not performing for the camera. He stands in reverence, seats himself, opens the Book of Judgment, blesses, and only at the very end acknowledges that he is being watched — with a smile that arrives too slowly to be comfortable.

The emotion we are engineering, in order: *reverence → weight → authority → unease*.

## 2. Visual style — the exact recipe

> **Hyper-realistic digital artwork of a Renaissance marble statue that has been meticulously restored, rendered with physically accurate materials and cinematic lighting.**

Blend ratio, stated for every prompt:

- **70% restored marble sculpture** — every robe fold is carved, not draped. Stone pores, micro-cracks, subsurface scattering at thin edges.
- **20% cinematic concept art** — deliberate lighting design, deep contrast, film-grade shadow shaping.
- **10% oil-painting influence** — a soft, almost brushed quality in the transitions between light and shadow. Never visible brushstrokes.

**It is a statue, not a person.** No skin, no pores of flesh, no hair. When it moves, it moves like a living body — the *material* stays stone.

**Clean, not ruined.** Ancient perfection. Museum restoration, not archaeological decay. No moss, no dirt, no chips, no missing fingers.

## 3. Palette

| Element | Value | Note |
|---|---|---|
| Background | `#000000` | Absolute. Non-negotiable. |
| Marble highlight | `#F4F1EC` | Warm-neutral white |
| Marble midtone | `#C9C4BB` | |
| Marble shadow | `#3A3833` | Never crushes fully to black except at contact points |
| Black diamond base | `#0A0A0C` | |
| Black diamond facet glint | `#E8ECF5` → `#FFFFFF` | Cool, hard, tiny |
| White diamond fire | `#FFFFFF` core with `#7FD4FF` / `#FFB37F` / `#B8FFC9` dispersion flecks | Rainbow flecks must be *small* |
| Platinum settings | `#B9BCC2` | |
| Book page glow | `#FFF6E2` at ~12% intensity | Warm, faint, sacred — not magical |

There is no fourth colour. No gold. No blue rim light. No teal-and-orange grade.

## 4. Lighting philosophy

Three sources. Only three.

1. **Key** — a soft overhead spotlight, slightly front-left, roughly 35° above the head. It is the sun of this world. It defines the top of the hood, the shoulders, and the raised hand.
2. **Book glow** — a faint warm radiance from the open pages, under-lighting the bowed mask and the inside of the hood. It is the *only* light that reaches the face before Phase 5.
3. **Diamond bounce** — specular returns from the glove and mask, treated as real light contribution, not an effect layer.

No fill. No rim. No practicals. The darkness is a compositional element with as much weight as the figure.

## 5. Camera philosophy

- **Camera A (hero / Phases 1–4):** slight low angle, lens at chest height, 50 mm equivalent, medium shot. Enough elevation difference to feel dominated, not so much that it looks heroic-poster fake.
- **Camera B (reveal / Phases 5–6):** the same camera easing forward **12%** across the head-raise. Nothing more. Viewers will not consciously see it; they will feel their chest tighten.

No dutch angles. No orbits. No handheld. The camera is a witness, not a participant.

## 6. Motion philosophy

- Real-time. ~28 seconds of scroll-mapped performance. Nothing is sped up.
- Every movement obeys weight, mass and human joint order: hips before shoulders, shoulders before head, head before eyes.
- Cloth moves **5–10%** — the slightest settling. Statue-cloth inertia, not silk.
- The single most important instruction to any video model: **make the pauses as deliberate as the movements.** The stillness at the end must feel heavier than everything before it.

## 7. Symbolism (use this when a prompt needs justification)

- **White robe** — the claim to purity.
- **Black diamond face** — the refusal to be read. Value and opacity at once.
- **Iced glove on the blessing hand** — the price of the blessing.
- **Book of Judgment** — the authority is written, not personal.
- **The smile** — he was never the one being judged.
