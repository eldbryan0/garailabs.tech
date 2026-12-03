import { useCallback, useEffect, useRef, useState } from 'react';
import { TopBar } from './components/TopBar';
import { CanvaMainHero } from './components/CanvaMainHero';
import { OpeningMosaicHero } from './components/OpeningMosaicHero';
import { ProjectChapters } from './components/ProjectChapters';
import { AboutSection } from './components/AboutSection';
import { ProjectShowcase } from './components/ProjectShowcase';
import { ClosingSection } from './components/ClosingSection';
import { ProjectDetailPage } from './components/ProjectDetailPage';
import { PROJECTS, type SectionId } from './data/portfolio';
import { getRouteSeoMeta } from './lib/seo';
import { useScrollReveal } from './hooks/useScrollReveal';

interface AppProps {
  initialSlug?: string | null;
}

function getProjectSlugFromLocation(): string | null {
  if (typeof window === 'undefined') return null;
  const match = window.location.pathname.match(/^\/projects\/([^/]+)\/?$/);
  if (!match) return null;
  const slug = decodeURIComponent(match[1]);
  return PROJECTS.some((p) => p.slug === slug) ? slug : null;
}

export function App({ initialSlug }: AppProps = {}) {
  const [activeSlug, setActiveSlug] = useState<string | null>(() =>
    initialSlug !== undefined ? initialSlug : getProjectSlugFromLocation(),
  );
  const [showTopBar, setShowTopBar] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>('about');

  const curtainFrontRef = useRef<HTMLDivElement>(null);
  const revealContentRef = useRef<HTMLDivElement>(null);
  const aboutMobileRef = useRef<HTMLDivElement>(null);

  const mainHeroRef = useRef<HTMLElement>(null);
  const openingRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLElement>(null);
  const workRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);

  const activeProject = activeSlug ? PROJECTS.find((p) => p.slug === activeSlug) ?? null : null;

  useEffect(() => {
    const handlePopState = () => {
      const nextSlug = getProjectSlugFromLocation();
      setActiveSlug(nextSlug);
      if (nextSlug) {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const seo = getRouteSeoMeta(activeProject);
    document.title = seo.title;

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector<HTMLMetaElement>(selector);
      if (el) el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', seo.description);
    setMeta('meta[name="keywords"]', seo.keywords);
    setMeta('meta[name="robots"]', seo.robots);
    setMeta('meta[property="og:type"]', seo.ogType);
    setMeta('meta[property="og:title"]', seo.title);
    setMeta('meta[property="og:description"]', seo.description);
    setMeta('meta[property="og:url"]', seo.canonical);
    setMeta('meta[property="og:image"]', seo.ogImage);
    setMeta('meta[property="og:image:type"]', seo.ogImageType);
    setMeta('meta[property="og:image:width"]', String(seo.ogImageWidth));
    setMeta('meta[property="og:image:height"]', String(seo.ogImageHeight));
    setMeta('meta[property="og:image:alt"]', seo.ogImageAlt);
    setMeta('meta[name="twitter:title"]', seo.title);
    setMeta('meta[name="twitter:description"]', seo.description);
    setMeta('meta[name="twitter:image"]', seo.ogImage);
    setMeta('meta[name="twitter:image:alt"]', seo.ogImageAlt);

    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', seo.canonical);

    document
      .querySelectorAll<HTMLLinkElement>('link[rel="alternate"][hreflang]')
      .forEach((el) => el.setAttribute('href', seo.canonical));

    const jsonLdEl = document.getElementById('structured-data');
    if (jsonLdEl) {
      jsonLdEl.textContent = JSON.stringify(seo.jsonLd);
    }
  }, [activeProject]);

  const navigateToProject = useCallback((slug: string) => {
    const nextPath = `/projects/${slug}`;
    if (window.location.pathname !== nextPath) {
      window.history.pushState({ slug }, '', nextPath);
    }
    setActiveSlug(slug);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const navigateHome = useCallback(() => {
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
    }
    setActiveSlug(null);
    window.requestAnimationFrame(() => {
      const projectsEl = document.getElementById('projects');
      if (projectsEl) {
        projectsEl.scrollIntoView({ behavior: 'instant' as ScrollBehavior });
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
    });
  }, []);

  useEffect(() => {
    if (activeProject) return;

    const frontEl = curtainFrontRef.current;
    if (!frontEl) return;

    const curtainObserver = new IntersectionObserver(
      ([entry]) => {
        setShowTopBar(!entry.isIntersecting);
      },
      { threshold: 0.12 },
    );
    curtainObserver.observe(frontEl);

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            const id = (el.dataset.section || el.id) as SectionId;
            if (id === 'projects' || id === 'about' || id === 'work' || id === 'contact') {
              setActiveSection(id);
            }
          }
        }
      },
      { rootMargin: '-28% 0px -54% 0px', threshold: 0 },
    );

    const sections = [
      aboutRef.current,
      aboutMobileRef.current,
      projectsRef.current,
      workRef.current,
      contactRef.current,
    ];
    for (const el of sections) {
      if (el) sectionObserver.observe(el);
    }

    return () => {
      curtainObserver.disconnect();
      sectionObserver.disconnect();
    };
  }, [activeProject]);

  // Compositor fallback for browsers lacking CSS scroll-driven view-timeline.
  useEffect(() => {
    if (activeProject) return;

    const supportsScrollTimeline =
      typeof CSS !== 'undefined' &&
      CSS.supports('(animation-timeline: scroll()) and (animation-range: 0% 100%)');
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (supportsScrollTimeline || prefersReducedMotion || window.innerWidth < 1024) return;

    const front = curtainFrontRef.current;
    const revealContent = revealContentRef.current;
    if (!front || !revealContent) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const rect = front.getBoundingClientRect();
      const height = rect.height || window.innerHeight || 1;
      const progress = Math.min(1, Math.max(0, -rect.top / height));
      const scale = 0.96 + progress * 0.04;
      const shiftY = (1 - progress) * 2.5;
      revealContent.style.transform = `translate3d(0, ${shiftY}svh, 0) scale(${scale})`;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [activeProject]);

  // Activate distinct GPU-composited scroll reveals on both homepage and project detail routes
  useScrollReveal(activeSlug ?? 'home');

  if (activeProject) {
    return (
      <ProjectDetailPage
        project={activeProject}
        onNavigateHome={navigateHome}
        onSelectProject={navigateToProject}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white text-[#171717]">
      <TopBar visible={showTopBar} activeSection={activeSection} />

      <main>
        {/* 1 & 2: Mobile stacked flow / Desktop sticky curtain stage (Hero lifts UP to reveal locked About) */}
        <div className="hero-curtain-stage bg-white">
          <div ref={aboutMobileRef} data-section="about" className="curtain-reveal-pin">
            <div ref={revealContentRef} className="curtain-reveal-content h-full w-full bg-white">
              <AboutSection />
            </div>
          </div>

          <div ref={curtainFrontRef} className="curtain-front">
            <CanvaMainHero ref={mainHeroRef} />
          </div>

          {/* Mobile: zero-height anchor directly above About (order-2); Desktop: 165svh curtain + dwell track */}
          <div
            id="about"
            ref={aboutRef}
            aria-hidden="true"
            className="pointer-events-none order-2 h-0 lg:order-none lg:h-[165svh]"
          />
        </div>

        {/* 3: Vertical Tile Carousel Mosaic */}
        <OpeningMosaicHero ref={openingRef} />

        {/* 4: Dedicated Visual-First Project Spreads */}
        <ProjectChapters ref={projectsRef} onOpenProject={navigateToProject} />

        {/* 5: Curved-Mask Drag-Physics Project Reel */}
        <ProjectShowcase ref={workRef} onOpenProject={navigateToProject} />
      </main>

      {/* 6: 50/50 White-to-Black Inverted Split Footer */}
      <ClosingSection ref={contactRef} />
    </div>
  );
}

export default App;
