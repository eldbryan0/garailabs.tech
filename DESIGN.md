# Gar AI Labs — Shipped Design System

## Product posture
Gar AI Labs is a personal portfolio, creative studio, and AI research lab in one surface. The work should feel curious, tactile, and alive: part studio wall, part browser toy, part field notebook.

## Visual thesis
The opening remains the threshold: the Research / Engineer / Deploy hero and the Onyx Oracle ritual stay in place, but the language around them is no longer a precision dashboard. After the opening, ScrollMorph becomes the first major expression of the studio—an image deck that moves from scatter to line to orbit to arc as the visitor scrolls. The studio section then resolves into a quiet media wall: two real visual studies, generous paper, and one transparent cat cutout anchored at the lower-right as a deliberate signature object.

- **Canvas:** warm paper `#F3F1E9`
- **Ink:** near-black `#11100D`
- **Cobalt:** `#2447D8` / `#315CFF` for links, focus, and motion cues
- **Citrus:** `#FFB000` for warmth and active punctuation
- **Coral:** `#FF6047` for small moments of surprise
- **Lilac:** `#B7A4FF` for secondary light and hover states
- **Depth:** hairline borders, rounded image frames, soft shadows, and image-led motion; no green accent
- **Typography:** Geist Sans, open-license and production-safe
- **Scale:** one oversized opening statement, then bold editorial headings and compact, human copy

## Surfaces
- `/` — preserved hero + Onyx Oracle, full-screen ScrollMorph, selected work, a light Motion Index coverflow, studio method, contact, and footer
- `/gaia` — quantitative machine-learning case study
- `/agrivil` — agricultural logistics marketplace case study
- `/knust-bazaar` — verified campus marketplace case study
- `/studio` — studio positioning, ScrollMorph motion study, and the same expressive motion language
- `/privacy`, `/thank-you`, and the global 404 — quiet, fully branded utility states

## Interaction rules
- Motion is the point, but it is never a trap: ScrollMorph has a sticky visual deck, pointer response, readable labels, and a reduced-motion fallback.
- The first two sections remain the base, but their copy can be expressive and plainspoken; factual project claims stay on the case-study routes.
- The homepage keeps a visible navigation bar and a keyboard-accessible mobile menu.
- The contact form validates required fields and opens a prefilled email draft; it does not claim to submit or store data.

## Media rule
Use existing real media as art direction, not as a literal screenshot substitute. Abstract images are labelled as visual studies; project routes retain their factual claims and use crops that support the story without pretending to be product UI.

## Verification contract
A release is acceptable only after:

```text
npm run build
npx tsc --noEmit
node scripts/qa-cdp.cjs
```

The CDP pass covers `/`, all three project routes, `/studio`, `/privacy`, and a missing route at 1440×1000 and true 390×844 mobile emulation, checking route titles, horizontal overflow, broken images, console errors, exceptions, and failed requests. Treat a request-level `net::ERR_ABORTED` without a broken image, console error, or document overflow as a browser lifecycle abort; rerun the exact sequence once before escalating it.
