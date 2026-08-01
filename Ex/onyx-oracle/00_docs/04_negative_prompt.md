# 04 — Negative Prompt

Use this block on **every** image generation. Trim only if your model has a token limit — the first three lines are the ones that matter most.

```
text, letters, writing, runes, glyphs, watermark, signature, logo, caption, UI
glitter, sparkle particles, bokeh, lens flare, light rays, god rays, fog, mist, haze, smoke, dust motes
grey background, dark grey background, gradient background, vignette on grey, textured background, room, floor, wall, horizon, environment, set dressing
cartoon, anime, illustration, cel shading, comic, stylized, low poly, plastic, toy, figurine, clay, wax, resin, chrome
photorealistic human skin, pores, hair, beard, eyebrows, eyelashes, veins, blush, lips, teeth
gold, brass, copper, warm metal, jewels of colour, ruby, emerald, sapphire, coloured gemstones
embroidery, patterns, lace, brocade, filigree, ornate throne, decorated throne, carvings on throne
dirty, mossy, weathered, cracked marble, broken, chipped, eroded, ruined, rubble
extra fingers, missing fingers, fused fingers, deformed hands, six fingers, malformed anatomy, twisted wrist, broken arm
double glove, glove on both hands, bare right hand
blue rim light, teal and orange grading, colour grading, neon, purple light, HDR halos, bloom overload
motion blur, depth of field blur, soft focus, film grain, noise, jpeg artifacts, banding, chromatic aberration
crowd, other figures, animals, wings, halo, crown, staff, sword, candles, architecture
nsfw, gore
```

## Model-specific notes

| Model | Adjustment |
|---|---|
| **Nano Banana / Gemini image** | Does not take a separate negative field. Append the critical items as a sentence: *"No text or writing anywhere, no glitter particles, no fog or light rays, no grey or gradient background — the background must be pure black, no extra fingers, no gold."* |
| **Midjourney** | Use `--no text, glitter, fog, grey background, gold, extra fingers` plus `--style raw --s 250`. |
| **Flux / SDXL** | Paste the block into the negative prompt field verbatim. CFG 4.5–6.0. |

## The four most common failures on this design

1. **The mask turns into sequins or beads.** Fix: increase facet size language — *"large sharp gemstone facets, carved geode, not beads, not sequins, not mosaic."*
2. **The background comes back grey.** Fix: add *"pure #000000 black void background, zero ambient light, no atmosphere"* and crush levels in post regardless.
3. **Glitter particles appear in the air.** Fix: negative *"floating sparkles, particles, bokeh"* — all shine must be on the surface of a stone.
4. **Fake text on the book pages.** Fix: *"blank cream pages, no writing."*
