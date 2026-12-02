import { forwardRef, type CSSProperties, type MouseEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { PointerTraceField } from './PointerTraceField';

interface ProjectChaptersProps {
  onOpenProject: (slug: string) => void;
}

type ChapterRevealKind = 'zoom-in' | 'slide-left' | 'slide-right';

const CHAPTER_REVEAL: Record<string, ChapterRevealKind> = {
  'campus-market': 'zoom-in',
  ksbsa: 'slide-left',
  kova: 'slide-right',
};

const FEATURED_VISUALS: Record<
  string,
  { src: string; alt: string; imageClass: string }
> = {
  'campus-market': {
    src: '/media/cm-web/welcome.webp',
    alt: 'CampusMarket web Get Started screen — One campus, one marketplace',
    imageClass: 'aspect-[16/9] w-full bg-white object-contain object-center',
  },
  ksbsa: {
    src: '/media/ksbsa-live-closing.webp',
    alt: 'KSBSA Quiz Portal 50/50 white-to-cobalt split web footer',
    imageClass: 'aspect-[16/9] w-full bg-white object-cover object-bottom',
  },
  kova: {
    src: '/media/kova-brand-board.webp',
    alt: 'kova visual brand board with mascot identity, yellow palette, and mobile mockups',
    imageClass: 'aspect-[16/9] w-full bg-white object-contain object-center p-3 sm:p-5',
  },
};

function ProjectHeader({
  project,
  onOpen,
  leadingIcon,
  revealKind,
}: {
  project: ProjectItem;
  onOpen: (slug: string) => void;
  leadingIcon?: string;
  revealKind: ChapterRevealKind;
}) {
  const handleInternalClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onOpen(project.slug);
  };

  return (
    <div
      data-reveal={revealKind}
      className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
    >
      <div className="min-w-0">
        <a
          href={`/projects/${project.slug}`}
          onClick={handleInternalClick}
          className="group inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0f0f0e]"
        >
          {leadingIcon && (
            <img
              src={leadingIcon}
              alt=""
              aria-hidden="true"
              width={40}
              height={40}
              loading="lazy"
              className="h-9 w-9 shrink-0 rounded-[10px] border border-black/[0.08] object-contain sm:h-10 sm:w-10"
            />
          )}
          <h2
            id={`chapter-heading-${project.id}`}
            className="section-display-title transition-opacity group-hover:opacity-75"
            style={{ fontSize: 'clamp(1.9rem, min(3.6vw, 5.4svh), 3.2rem)' }}
          >
            {project.title}
          </h2>
        </a>

        <p className="mt-2 max-w-[56ch] text-[14px] leading-[1.58] text-[#525252] sm:text-[15px]">
          {project.shortLine}
        </p>
      </div>

      <a
        href={`/projects/${project.slug}`}
        onClick={handleInternalClick}
        className="btn-press group inline-flex h-10 shrink-0 items-center gap-2 self-start rounded-full bg-[#0f0f0e] px-5 text-sm font-medium text-white hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#0f0f0e] sm:h-11 sm:self-auto"
      >
        <span>View project</span>
        <ArrowRight
          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
          strokeWidth={2}
          aria-hidden="true"
        />
      </a>
    </div>
  );
}

export const ProjectChapters = forwardRef<HTMLElement, ProjectChaptersProps>(
  function ProjectChapters({ onOpenProject }, ref) {
    return (
      <section
        ref={ref}
        id="projects"
        aria-label="Builds"
        className="relative overflow-hidden border-t border-black/[0.08] bg-white px-5 pb-6 sm:px-8 sm:pb-8 lg:px-14"
      >
        <PointerTraceField />

        <div className="relative z-10 mx-auto w-full max-w-[min(920px,96svh)]">
          {PROJECTS.map((project, idx) => {
            const visual = FEATURED_VISUALS[project.slug] ?? {
              src: project.heroVisual.src,
              alt: project.heroVisual.alt,
              imageClass: 'aspect-[16/9] w-full bg-white object-contain object-center',
            };

            const handleOpen = (event: MouseEvent<HTMLAnchorElement>) => {
              if (
                event.metaKey ||
                event.ctrlKey ||
                event.shiftKey ||
                event.altKey ||
                event.button !== 0
              ) {
                return;
              }
              event.preventDefault();
              onOpenProject(project.slug);
            };

            const revealKind: ChapterRevealKind =
              CHAPTER_REVEAL[project.slug] ?? 'zoom-in';

            return (
              <article
                key={project.id}
                id={`chapter-${project.id}`}
                aria-labelledby={`chapter-heading-${project.id}`}
                className={`scroll-mt-[84px] py-10 sm:scroll-mt-[92px] sm:py-12 lg:py-14 ${
                  idx === 0 ? 'pt-[84px] sm:pt-[90px] lg:pt-[96px]' : 'border-t border-black/[0.08]'
                }`}
              >
                <ProjectHeader
                  project={project}
                  leadingIcon={project.slug === 'kova' ? '/media/kova-app-icon.webp' : undefined}
                  revealKind={revealKind}
                  onOpen={onOpenProject}
                />

                <a
                  href={`/projects/${project.slug}`}
                  onClick={handleOpen}
                  aria-label={`Open ${project.title} project page`}
                  data-reveal={revealKind}
                  style={{ '--reveal-delay': '130ms' } as CSSProperties}
                  className="media-hover-zoom group relative mt-4 block w-full overflow-hidden rounded-[26px] border border-black/[0.08] bg-white shadow-[0_14px_40px_-18px_rgba(0,0,0,0.08)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#0f0f0e] sm:mt-5 sm:rounded-[34px]"
                >
                  <img
                    src={visual.src}
                    alt={visual.alt}
                    loading="lazy"
                    className={visual.imageClass}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-4 bottom-4 hidden items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-medium text-[#0f0f0e] opacity-0 shadow-[var(--shadow-ambient-sm)] backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100 sm:inline-flex"
                  >
                    Open project
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                  </span>
                </a>
              </article>
            );
          })}
        </div>
      </section>
    );
  },
);
