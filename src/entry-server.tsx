import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';
import { PROJECTS, type ProjectItem } from './data/portfolio';
import { getRouteSeoMeta, SITE_URL, type RouteSeoMeta } from './lib/seo';

export interface PrerenderRouteResult {
  routePath: string;
  outFile: string;
  appHtml: string;
  seo: RouteSeoMeta;
  images: { loc: string; title: string; caption?: string }[];
}

function toAbsolute(src: string): string {
  return src.startsWith('http') ? src : `${SITE_URL}${src.startsWith('/') ? '' : '/'}${src}`;
}

function collectProjectImages(project: ProjectItem) {
  const seen = new Set<string>();
  const images: { loc: string; title: string; caption?: string }[] = [];

  const add = (src: string, title: string, caption?: string) => {
    const loc = toAbsolute(src);
    if (seen.has(loc)) return;
    seen.add(loc);
    images.push({ loc, title, caption });
  };

  add(project.heroVisual.src, `${project.title} — ${project.heroVisual.label}`, project.heroVisual.caption);
  for (const screen of project.desktopScreens) {
    if (screen.mediaType === 'video') continue;
    add(screen.src, `${project.title} — ${screen.label}`, screen.caption);
  }
  for (const screen of project.mobileScreens) {
    if (screen.mediaType === 'video') {
      if (screen.poster) {
        add(screen.poster, `${project.title} — ${screen.label}`, screen.caption);
      }
      continue;
    }
    add(screen.src, `${project.title} — ${screen.label}`, screen.caption);
  }

  return images;
}

export function renderAllRoutes(lastModified: string): PrerenderRouteResult[] {
  const homeSeo = getRouteSeoMeta(null, lastModified);
  const homeHtml = renderToString(
    <StrictMode>
      <App initialSlug={null} />
    </StrictMode>,
  );

  const routes: PrerenderRouteResult[] = [
    {
      routePath: '/',
      outFile: 'index.html',
      appHtml: homeHtml,
      seo: homeSeo,
      images: [
        {
          loc: `${SITE_URL}/og-image.png`,
          title: 'Ewoke Lenny Bryan — Gar AI Labs Portfolio',
          caption: 'Portfolio cover for Ewoke Lenny Bryan (Gar AI Labs)',
        },
        {
          loc: `${SITE_URL}/media/founder-cutout.webp`,
          title: 'Ewoke Lenny Bryan portrait',
          caption: 'Monochrome portrait of Ewoke Lenny Bryan, Product Designer & AI Builder',
        },
        ...PROJECTS.map((project) => ({
          loc: toAbsolute(project.heroVisual.src),
          title: `${project.title} — ${project.subtitle}`,
          caption: project.heroVisual.caption,
        })),
      ],
    },
  ];

  for (const project of PROJECTS) {
    const seo = getRouteSeoMeta(project, lastModified);
    const appHtml = renderToString(
      <StrictMode>
        <App initialSlug={project.slug} />
      </StrictMode>,
    );

    routes.push({
      routePath: `/projects/${project.slug}`,
      outFile: `projects/${project.slug}/index.html`,
      appHtml,
      seo,
      images: collectProjectImages(project),
    });
  }

  return routes;
}
