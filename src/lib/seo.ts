import { FAQS, PROFILE, PROJECTS, type ProjectItem } from '../data/portfolio';

export const SITE_URL = 'https://www.garailabs.tech';
export const SITE_NAME = 'Gar AI Labs';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;
export const DEFAULT_OG_WIDTH = 1200;
export const DEFAULT_OG_HEIGHT = 630;

export interface RouteSeoMeta {
  title: string;
  description: string;
  keywords: string;
  canonical: string;
  robots: string;
  ogType: 'website' | 'article';
  ogImage: string;
  ogImageWidth: number;
  ogImageHeight: number;
  ogImageType: string;
  ogImageAlt: string;
  jsonLd: Record<string, unknown>;
}

const PROJECT_SEO_EXTRAS: Record<
  string,
  {
    applicationCategory: string;
    operatingSystem: string;
    keywords: string;
    ogImageWidth: number;
    ogImageHeight: number;
    featureList: string[];
  }
> = {
  'campus-market': {
    applicationCategory: 'ShoppingApplication',
    operatingSystem: 'Web, Android',
    keywords:
      'CampusMarket, KNUST Obuasi marketplace, student marketplace app, Ghana campus e-commerce, Next.js 16 Expo React Native marketplace, knust.vercel.app, KNUST hostel discovery, Ewoke Lenny Bryan, Gar AI Labs',
    ogImageWidth: 1440,
    ogImageHeight: 810,
    featureList: [
      'Student-to-student campus listings and 24-hour in-person reservations',
      'KNUST Obuasi hostel discovery and viewing requests',
      'Campus newsroom and SRC organization pages',
      'Zero online checkout fees with safe public campus exchange points',
    ],
  },
  ksbsa: {
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Web',
    keywords:
      'KSBSA Quiz Portal, timed online exam platform, React Supabase quiz engine, KNUST School of Business, KNUST Obuasi exam portal, ksbsa.vercel.app, student assessment platform Ghana, Ewoke Lenny Bryan, Gar AI Labs',
    ogImageWidth: 1440,
    ogImageHeight: 900,
    featureList: [
      'Persistent wall-clock timed exam simulation for Level 100 and Level 200 students',
      'Segmented Year 1 and Year 2 KNUST School of Business course directory',
      'Supabase attempt synchronization and instant score receipts',
      'Admin console with score analytics, integrity flags, attempt resets, and CSV export',
    ],
  },
  kova: {
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Android, iOS',
    keywords:
      'kova app, TikTok stickers to WhatsApp, transfer TikTok stickers to WhatsApp, cross-platform sticker bridge, Expo React Native Kotlin Swift native modules, offline ML Kit Apple Vision cutouts, Ewoke Lenny Bryan, Gar AI Labs',
    ogImageWidth: 1440,
    ogImageHeight: 960,
    featureList: [
      'Transfer saved TikTok stickers directly into WhatsApp sticker packs',
      'Offline on-device ML Kit and Apple Vision subject cutouts',
      '512x512 static and animated WebP sticker packing with zero gallery clutter',
      'Custom Kotlin (Android) and Swift (iOS) native Expo modules',
    ],
  },
};

function toAbsoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return `${SITE_URL}${pathOrUrl.startsWith('/') ? '' : '/'}${pathOrUrl}`;
}

function getOrganizationSchema(): Record<string, unknown> {
  return {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    alternateName: ['GARAILABS', 'garailabs.tech'],
    url: `${SITE_URL}/`,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/icon-512.png`,
      width: 512,
      height: 512,
    },
    description:
      'Independent product design and AI web/mobile software studio founded by Ewoke Lenny Bryan in Ghana, building fast web and mobile products for clients and users worldwide.',
    founder: { '@id': `${SITE_URL}/#person` },
    email: `mailto:${PROFILE.email}`,
    areaServed: ['Worldwide', 'Ghana'],
    knowsLanguage: 'en',
    sameAs: PROFILE.socials.map((s) => s.href),
  };
}

