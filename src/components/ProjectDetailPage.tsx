import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { KOVA_MASCOTS, PROJECTS, type ProjectItem } from '../data/portfolio';
import { ClosingSection } from './ClosingSection';
import { PointerTraceField } from './PointerTraceField';
import { ScrollTypewriterStatement } from './ScrollTypewriterStatement';
import { LazyVideo } from './LazyVideo';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface ProjectDetailPageProps {
  project: ProjectItem;
  onNavigateHome: () => void;
  onSelectProject: (slug: string) => void;
}

type GalleryFilter = 'all' | 'web' | 'mobile';

const SHORT_LABELS: Record<string, string> = {
  'campus-market': 'CampusMarket',
  ksbsa: 'KSBSA',
  kova: 'kova',
};

interface EditorialConfig {
  metaLine: string;
  headline: string;
  statementParts: { text: string; strong?: boolean }[];
}

const PROJECT_EDITORIAL: Record<string, EditorialConfig> = {
  'campus-market': {
    metaLine: 'KNUST Obuasi Campus · Web & Android · Live',
    headline: 'CampusMarket for KNUST Obuasi, built for student sellers and buyers.',
    statementParts: [
      { text: 'Built to solve the guilt of ' },
      { text: 'impromptu hostel visits', strong: true },
      { text: '—giving students one dedicated platform for ' },
      { text: 'listings, hostel discovery', strong: true },
      { text: ', and ' },
      { text: 'campus news', strong: true },
      { text: ' with zero online checkout fees.' },
    ],
  },
  ksbsa: {
    metaLine: '6th KSBSA Administration · KNUST Obuasi · Live',
    headline: 'Timed exam-grade quizzes for Level 100 & 200 students.',
    statementParts: [
      { text: 'Built in collaboration with the ' },
      { text: '6th KSBSA administration', strong: true },
      { text: ' so Level 100 and 200 students can practice under ' },
      { text: 'real timed exam conditions', strong: true },
      { text: ', backed by a live ' },
      { text: 'admin console', strong: true },
      { text: ' for scores and integrity tracking.' },
    ],
  },
  kova: {
    metaLine: 'Active Prototype · Android & iOS',
    headline: 'Move saved TikTok stickers straight into WhatsApp.',
    statementParts: [
      { text: 'A fun prototype born from friends wishing for a simple way to move ' },
      { text: 'saved TikTok stickers', strong: true },
      { text: ' over to ' },
      { text: 'WhatsApp', strong: true },
      { text: '—powered by ' },
      { text: 'on-device cutouts', strong: true },
      { text: ' and native mobile packing.' },
    ],
  },
};

function BrandHeroMark({ slug }: { slug: string }) {
  if (slug === 'campus-market') {
    return (
      <div className="mx-auto mb-5 flex h-11 w-11 items-center justify-center overflow-hidden rounded-[14px] border border-black/[0.08] bg-[#660000] shadow-[var(--shadow-ambient-sm)] sm:h-12 sm:w-12">
        <img
          src="/media/tiles/cm-splash.webp"
          alt="CampusMarket emblem"
          className="h-full w-full scale-[2.45] object-cover object-center"
        />
      </div>
    );
  }

  if (slug === 'ksbsa') {
    return (
      <div className="mx-auto mb-5 flex items-center justify-center">
        <img
          src="/media/ksbsa-logo.webp"
          alt="KNUST School of Business crest"
          className="h-8 w-auto object-contain sm:h-10"
        />
      </div>
    );
  }

  return (
    <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center overflow-hidden rounded-[15px] border border-black/[0.08] bg-white shadow-[var(--shadow-ambient-sm)] sm:h-14 sm:w-14">
      <img
        src="/media/kova-app-icon.webp"
        alt="kova app icon"
        className="h-full w-full object-contain"
      />
    </div>
  );
}

