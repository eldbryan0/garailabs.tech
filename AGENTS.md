# Gar AI Labs (`www.garailabs.tech`) — Agent Rulebook

## Canonical Domain & Hosting Invariants

- **Canonical Origin:** Always use `https://www.garailabs.tech` for canonical links, `og:url`, JSON-LD, `public/sitemap.xml`, `public/robots.txt`, `public/llms.txt`, and `scripts/indexnow.mjs`.
- **Verification Files (Never Delete):**
  - `public/googlefe581fadf3224905.html` (Google Search Console ownership verification)
  - `public/garailabs2026indexnow8f4c9a1e7b3d.txt` (IndexNow verification key)
- **Vercel Config (`vercel.json`):**
  - Do **not** add `www` ↔ apex `redirects` in `vercel.json` (Vercel Project Domains already manages apex → `www` redirection; duplicating it causes a `308` redirect loop).
  - Do **not** enable `"cleanUrls": true` in `vercel.json` (stripping `.html` breaks Google's HTML file verifier; `"trailingSlash": false` already handles clean directory routes).

## SEO, Discovery & Post-Deploy Checklist

Whenever adding a new project or making major content/SEO updates:

1. **Update Project & Metadata Sources:**
   - Update `src/data/portfolio.ts` for project content and assets.
   - Update `PROJECT_SEO_EXTRAS` in `src/lib/seo.ts` with category, OS, keywords, hero dimensions, and feature list.
   - Update `public/llms.txt` with the new or changed project details.
   - If a new route is added, append its `https://www.garailabs.tech/projects/<slug>` URL to `URL_LIST` in `scripts/indexnow.mjs`.
2. **Build & Prerender:**
   - Run `npm run build` before committing so TypeScript checks pass, all routes + `404.html` prerender cleanly, and `public/sitemap.xml` regenerates with up-to-date `<lastmod>` dates and Google Image Sitemap entries.
3. **Commit, Push & Deploy:**
   - Push to `origin/master` so Vercel deploys the updated build to `https://www.garailabs.tech`.
4. **Ping Search Engines After Deploying:**
   - Whenever you add a new project or make major updates, **run `npm run indexnow` after Vercel finishes deploying** to immediately notify Bing, DuckDuckGo, Yandex, Seznam, Naver, and ChatGPT Search.
   - For brand-new URLs, also request indexing in Google Search Console under the `https://www.garailabs.tech/` property.
