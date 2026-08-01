# 05 — Asset Generation Plan

## 1. What you are making

| # | Asset | Source | Purpose |
|---|---|---|---|
| 1 | `kf04_blessing` | Prompt KF04 + your original reference image | **The anchor.** Hero still + fallback poster. |
| 2 | `kf01_reverence` | Prompt KF01 + kf04 as image reference | Landing frame, video segment start |
| 3 | `kf02_descent` | Prompt KF02 + kf04 as image reference | Mid-sit bridge |
| 4 | `kf03_enthroned` | Prompt KF03 + kf04 as image reference | Seated bridge |
| 5 | `kf05_revelation` | Prompt KF05 + kf04 as image reference | Eyes ignite |
| 6 | `kf06_silence` | Prompt KF06 + kf05 as image reference | Final grin, end poster |
| 7 | `alt_portrait_a` | Alternate-angle KF04 | Optional mid-page still |
| 8 | `alt_portrait_b` | Alternate-angle KF06 | Optional mid-page still |

## 2. Order of operations — this order matters

1. Generate **KF04** using your original artwork as the image reference. Iterate until it is genuinely excellent. Do not proceed until it is.
2. Generate **KF05** using KF04 as the reference (same body, only head + eyes change).
3. Generate **KF06** using KF05 as the reference (only the mouth changes).
4. Generate **KF03** using KF04 as the reference (same seat, book closed, arm down).
5. Generate **KF02** using KF03 as the reference.
6. Generate **KF01** using KF02 as the reference.

> **Why backwards?** Every frame should inherit from its nearest neighbour, and the hero is the frame you will iterate hardest on. Chaining outward from it keeps drift to a minimum. If your tool supports multi-image reference, pass **KF04 + the immediate neighbour** on every call.

## 3. Generation settings

| Setting | Value |
|---|---|
| Aspect ratio | Generate at **16:9** for the video pipeline, and a second pass at **9:16** for mobile |
| Resolution | Highest the model offers; upscale to **3840 × 2160** afterwards |
| Variations per frame | 4 minimum, then pick |
| Seed | Lock the seed once KF04 is approved and reuse it for all frames if the model supports it |
| Reference strength | 0.55–0.7 — high enough to hold the character, low enough to allow the new pose |

## 4. Mandatory post-processing (every frame, no exceptions)

```bash
# 1. Crush the background to true black without touching the figure
magick kf04_raw.png -channel RGB -level 4%,100%,1.0 kf04_levels.png

# 2. Verify the corners actually sample #000000
magick kf04_levels.png -format "%[pixel:p{10,10}] %[pixel:p{-10,10}]" info:

# 3. Upscale to 4K (use a real upscaler if you have one; this is the floor)
magick kf04_levels.png -resize 3840x2160 -unsharp 0x0.75+0.75+0.008 kf04_4k.png

# 4. Web derivatives
magick kf04_4k.png -quality 82 kf04_2560.webp
magick kf04_4k.png -resize 1280x -quality 80 kf04_1280.webp
magick kf04_4k.png -resize 640x  -quality 78 kf04_640.webp
```

If the model leaves a faint grey haze behind the head, raise the black point in step 1 from `4%` to `7%` and re-check that the deepest robe shadows have not flattened.

**Do not** export transparent PNGs. A pure black background composited onto a pure black page is cleaner, smaller, and avoids matte fringing on the diamond glints.

## 5. Acceptance criteria per frame

A frame is only approved if all of these are true:

- Glove is on the **right hand only**; left hand is bare marble.
- Exactly **five solitaires** — four knuckles plus the thumb joint.
- **Five fingers**, correctly jointed, no fusion, no extras.
- **Zero text** anywhere, especially on the book pages.
- Background samples `#000000` at all four corners.
- No floating sparkle particles — every glint sits on a stone.
- Throne is darker than the robe and does not compete.
- Head pitch matches the spec for that frame (−55° for KF01–04, 0° for KF05–06).
- It looks like the **same object** as KF04, not a similar one.

## 6. Budget expectation

Realistically you will burn 15–40 generations on KF04 alone before it is right, and 5–10 each on the others. That is normal and it is the cheapest part of this project. Do not compromise on the anchor frame to save generations — every downstream asset inherits its flaws.