function getPersonSchema(): Record<string, unknown> {
  return {
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    name: PROFILE.fullName,
    alternateName: ['Gar AI Labs', 'GARAILABS', 'el_dbryan', 'dbryan-tech'],
    url: `${SITE_URL}/`,
    image: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/media/founder-cutout.webp`,
      width: 944,
      height: 752,
      caption: 'Ewoke Lenny Bryan portrait',
    },
    jobTitle: 'Product Designer & AI Web/Mobile Builder',
    description: PROFILE.headlineBio,
    worksFor: { '@id': `${SITE_URL}/#organization` },
    affiliation: {
      '@type': 'CollegeOrUniversity',
      name: 'Kwame Nkrumah University of Science and Technology (KNUST)',
      sameAs: 'https://www.knust.edu.gh/',
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Kumasi & Obuasi',
      addressRegion: 'Ashanti Region',
      addressCountry: 'GH',
    },
    email: `mailto:${PROFILE.email}`,
    knowsLanguage: 'en',
    knowsAbout: [
      'Product Design',
      'UI/UX Design',
      'AI-Assisted Software Development',
      'Remote Web & Mobile Engineering',
      'React',
      'Next.js',
      'TypeScript',
      'Expo React Native',
      'Kotlin',
      'Swift',
      'Supabase',
      'Web Application Development',
      'Mobile Application Development',
      'Finance',
    ],
    sameAs: PROFILE.socials.map((s) => s.href),
  };
}

function getWebsiteSchema(): Record<string, unknown> {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    alternateName: ['GARAILABS', 'Ewoke Lenny Bryan', 'garailabs.tech'],
    inLanguage: 'en',
    description:
      'Portfolio of Ewoke Lenny Bryan (Gar AI Labs) featuring CampusMarket, KSBSA Quiz Portal, and kova — web and mobile products built with AI for users in Ghana and worldwide.',
    publisher: { '@id': `${SITE_URL}/#organization` },
  };
}

function getSoftwareSchema(project: ProjectItem, idSuffix: string): Record<string, unknown> {
  const extra = PROJECT_SEO_EXTRAS[project.slug];
  const canonicalUrl = `${SITE_URL}/projects/${project.slug}`;
  const screenshots = [
    toAbsoluteUrl(project.heroVisual.src),
    ...project.desktopScreens.slice(0, 4).map((s) => toAbsoluteUrl(s.src)),
  ];

  return {
    '@type': 'SoftwareApplication',
    '@id': `${canonicalUrl}#${idSuffix}`,
    name: project.title,
    headline: project.subtitle,
    description: project.shortLine,
    applicationCategory: extra?.applicationCategory ?? 'WebApplication',
    operatingSystem: extra?.operatingSystem ?? project.platformLabel,
    url: project.liveUrl ?? canonicalUrl,
    mainEntityOfPage: canonicalUrl,
    image: toAbsoluteUrl(project.heroVisual.src),
    screenshot: screenshots,
    creator: { '@id': `${SITE_URL}/#person` },
    author: { '@id': `${SITE_URL}/#person` },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    ...(extra?.featureList ? { featureList: extra.featureList } : {}),
  };
}

