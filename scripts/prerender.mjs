import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT_DIR = process.cwd();
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const SSR_DIR = path.join(ROOT_DIR, '.ssr-dist');
const SITE_URL = 'https://www.garailabs.tech';

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function buildSeoHeadBlock(seo) {
  const ogFallbackTag =
    seo.ogImage !== `${SITE_URL}/og-image.png`
      ? `\n    <meta property="og:image" content="${SITE_URL}/og-image.png" />`
      : '';

  return `<title>${escapeHtml(seo.title)}</title>
    <meta name="description" content="${escapeHtml(seo.description)}" />
    <meta name="keywords" content="${escapeHtml(seo.keywords)}" />
    <meta name="author" content="Ewoke Lenny Bryan" />
    <meta name="robots" content="${escapeHtml(seo.robots)}" />
    <link rel="canonical" href="${escapeHtml(seo.canonical)}" />
    <link rel="alternate" hreflang="en" href="${escapeHtml(seo.canonical)}" />
    <link rel="alternate" hreflang="x-default" href="${escapeHtml(seo.canonical)}" />

    <!-- Open Graph / WhatsApp / LinkedIn / Facebook -->
    <meta property="og:type" content="${escapeHtml(seo.ogType)}" />
    <meta property="og:site_name" content="Gar AI Labs" />
    <meta property="og:locale" content="en_US" />
    <meta property="og:url" content="${escapeHtml(seo.canonical)}" />
    <meta property="og:title" content="${escapeHtml(seo.title)}" />
    <meta property="og:description" content="${escapeHtml(seo.description)}" />
    <meta property="og:image" content="${escapeHtml(seo.ogImage)}" />
    <meta property="og:image:type" content="${escapeHtml(seo.ogImageType)}" />
    <meta property="og:image:width" content="${seo.ogImageWidth}" />
    <meta property="og:image:height" content="${seo.ogImageHeight}" />
    <meta property="og:image:alt" content="${escapeHtml(seo.ogImageAlt)}" />${ogFallbackTag}

    <!-- Twitter / X Card -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:site" content="@el_dbryan" />
    <meta name="twitter:creator" content="@el_dbryan" />
    <meta name="twitter:title" content="${escapeHtml(seo.title)}" />
    <meta name="twitter:description" content="${escapeHtml(seo.description)}" />
    <meta name="twitter:image" content="${escapeHtml(seo.ogImage)}" />
    <meta name="twitter:image:alt" content="${escapeHtml(seo.ogImageAlt)}" />`;
}

function buildVerificationTags() {
  const tags = [];
  const googleToken =
    process.env.GOOGLE_SITE_VERIFICATION || process.env.VITE_GOOGLE_SITE_VERIFICATION;
  const bingToken =
    process.env.BING_SITE_VERIFICATION || process.env.VITE_BING_SITE_VERIFICATION;

  if (googleToken) {
    tags.push(`<meta name="google-site-verification" content="${escapeHtml(googleToken.trim())}" />`);
  }
  if (bingToken) {
    tags.push(`<meta name="msvalidate.01" content="${escapeHtml(bingToken.trim())}" />`);
  }
  return tags.join('\n    ');
}

function buildHeroPreload(route) {
  if (route.routePath === '/') {
    return `<link rel="preload" as="image" type="image/webp" href="/media/founder-cutout.webp" fetchpriority="high" />`;
  }
  const heroPath = route.seo.ogImage.replace(SITE_URL, '');
  return `<link rel="preload" as="image" type="${escapeHtml(route.seo.ogImageType)}" href="${escapeHtml(heroPath)}" fetchpriority="high" />`;
}

