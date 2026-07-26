# Gar AI Labs — Hero Dragon Video Prompt
# Drop your exported clip at:  public/dragon-fly.mp4
# The site will auto-use it behind the blur (falls back to the still dragon.png if absent).

## What we need
A short, seamless, looping clip of a detailed dragon flying in a slow circle
around the screen — like it's orbiting the viewer. It will sit BEHIND a heavy
blur + cream tint, so it reads as a luminous figure-in-motion, not crisp detail.
Highlights must be bright and realistic so the blurred form feels alive.

## Copy-paste prompt (video model)

> Cinematic 3D render of a mythical dragon in graceful flight, emerald-green and
> gold metallic scales with bright specular rim-light highlights, flying in a slow,
> continuous clockwise circle AROUND the camera — entering from lower-left, arcing
> up and across the top of frame, sweeping down the right side, and curving back to
> the start so the loop is seamless. The dragon is seen in three-quarter profile,
> wings spread and slowly beating, long tail coiling behind it, head turning to
> track the viewer. Soft volumetric light, shallow depth of field, subtle motion
> blur on the wingtips. Pure neutral studio backdrop, no text, no UI, no people.
> Photorealistic creature VFX quality, elegant and majestic, 4K.

## Negative prompt
no humans, no text, no UI, no watermark, no cartoon, no anime, no low-poly,
no flicker, no jitter, no hard cut at loop point, no static pose.

## Export settings (critical for seamless loop + web)
- Resolution: 1080×1080 (square) or 1920×1080 (landscape)
- Frame rate: 24 or 30 fps
- Duration: 6–10 seconds, LOOPING (ping-pong or seamless end-to-start)
- Codec: H.264, MP4
- No audio track
- Filename: dragon-fly.mp4  ->  put it in:  garailabs.tech/public/dragon-fly.mp4
- Optional: also export a poster frame (first frame) as public/dragon-fly.jpg

## Where to generate
- Google Veo 2/3 (via Gemini / Vertex AI)
- Kling AI (klingai.com) — good at creature motion
- Runway Gen-3/Gen-4 (runwayml.com)
- OpenAI Sora (if available)
- Luma Dream Machine (lumalabs.ai)

After export, drop the file in and reload http://localhost:3000 — the hero will
show the flying dragon behind the blur automatically.
