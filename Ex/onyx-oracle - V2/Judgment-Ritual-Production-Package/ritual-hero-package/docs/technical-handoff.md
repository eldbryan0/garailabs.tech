# Technical Handoff — Scroll Hero

## Recommended stack
- Next.js (App Router)
- React
- GSAP + ScrollTrigger
- Lenis smooth scrolling
- Pre-rendered video or image sequence; no live Three.js requirement

## Why this architecture
Pre-rendered media preserves the approved art direction and is less fragile than live generative 3D. GSAP provides deterministic scroll mapping. Lenis improves input feel while ScrollTrigger owns timing. A canvas image sequence offers the best scrub precision; segmented WebM/MP4 is lighter to implement but seeking can be less exact on some mobile browsers.

## Preferred production format
1. Export the approved 27-second master at 24 fps.
2. Convert to a 648-frame AVIF/WebP sequence for desktop if budget allows.
3. Otherwise encode four phase clips with dense keyframes and map scroll ranges to currentTime.
4. Use a separate portrait render for mobile.
5. Preload the first 24 frames; lazy-load the rest by phase.

## Scroll mapping
- Pin hero for 600vh desktop and 420vh mobile.
- Map normalized scroll to the six phase ranges in the production bible.
- Use `scrub: 0.35` desktop and `scrub: 0.2` mobile.
- Do not add autonomous playback while pinned.
- Clamp progress and debounce resize/orientation events.

## Performance budgets
- Initial visible payload under 1.5 MB where possible.
- First hero still in AVIF/WebP plus JPEG fallback.
- Desktop video target: 8–18 MB total after optimization.
- Mobile target: 5–10 MB.
- Use poster immediately; do not show an empty black frame during loading.

## Accessibility
- Hero is decorative unless it communicates unique content; use empty alt for duplicated visual meaning.
- Provide complete semantic text outside canvas/video.
- Honor `prefers-reduced-motion` by replacing the scrub sequence with the final still.
- Keyboard navigation must not be trapped by the pinned section.

## Integration steps
1. Replace placeholder files in `web-starter/public/assets` using names in `asset-manifest.json`.
2. Install dependencies with `npm install`.
3. Run `npm run dev` and test at 1440×900, 2560×1080, and 390×844.
4. Tune only phase boundaries and text transitions; do not retime character motion in CSS.
5. Verify Safari iOS seeking before launch.
6. Deploy to Vercel and connect the production domain manually.

## Manual work required
- Run the supplied phase prompts in Gemini/Veo using the approved references.
- Generate multiple takes and select anatomically stable results.
- Export final desktop, mobile, and ultrawide media.
- Replace placeholders and run browser tests.
- Sign into hosting, configure analytics, and connect the domain.
