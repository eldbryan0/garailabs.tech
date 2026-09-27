# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The primary audience is prospective clients, collaborators, founders, and creative or technical peers evaluating Ewoke Lenny Bryan's work. They arrive from direct links, search, GitHub, LinkedIn, or a shared introduction and need to understand the quality and range of the work quickly, then choose whether to start a conversation.

## Product Purpose

Gar AI Labs is a portfolio and project studio that presents Ewoke Lenny Bryan's work across creative technology, AI systems, product design, and community-focused digital products. The site must make the work feel exceptional enough to inspect, understandable without prior domain knowledge, and actionable for a serious inquiry.

## Positioning

The site presents Gar AI Labs as a personal creative technology practice where design, engineering, research, and playful experimentation meet. Its differentiator is the combination of rigorous AI systems and expressive interaction work in one coherent practice—not a generic services catalogue.

## Operating Context

Visitors browse on desktop and mobile, usually in short sessions. They may move between the homepage, project case studies, the research studio, and contact paths. The site is also a personal portfolio: authorship, taste, and point of view are part of the evaluation.

## Capabilities and Constraints

- Preserve the existing routes: `/`, `/studio`, `/agrivil`, `/gaia`, and `/knust-bazaar`, plus privacy and utility routes.
- Preserve the current factual claims and project content unless the owner changes them.
- Keep the portfolio usable and legible without JavaScript; motion is an enhancement.
- Respect reduced-motion preferences and provide keyboard-visible focus states.
- The implementation is an existing Next.js App Router project with local Sofia Pro fonts and a substantial media library.

## Brand Commitments

The identity blends a personal portfolio, creative studio, and AI lab equally. The visual quality should feel premium, modern, playful, and precise without imitating Apple literally. Real motion, real project media, and a distinctive authored point of view take priority over generic template decoration.

## Evidence on Hand

- Existing project case studies and route copy for GAIA, AgriVil, KNUST Bazaar, and Gar AI Studio.
- Founder portrait at `/public/founder.jpg`.
- Brand emblem at `/public/gar-logo.png`.
- Existing cinematic video, sculpture, spatial-interface, and motion-demo media under `/public`.
- Existing homepage components demonstrate dragon video, oracle sequencing, spatial canvas, project stacking, cinematic car scrub, coverflow, and motion interaction concepts.

## Product Principles

1. The work leads; interface recedes.
2. Every motion moment must clarify scale, depth, or system behavior.
3. Design and engineering should read as one practice, not separate services.
4. Project claims and evidence stay visible and easy to inspect.
5. The site should leave a memorable impression within one viewport and one scroll.

## Accessibility & Inclusion

Meet WCAG AA contrast and keyboard interaction requirements. Support `prefers-reduced-motion`, maintain 44px touch targets, and do not place essential information only inside motion or hover states.