export function getHomeSeoMeta(lastModified?: string): RouteSeoMeta {
  const title = `${PROFILE.fullName} — Product Designer & AI Builder | ${SITE_NAME}`;
  const description =
    'Portfolio of Ewoke Lenny Bryan (garailabs.tech) — KNUST Finance student designing and shipping web and mobile products with AI: CampusMarket, KSBSA Quiz Portal, and kova.';
  const canonical = `${SITE_URL}/`;

  const profilePage: Record<string, unknown> = {
    '@type': 'ProfilePage',
    '@id': `${SITE_URL}/#profilepage`,
    url: canonical,
    name: title,
    description,
    inLanguage: 'en',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    mainEntity: { '@id': `${SITE_URL}/#person` },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: DEFAULT_OG_IMAGE,
      width: DEFAULT_OG_WIDTH,
      height: DEFAULT_OG_HEIGHT,
    },
    hasPart: PROJECTS.map((project) => ({
      '@id': `${SITE_URL}/projects/${project.slug}#software`,
    })),
  };

  if (lastModified) {
    profilePage.dateModified = lastModified;
  }

  return {
    title,
    description,
    keywords:
      'Ewoke Lenny Bryan, Gar AI Labs, garailabs.tech, AI product designer, remote web and mobile developer, Next.js TypeScript developer, Expo React Native Kotlin Swift developer, CampusMarket, KSBSA Quiz Portal, kova, KNUST developer, Ghana product designer, AI software builder',
    canonical,
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageWidth: DEFAULT_OG_WIDTH,
    ogImageHeight: DEFAULT_OG_HEIGHT,
    ogImageType: 'image/png',
    ogImageAlt: 'Ewoke Lenny Bryan — Gar AI Labs Portfolio',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        getOrganizationSchema(),
        getPersonSchema(),
        getWebsiteSchema(),
        profilePage,
        ...PROJECTS.map((project) => getSoftwareSchema(project, 'software')),
        {
          '@type': 'ItemList',
          '@id': `${SITE_URL}/#projects`,
          name: 'Selected Products by Ewoke Lenny Bryan',
          numberOfItems: PROJECTS.length,
          itemListElement: PROJECTS.map((project, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            url: `${SITE_URL}/projects/${project.slug}`,
          })),
        },
        {
          '@type': 'FAQPage',
          '@id': `${SITE_URL}/#faq`,
          mainEntity: FAQS.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        },
      ],
    },
  };
}

export function getProjectSeoMeta(project: ProjectItem, lastModified?: string): RouteSeoMeta {
  const extra = PROJECT_SEO_EXTRAS[project.slug];
  const canonical = `${SITE_URL}/projects/${project.slug}`;
  const title = `${project.title} — ${project.subtitle} | ${PROFILE.fullName} (${SITE_NAME})`;
  const description = `${project.title} (${project.platformLabel}): ${project.shortLine}`;
  const ogImage = toAbsoluteUrl(project.heroVisual.src);
  const ogImageWidth = extra?.ogImageWidth ?? 1440;
  const ogImageHeight = extra?.ogImageHeight ?? 900;

  const webPage: Record<string, unknown> = {
    '@type': 'WebPage',
    '@id': `${canonical}#webpage`,
    url: canonical,
    name: title,
    description,
    inLanguage: 'en',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${canonical}#software` },
    author: { '@id': `${SITE_URL}/#person` },
    breadcrumb: { '@id': `${canonical}#breadcrumb` },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: ogImage,
      width: ogImageWidth,
      height: ogImageHeight,
      caption: project.heroVisual.caption,
    },
  };

  if (lastModified) {
    webPage.dateModified = lastModified;
  }

  return {
    title,
    description,
    keywords:
      extra?.keywords ??
      `${project.title}, ${project.subtitle}, ${PROFILE.fullName}, ${SITE_NAME}, garailabs.tech`,
    canonical,
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    ogType: 'article',
    ogImage,
    ogImageWidth,
    ogImageHeight,
    ogImageType: ogImage.endsWith('.png') ? 'image/png' : 'image/webp',
    ogImageAlt: project.heroVisual.alt,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        getOrganizationSchema(),
        getPersonSchema(),
        getWebsiteSchema(),
        webPage,
        getSoftwareSchema(project, 'software'),
        {
          '@type': 'BreadcrumbList',
          '@id': `${canonical}#breadcrumb`,
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: SITE_NAME,
              item: `${SITE_URL}/`,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Projects',
              item: `${SITE_URL}/#projects`,
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: project.title,
              item: canonical,
            },
          ],
        },
        ...(project.faqs.length > 0
          ? [
              {
                '@type': 'FAQPage',
                '@id': `${canonical}#faq`,
                mainEntity: project.faqs.map((faq) => ({
                  '@type': 'Question',
                  name: faq.question,
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: faq.answer,
                  },
                })),
              },
            ]
          : []),
      ],
    },
  };
}

export function getRouteSeoMeta(
  project: ProjectItem | null,
  lastModified?: string,
): RouteSeoMeta {
  return project
    ? getProjectSeoMeta(project, lastModified)
    : getHomeSeoMeta(lastModified);
}
