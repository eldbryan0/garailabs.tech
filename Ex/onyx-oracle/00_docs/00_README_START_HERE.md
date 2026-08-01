# THE ONYX ORACLE — Production Bible

A complete production package for a scroll-controlled cinematic hero section.

**Concept in one line:** A restored marble statue of a hooded judge — face carved from black diamond, right hand sheathed in an iced-out diamond glove — rises from reverence to judgment as the visitor scrolls.

---

## What is in this package

| File | Purpose | Who uses it |
|---|---|---|
| `00_README_START_HERE.md` | This file. Reading order + production order. | You |
| `01_creative_direction_bible.md` | Visual language, tone, symbolism, rules that never break. | You + every AI |
| `02_character_design_bible.md` | Mask, robe, glove, throne, book, proportions, materials. | Image AI |
| `03_master_image_prompts.md` | Copy-paste prompt for the hero artwork + all keyframes. | Image AI |
| `04_negative_prompt.md` | Single reusable negative prompt block. | Image AI |
| `05_asset_generation_plan.md` | Exactly which images to make, in what order, at what size. | You |
| `06_video_prompts_gemini_veo.md` | Shot-by-shot animation prompts for Gemini Omni / Veo. | Video AI |
| `07_scroll_storyboard.md` | Scroll-mapped timing sheet, 6 phases, 28 seconds. | You + dev agent |
| `08_technical_implementation_guide.md` | Full handoff spec for the AI coding agent. | Coding agent |
| `09_lighting_material_consistency.md` | The constants that keep every frame the same character. | Every AI |
| `10_asset_naming_and_folders.md` | Folder tree + file naming convention. | You |
| `11_qa_checklist.md` | Reject/accept criteria before anything ships. | You |

---

## Production order (do not skip steps)

1. **Lock the hero frame.** Generate `hero_keyframe_04_blessing` first (file 03). This is the anchor. Every other asset is judged against it.
2. **Generate the other 5 keyframes** using the hero as an image reference so the character stays identical (file 05).
3. **Upscale + clean** all keyframes to 4K, background crushed to true `#000000` (file 05, §4).
4. **Generate the 5 video segments** in Gemini Omni / Veo, each one bridging keyframe N to keyframe N+1 (file 06).
5. **Conform the video**: single 28 s master at 30 fps, then export the web-optimised derivatives (file 08, §4).
6. **Hand file 08 to the coding agent** along with the exported assets.

---

## The three rules that must never be broken

1. **The background is absolute `#000000`.** Not near-black, not a gradient, not a vignette on grey. The page background and the asset background must be the same value so the figure appears to float in the page itself.
2. **Diamonds only flash when the geometry moves relative to the light.** No idle twinkle, ever. Restraint is the entire luxury.
3. **The head does not rise until Phase 5.** Every earlier frame keeps the face bowed and mostly unlit. The payoff only works because it was withheld.