function buildSitemapXml(routes, lastModified) {
  const urlEntries = routes
    .map((route) => {
      const priority = route.routePath === '/' ? '1.0' : '0.9';
      const changefreq = route.routePath === '/' ? 'weekly' : 'monthly';
      const imageTags = route.images
        .map((img) => {
          const captionXml = img.caption
            ? `\n      <image:caption>${escapeXml(img.caption)}</image:caption>`
            : '';
          return `    <image:image>
      <image:loc>${escapeXml(img.loc)}</image:loc>
      <image:title>${escapeXml(img.title)}</image:title>${captionXml}
    </image:image>`;
        })
        .join('\n');

      return `  <url>
    <loc>${escapeXml(route.seo.canonical)}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${escapeXml(route.seo.canonical)}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(route.seo.canonical)}" />
    <lastmod>${lastModified}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
${imageTags}
  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml"
  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
>
${urlEntries}
</urlset>
`;
}

function build404Html() {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Page Not Found — Gar AI Labs</title>
    <meta name="robots" content="noindex, follow" />
    <meta name="theme-color" content="#ffffff" />
    <link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png" />
    <style>
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body {
        font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        background: #ffffff;
        color: #0f0f0e;
        min-height: 100svh;
        display: grid;
        place-items: center;
        padding: 2rem;
      }
      main { max-width: 460px; text-align: center; }
      .code { font-size: 0.8rem; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: #737373; }
      h1 { margin-top: 0.75rem; font-size: clamp(1.75rem, 4vw, 2.4rem); letter-spacing: -0.03em; }
      p { margin-top: 0.75rem; font-size: 0.95rem; line-height: 1.6; color: #525252; }
      .links { margin-top: 1.75rem; display: flex; flex-wrap: wrap; justify-content: center; gap: 0.65rem; }
      a {
        display: inline-flex;
        align-items: center;
        height: 40px;
        padding: 0 1.15rem;
        border-radius: 9999px;
        font-size: 0.875rem;
        font-weight: 600;
        text-decoration: none;
        border: 1px solid rgba(0, 0, 0, 0.12);
        color: #0f0f0e;
      }
      a.primary { background: #0f0f0e; color: #ffffff; border-color: #0f0f0e; }
    </style>
  </head>
  <body>
    <main>
      <div class="code">404 · Gar AI Labs</div>
      <h1>This page does not exist.</h1>
      <p>The link may be outdated or misspelled. Explore Ewoke Lenny Bryan's portfolio or jump straight to a shipped project below.</p>
      <nav class="links" aria-label="Recovery navigation">
        <a class="primary" href="/">Back to Home</a>
        <a href="/projects/campus-market">CampusMarket</a>
        <a href="/projects/ksbsa">KSBSA Quiz Portal</a>
        <a href="/projects/kova">kova</a>
      </nav>
    </main>
  </body>
</html>
`;
}

async function run() {
  const entryPath = path.join(SSR_DIR, 'entry-server.js');
  const { renderAllRoutes } = await import(pathToFileURL(entryPath).href);
  const template = await fs.readFile(path.join(DIST_DIR, 'index.html'), 'utf8');

  const lastModified = new Date().toISOString().slice(0, 10);
  const verificationBlock = buildVerificationTags();
  const routes = renderAllRoutes(lastModified);

  for (const route of routes) {
    const jsonLdString = JSON.stringify(route.seo.jsonLd).replace(/</g, '\\u003c');
    let html = template;

    html = html.replace(
      /<!-- SEO_HEAD_START -->[\s\S]*?<!-- SEO_HEAD_END -->/,
      buildSeoHeadBlock(route.seo),
    );
    html = html.replace('<!-- SEARCH_VERIFICATION_TAGS -->', verificationBlock);
    html = html.replace(
      /<!-- HERO_PRELOAD_START -->[\s\S]*?<!-- HERO_PRELOAD_END -->/,
      buildHeroPreload(route),
    );
    html = html.replace(
      /<!-- SEO_JSONLD_START -->[\s\S]*?<!-- SEO_JSONLD_END -->/,
      `<script id="structured-data" type="application/ld+json">${jsonLdString}</script>`,
    );
    html = html.replace(
      '<div id="root"><!--APP_HTML--></div>',
      `<div id="root">${route.appHtml}</div>`,
    );

    const outPath = path.join(DIST_DIR, route.outFile);
    await fs.mkdir(path.dirname(outPath), { recursive: true });
    await fs.writeFile(outPath, html, 'utf8');
    console.log(`[prerender] wrote ${route.outFile} (${route.seo.canonical})`);
  }

  // Write true static 404.html (prevents Soft 404 indexing penalties)
  await fs.writeFile(path.join(DIST_DIR, '404.html'), build404Html(), 'utf8');
  console.log('[prerender] wrote 404.html');

  // Generate fresh Image Sitemap into both dist/ and public/
  const sitemapXml = buildSitemapXml(routes, lastModified);
  await fs.writeFile(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
  await fs.writeFile(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
  console.log(`[prerender] updated sitemap.xml (${routes.length} URLs with Google Image Sitemap entries)`);

  // Clean up temporary SSR bundle
  await fs.rm(SSR_DIR, { recursive: true, force: true });
}

run().catch((err) => {
  console.error('[prerender] failed:', err);
  process.exit(1);
});