export function ProjectDetailPage({
  project,
  onNavigateHome,
  onSelectProject,
}: ProjectDetailPageProps) {
  const [galleryFilter, setGalleryFilter] = useState<GalleryFilter>('all');
  const heroHeaderRef = useRef<HTMLDivElement>(null);
  const heroFrameRef = useRef<HTMLDivElement>(null);

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length] ?? PROJECTS[0];
  const editorial = PROJECT_EDITORIAL[project.slug] ?? PROJECT_EDITORIAL['campus-market'];
  const fluidPalette =
    project.slug === 'campus-market'
      ? 'crimson'
      : project.slug === 'ksbsa'
        ? 'cobalt'
        : 'amber';

  const hasWebScreens = project.desktopScreens.length > 0;
  const hasMobileScreens = project.mobileScreens.length > 0;
  const showWeb = galleryFilter === 'all' || galleryFilter === 'web';
  const showMobile = galleryFilter === 'all' || galleryFilter === 'mobile';
  const hasOddDesktopCount = project.desktopScreens.length % 2 === 1;

  useEffect(() => {
    setGalleryFilter('all');
  }, [project.slug]);

  useScrollReveal(`${project.slug}:${galleryFilter}`);

  // Mobbin-style Hero-to-Cover scroll expansion:
  // Starts compact below the hero CTA and expands generously over a full 680px scroll runway
  // across ALL 3 projects (CampusMarket, KSBSA, kova) while the headline gently recedes.
  useEffect(() => {
    const container = heroFrameRef.current;
    const header = heroHeaderRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const updateFrame = () => {
      const vw = window.innerWidth;
      const horizontalPad = vw < 640 ? 28 : vw < 1024 ? 56 : 96;
      const endWidth = Math.min(vw - horizontalPad, 1140);

      if (prefersReducedMotion) {
        container.style.maxWidth = `${endWidth.toFixed(1)}px`;
        container.style.borderRadius = vw < 640 ? '26px' : '36px';
        if (header) {
          header.style.opacity = '1';
          header.style.transform = 'none';
        }
        return;
      }

      const startWidth =
        vw < 640 ? Math.min(vw * 0.64, 240) : Math.min(vw * 0.34, 430, endWidth * 0.45);
      const scrollRunway = vw < 640 ? 340 : 680;
      const rawProgress = Math.min(Math.max(window.scrollY / scrollRunway, 0), 1);
      // Smooth blend of linear response (continuous under the thumb) + subtle ease-out settle
      const easeOut = 1 - Math.pow(1 - rawProgress, 2.1);
      const progress = rawProgress * 0.55 + easeOut * 0.45;

      const currentWidth = startWidth + (endWidth - startWidth) * progress;
      const targetRadius = vw < 640 ? 26 : 36;
      const currentRadius = 26 + progress * (targetRadius - 26);

      container.style.maxWidth = `${currentWidth.toFixed(1)}px`;
      container.style.borderRadius = `${currentRadius.toFixed(1)}px`;

      if (header) {
        const headerOpacity = 1 - progress * 0.62;
        const headerScale = 1 - progress * 0.045;
        const headerShiftY = progress * -18;
        header.style.opacity = headerOpacity.toFixed(3);
        header.style.transform = `translate3d(0, ${headerShiftY.toFixed(1)}px, 0) scale(${headerScale.toFixed(4)})`;
      }
    };

    let rafId = 0;
    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          updateFrame();
        });
      }
    };

    updateFrame();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [project.slug]);

  const heroImageClass =
    project.slug === 'ksbsa'
      ? 'block aspect-[16/9] w-full select-none bg-white object-cover object-bottom'
      : project.slug === 'kova'
        ? 'block aspect-[16/9] w-full select-none bg-white object-contain p-3 sm:p-5'
        : 'block aspect-[16/9] w-full select-none bg-white object-contain object-center';

  return (
    <div className="min-h-screen bg-white text-[#171717]">
      {/* Floating Project Navigation Capsule (Dotless Pills) */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex justify-center px-3 pt-[calc(0.875rem+env(safe-area-inset-top,0px))] sm:px-6 sm:pt-[calc(1.125rem+env(safe-area-inset-top,0px))]">
        <div className="floating-dock pointer-events-auto flex h-[50px] max-w-full items-center gap-1 rounded-full border border-black/[0.09] px-1.5 sm:h-[54px] sm:gap-2 sm:px-2">
          <button
            type="button"
            onClick={onNavigateHome}
            className="btn-press group inline-flex h-[36px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3 text-[12px] font-semibold text-[#0f0f0e] transition-colors hover:bg-black/[0.045] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f0f0e] sm:h-[38px] sm:gap-2 sm:px-3.5 sm:text-[13px]"
          >
            <ArrowLeft
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
              strokeWidth={2.2}
              aria-hidden="true"
            />
            <span>Back</span>
          </button>

          <span aria-hidden="true" className="h-4 w-px shrink-0 bg-black/[0.09]" />

          <nav aria-label="Switch project" className="flex items-center gap-0.5 sm:gap-1">
            {PROJECTS.map((item) => {
              const active = item.slug === project.slug;
              return (
                <a
                  key={item.slug}
                  href={`/projects/${item.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectProject(item.slug);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`btn-press inline-flex h-[34px] items-center rounded-full px-2.5 text-[12px] font-semibold tracking-[-0.01em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f0f0e] sm:h-[38px] sm:px-3.5 sm:text-[13px] ${
                    active
                      ? 'bg-[#0f0f0e] text-white'
                      : 'text-[#525252] hover:bg-black/[0.045] hover:text-[#0f0f0e]'
                  }`}
                >
                  {SHORT_LABELS[item.slug] ?? item.title}
                </a>
              );
            })}
          </nav>

          {project.liveUrl && (
            <>
              <span aria-hidden="true" className="hidden h-4 w-px shrink-0 bg-black/[0.09] sm:block" />
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-press group hidden h-[38px] shrink-0 items-center gap-1.5 rounded-full bg-[#0f0f0e] px-4 text-[13px] font-medium text-white hover:bg-neutral-800 sm:inline-flex"
              >
                <span>{project.domainLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
              </a>
            </>
          )}
        </div>
      </header>

      <main className="bg-white">
        {/* 1. Centered Unified Archivo Hero -> Generous Mobbin-Style Scroll-Expanding Cover */}
        <section
          key={project.slug}
          className="relative overflow-hidden bg-white pt-[88px] pb-6 text-center sm:pt-[96px] sm:pb-10"
        >
          <PointerTraceField palette={fluidPalette} />

          <div
            ref={heroHeaderRef}
            style={{ willChange: 'transform, opacity' }}
            className="relative z-10 mx-auto max-w-[920px] px-5 sm:px-8"
          >
            <div className="detail-wave" style={{ animationDelay: '0ms' }}>
              <BrandHeroMark slug={project.slug} />
            </div>

            <h1
              className="section-display-title detail-wave mx-auto max-w-[860px]"
              style={{
                fontSize: 'clamp(1.95rem, min(4.3vw, 6.4svh), 3.9rem)',
                lineHeight: 0.98,
                animationDelay: '60ms',
              }}
            >
              {editorial.headline}
            </h1>

            <div
              className="detail-wave mt-6 flex flex-col items-center sm:mt-[3svh]"
              style={{ animationDelay: '130ms' }}
            >
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-press group inline-flex h-11 items-center gap-2 rounded-full bg-[#0f0f0e] px-6 text-[14.5px] font-semibold text-white shadow-[0_8px_24px_rgba(0,0,0,0.12)] hover:bg-neutral-800 sm:h-12 sm:px-7 sm:text-[15px]"
                >
                  <span>Visit {project.domainLabel}</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-[1px] group-hover:-translate-y-[1px]"
                    strokeWidth={2.1}
                    aria-hidden="true"
                  />
                </a>
              ) : (
                <a
                  href="#project-screens"
                  className="btn-press group inline-flex h-11 items-center gap-2 rounded-full bg-[#0f0f0e] px-6 text-[14.5px] font-semibold text-white shadow-[0_8px_24px_rgba(0,0,0,0.12)] hover:bg-neutral-800 sm:h-12 sm:px-7 sm:text-[15px]"
                >
                  <span>Explore screens</span>
                  <ArrowDown
                    className="h-4 w-4 transition-transform group-hover:translate-y-0.5"
                    strokeWidth={2.1}
                    aria-hidden="true"
                  />
                </a>
              )}

              <p className="mt-3 text-[13px] font-normal text-[#737373]">{editorial.metaLine}</p>
            </div>
          </div>

          {/* Scroll-Expanding Rounded Hero Cover (Long Smooth Expansion Across All 3 Projects) */}
          <div className="relative z-10 mt-8 flex w-full justify-center px-4 sm:mt-11 sm:px-8 lg:px-14">
            <div
              ref={heroFrameRef}
              id="heroImageContainer"
              className="w-full overflow-hidden border border-black/[0.08] bg-white shadow-[0_18px_48px_-20px_rgba(0,0,0,0.12)]"
              style={{ maxWidth: '430px', borderRadius: '28px', willChange: 'max-width' }}
            >
              <img
                src={project.heroVisual.src}
                alt={project.heroVisual.alt}
                fetchPriority="high"
                className={heroImageClass}
              />
            </div>
          </div>
        </section>

        {/* 2. Centered Two-Tone Editorial Statement (Scroll-Scrubbed Reversible Typewriter + Trace) */}
        <section className="relative overflow-hidden bg-white px-5 pt-14 pb-10 text-center sm:px-8 sm:pt-20 sm:pb-14">
          <PointerTraceField palette={fluidPalette} />
          <ScrollTypewriterStatement
            key={project.slug}
            parts={editorial.statementParts}
            projectKey={project.slug}
          />
        </section>

        {/* 3. Authentic Origin Story & Project Ledger (Left/Right Convergence + Trace) */}
        <section className="relative overflow-hidden border-t border-black/[0.08] bg-white px-5 py-12 sm:px-8 sm:py-16 lg:px-14">
          <PointerTraceField palette={fluidPalette} />
          <div className="relative z-10 mx-auto grid w-full max-w-[1360px] grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
            <div data-reveal="slide-left" className="lg:col-span-5">
              <h2
                className="section-display-title"
                style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.5rem)' }}
              >
                Why I built it
              </h2>

              <dl className="mt-6 divide-y divide-black/[0.08] border-t border-b border-black/[0.08]">
                {project.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                  >
                    <dt className="text-sm font-medium text-[#737373] sm:col-span-4">
                      {spec.label}
                    </dt>
                    <dd className="text-sm leading-[1.58] text-[#171717] sm:col-span-8">
                      {spec.value}
                    </dd>
                  </div>
                ))}
                <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:items-baseline sm:gap-4">
                  <dt className="text-sm font-medium text-[#737373] sm:col-span-4">Stack</dt>
                  <dd className="text-sm leading-[1.58] text-[#171717] sm:col-span-8">
                    {project.stackSummary}
                  </dd>
                </div>
              </dl>
            </div>

            <div
              data-reveal="slide-right"
              style={{ '--reveal-delay': '110ms' } as CSSProperties}
              className="space-y-5 lg:col-span-7"
            >
              {project.storyParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-[15.5px] leading-[1.76] text-[#171717] sm:text-[17.5px]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Interactive Supporting Screens Explorer (Alternating Side/Zoom Reveals + Trace) */}
        <section
          id="project-screens"
          className="relative scroll-mt-[88px] overflow-hidden border-t border-black/[0.08] bg-white px-5 pt-12 pb-6 sm:px-8 sm:pt-16 lg:px-14"
        >
          <PointerTraceField palette={fluidPalette} />
          <div className="relative z-10 mx-auto w-full max-w-[1360px]">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <h2
              data-reveal="mask-up"
              className="section-display-title"
              style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.5rem)' }}
            >
              Product Screens
            </h2>

            {hasWebScreens && hasMobileScreens && (
              <div
                role="tablist"
                aria-label="Filter screens by platform"
                className="inline-flex self-start rounded-full border border-black/[0.1] bg-white p-1 sm:self-auto"
              >
                {(
                  [
                    { id: 'all', label: 'All' },
                    { id: 'web', label: project.slug === 'kova' ? 'Identity' : 'Web' },
                    { id: 'mobile', label: 'Mobile' },
                  ] as const
                ).map((tab) => {
                  const active = galleryFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setGalleryFilter(tab.id)}
                      className={`btn-press cursor-pointer rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors ${
                        active
                          ? 'bg-[#0f0f0e] text-white'
                          : 'text-[#525252] hover:text-[#0f0f0e]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {showWeb && hasWebScreens && (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:gap-7 md:grid-cols-2">
              {project.desktopScreens.map((screen, idx) => {
                const spanFull = hasOddDesktopCount && idx === 0;
                const cardReveal = spanFull
                  ? 'zoom-in'
                  : (hasOddDesktopCount ? idx % 2 === 1 : idx % 2 === 0)
                    ? 'slide-left'
                    : 'slide-right';
                return (
                  <figure
                    key={screen.id}
                    data-reveal={cardReveal}
                    style={{ '--reveal-delay': `${spanFull ? 0 : (idx % 2) * 100}ms` } as CSSProperties}
                    className={spanFull ? 'mx-auto w-full max-w-[960px] md:col-span-2' : ''}
                  >
                    <div className="overflow-hidden rounded-[24px] border border-black/[0.08] bg-white sm:rounded-[28px]">
                      <img
                        src={screen.src}
                        alt={screen.alt}
                        loading="lazy"
                        className={`w-full bg-white ${
                          project.slug === 'kova'
                            ? 'max-h-[300px] object-contain p-6 sm:p-8'
                            : 'aspect-[16/9] object-contain'
                        }`}
                      />
                    </div>
                    <figcaption className="mt-2.5 flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-sm font-medium text-[#0f0f0e]">{screen.label}</span>
                      <span className="text-[13px] text-[#737373]">{screen.caption}</span>
                    </figcaption>
                  </figure>
                );
              })}

              {project.slug === 'kova' && (
                <div
                  data-reveal="zoom-in"
                  className="rounded-[24px] border border-black/[0.08] bg-white p-6 sm:rounded-[28px] sm:p-8 md:col-span-2"
                >
                  <div className="grid grid-cols-2 items-end gap-6 sm:grid-cols-5">
                    <div className="col-span-2 flex flex-col items-center sm:col-span-1">
                      <img
                        src="/media/kova-app-icon.webp"
                        alt="kova app launcher icon"
                        loading="lazy"
                        className="h-24 w-24 object-contain sm:h-28 sm:w-28"
                      />
                      <span className="mt-3 text-sm font-medium text-[#0f0f0e]">App Icon</span>
                    </div>
                    {KOVA_MASCOTS.map((mascot) => (
                      <div key={mascot.label} className="flex flex-col items-center">
                        <img
                          src={mascot.src}
                          alt={`kova mascot — ${mascot.label}`}
                          loading="lazy"
                          className="h-24 w-24 object-contain sm:h-28 sm:w-28"
                        />
                        <span className="mt-3 text-[13px] text-[#737373]">{mascot.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {showMobile && hasMobileScreens && (
            <div className={showWeb && hasWebScreens ? 'mt-14 border-t border-black/[0.08] pt-12' : 'mt-8'}>
              {showWeb && hasWebScreens && (
                <h3
                  data-reveal="mask-up"
                  className="section-display-title mb-7"
                  style={{ fontSize: 'clamp(1.4rem, 2.2vw, 2rem)' }}
                >
                  Mobile &amp; Live Captures
                </h3>
              )}

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
                {project.mobileScreens.map((item, idx) => (
                  <figure
                    key={item.id}
                    data-reveal="rise-bloom"
                    style={{ '--reveal-delay': `${(idx % 4) * 85}ms` } as CSSProperties}
                    className="flex flex-col"
                  >
                    <div className="overflow-hidden rounded-[24px] border border-black/[0.08] bg-white">
                      {item.mediaType === 'video' ? (
                        <LazyVideo
                          src={item.src}
                          poster={item.poster}
                          ariaLabel={item.alt}
                          className="aspect-[9/20] w-full bg-white object-cover object-top"
                        />
                      ) : (
                        <img
                          src={item.src}
                          alt={item.alt}
                          loading="lazy"
                          decoding="async"
                          className="aspect-[9/20] w-full bg-white object-cover object-top"
                        />
                      )}
                    </div>
                    <figcaption className="mt-2.5">
                      <span className="block text-sm font-medium text-[#0f0f0e]">{item.label}</span>
                      <span className="mt-0.5 block text-[13px] leading-snug text-[#737373]">
                        {item.caption}
                      </span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          )}
          </div>
        </section>

        {/* 4.5. Quiet Project Q&A (Matches Editorial Accordion on Homepage) */}
        {project.faqs.length > 0 && (
          <section
            aria-labelledby={`faq-heading-${project.slug}`}
            className="relative overflow-hidden border-t border-black/[0.08] bg-white px-5 py-14 sm:px-8 sm:py-16 lg:px-14"
          >
            <PointerTraceField palette={fluidPalette} />
            <div className="relative z-10 mx-auto grid w-full max-w-[1360px] grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-5" data-reveal="mask-up">
                <h2
                  id={`faq-heading-${project.slug}`}
                  className="section-display-title"
                  style={{ fontSize: 'clamp(1.65rem, 2.5vw, 2.3rem)' }}
                >
                  Quick Answers
                </h2>
                <p className="mt-3 max-w-[40ch] text-[14px] leading-[1.6] text-[#525252] sm:text-[15px]">
                  Key details about {project.title}, how it works, and how it was built at Gar AI
                  Labs.
                </p>
              </div>

              <div className="editorial-accordion lg:col-span-7" data-reveal="rise-bloom">
                {project.faqs.map((faq) => (
                  <details key={faq.question}>
                    <summary>{faq.question}</summary>
                    <p className="pb-3.5 pl-7 text-[14px] leading-[1.62] text-[#525252]">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 5. Centered Next-Project Banner (Zoom-In Reveal + Trace) */}
        <section className="relative mt-12 overflow-hidden bg-white px-5 pb-16 sm:mt-16 sm:px-8 sm:pb-20 lg:px-14">
          <PointerTraceField palette={fluidPalette} />
          <div
            data-reveal="zoom-in"
            className="relative z-10 mx-auto w-full max-w-[1360px] rounded-[28px] border border-black/[0.08] bg-white px-6 py-12 text-center sm:rounded-[34px] sm:px-12 sm:py-16"
          >
            <p className="text-sm text-[#737373]">Next project</p>
            <h2
              className="section-display-title mx-auto mt-2 max-w-2xl"
              style={{ fontSize: 'clamp(1.9rem, 3.4vw, 3.1rem)' }}
            >
              {nextProject.title}
            </h2>
            <p className="mx-auto mt-3 max-w-[50ch] text-[14.5px] leading-[1.6] text-[#525252] sm:text-base">
              {nextProject.shortLine}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onNavigateHome}
                className="btn-press inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-black/[0.14] bg-white px-6 text-sm font-medium text-[#171717] hover:border-black/40"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                <span>Back to portfolio</span>
              </button>

              <a
                href={`/projects/${nextProject.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectProject(nextProject.slug);
                }}
                className="btn-press group inline-flex h-11 items-center gap-2 rounded-full bg-[#0f0f0e] px-7 text-sm font-semibold text-white hover:bg-neutral-800"
              >
                <span>Open {nextProject.title}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </section>
      </main>

      <ClosingSection />
    </div>
  );
}
