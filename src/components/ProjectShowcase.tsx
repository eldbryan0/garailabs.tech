import {
  forwardRef,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
  type PointerEvent,
} from 'react';
import { PROJECTS } from '../data/portfolio';
import { PointerTraceField } from './PointerTraceField';

interface ProjectShowcaseProps {
  onOpenProject: (slug: string) => void;
}

interface MarqueeSlide {
  id: string;
  mediaType?: 'image' | 'video';
  src: string;
  poster?: string;
  alt: string;
  projectId: string;
  frameIndex: number;
  objectPosition: string;
}

const SPEED = 0.8;

const MARQUEE_SLIDES: MarqueeSlide[] = [
  {
    id: 'slide-cm-mobile-scroll',
    mediaType: 'video',
    src: '/media/cm/m00-home-scroll.mp4',
    poster: '/media/cm/m01-home.png',
    alt: 'Campus Exchange mobile home feed scroll capture',
    projectId: 'campus-exchange',
    frameIndex: 8,
    objectPosition: 'object-top',
  },
  {
    id: 'slide-kova-home',
    src: '/media/m/kova1.png',
    alt: 'kova mobile home feed with WhatsApp sticker packs',
    projectId: 'kova',
    frameIndex: 3,
    objectPosition: 'object-top',
  },
  {
    id: 'slide-cm-welcome-m',
    src: '/media/tiles/cm-welcome.png',
    alt: 'Campus Exchange Android welcome onboarding screen',
    projectId: 'campus-exchange',
    frameIndex: 1,
    objectPosition: 'object-center',
  },
  {
    id: 'slide-ksbsa-mobile-hero',
    src: '/media/m/ksb1.jpg',
    alt: 'KSBSA Exam Portal mobile Safari hero view',
    projectId: 'ksbsa-exam-portal',
    frameIndex: 3,
    objectPosition: 'object-top',
  },
  {
    id: 'slide-cm-electronics',
    src: '/media/tiles/cm-electronics.png',
    alt: 'Campus Exchange Android electronics listings grid',
    projectId: 'campus-exchange',
    frameIndex: 9,
    objectPosition: 'object-top',
  },
  {
    id: 'slide-kova-splash',
    src: '/media/m/kova2.png',
    alt: 'kova yellow mobile splash screen with 3D mascot',
    projectId: 'kova',
    frameIndex: 4,
    objectPosition: 'object-center',
  },
  {
    id: 'slide-cm-recording',
    mediaType: 'video',
    src: '/media/tiles/cm-recording.mp4',
    poster: '/media/tiles/cm-welcome.png',
    alt: 'Campus Exchange live Android app recording',
    projectId: 'campus-exchange',
    frameIndex: 8,
    objectPosition: 'object-top',
  },
  {
    id: 'slide-ksbsa-mobile-exam',
    src: '/media/m/ksb4.png',
    alt: 'KSBSA mobile timed exam question interface',
    projectId: 'ksbsa-exam-portal',
    frameIndex: 5,
    objectPosition: 'object-top',
  },
  {
    id: 'slide-cm-sal-hostel',
    src: '/media/tiles/cm-sal-hostel.png',
    alt: 'Sal Hostel mobile detail page with viewing request button',
    projectId: 'campus-exchange',
    frameIndex: 10,
    objectPosition: 'object-top',
  },
  {
    id: 'slide-cm-mobile-home',
    src: '/media/cm/m01-home.png',
    alt: 'Campus Exchange Android home screen with categories',
    projectId: 'campus-exchange',
    frameIndex: 8,
    objectPosition: 'object-top',
  },
  {
    id: 'slide-ksbsa-mobile-closing',
    src: '/media/m/ksb2.png',
    alt: 'KSBSA mobile cobalt split closing layout',
    projectId: 'ksbsa-exam-portal',
    frameIndex: 6,
    objectPosition: 'object-center',
  },
  {
    id: 'slide-cm-food',
    src: '/media/tiles/cm-food-detail.png',
    alt: 'Campus Exchange Android campus meal listing detail screen',
    projectId: 'campus-exchange',
    frameIndex: 11,
    objectPosition: 'object-top',
  },
  {
    id: 'slide-cm-mobile1',
    mediaType: 'video',
    src: '/media/cm/mobile1.mp4',
    poster: '/media/cm/m12-account.png',
    alt: 'Campus Exchange mobile app walkthrough capture',
    projectId: 'campus-exchange',
    frameIndex: 12,
    objectPosition: 'object-top',
  },
  {
    id: 'slide-ksbsa-mobile-quizzes',
    src: '/media/m/ksb3.png',
    alt: 'KSBSA mobile Year 1 and Year 2 quizzes directory',
    projectId: 'ksbsa-exam-portal',
    frameIndex: 4,
    objectPosition: 'object-top',
  },
  {
    id: 'slide-cm-splash',
    src: '/media/tiles/cm-splash.png',
    alt: 'Campus Exchange burgundy Android splash screen',
    projectId: 'campus-exchange',
    frameIndex: 0,
    objectPosition: 'object-center',
  },
  {
    id: 'slide-cm-src',
    src: '/media/tiles/cm-src-notice.png',
    alt: 'Campus Exchange mobile SRC Notice campus article',
    projectId: 'campus-exchange',
    frameIndex: 7,
    objectPosition: 'object-top',
  },
  {
    id: 'slide-cm-account',
    src: '/media/cm/m12-account.png',
    alt: 'Campus Exchange mobile seller profile screen',
    projectId: 'campus-exchange',
    frameIndex: 12,
    objectPosition: 'object-top',
  },
];

const DOUBLED_SLIDES = [...MARQUEE_SLIDES, ...MARQUEE_SLIDES];

const UNDERLINED_LINK_CLASS =
  'cursor-pointer text-sm sm:text-base text-neutral-900 font-semibold underline underline-offset-4 decoration-neutral-400 hover:decoration-neutral-900 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-900';

export const ProjectShowcase = forwardRef<HTMLElement, ProjectShowcaseProps>(
  function ProjectShowcase({ onOpenProject }, ref) {
    const trackRef = useRef<HTMLDivElement>(null);
    const [isDragging, setIsDragging] = useState(false);

    const offsetRef = useRef(0);
    const velocityRef = useRef(0);
    const draggingRef = useRef(false);
    const dragStartXRef = useRef(0);
    const dragStartOffsetRef = useRef(0);
    const lastXRef = useRef(0);
    const lastTimeRef = useRef(0);
    const movedDistanceRef = useRef(0);
    const wasDraggedRef = useRef(false);
    const pressedSlideIndexRef = useRef<number | null>(null);
    const reducedMotionRef = useRef(false);

    useEffect(() => {
      const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
      reducedMotionRef.current = mql.matches;

      const handleMotionChange = (event: MediaQueryListEvent) => {
        reducedMotionRef.current = event.matches;
      };
      mql.addEventListener('change', handleMotionChange);

      let frameId = 0;

      const tick = () => {
        const track = trackRef.current;
        if (track) {
          if (!draggingRef.current) {
            if (Math.abs(velocityRef.current) > 0.1) {
              offsetRef.current += velocityRef.current;
              velocityRef.current *= 0.95;
            } else {
              velocityRef.current = 0;
              if (!reducedMotionRef.current) {
                offsetRef.current -= SPEED;
              }
            }
          }

          const halfWidth = track.scrollWidth / 2;
          if (halfWidth > 0) {
            while (offsetRef.current <= -halfWidth) {
              offsetRef.current += halfWidth;
            }
            while (offsetRef.current > 0) {
              offsetRef.current -= halfWidth;
            }
          }

          track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
        }

        frameId = window.requestAnimationFrame(tick);
      };

      frameId = window.requestAnimationFrame(tick);

      return () => {
        window.cancelAnimationFrame(frameId);
        mql.removeEventListener('change', handleMotionChange);
      };
    }, []);

    const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
      if (event.pointerType === 'mouse' && event.button !== 0) return;

      const slideEl = (event.target as HTMLElement).closest<HTMLElement>('[data-slide-index]');
      const rawIdx = slideEl?.getAttribute('data-slide-index');
      pressedSlideIndexRef.current = rawIdx !== null && rawIdx !== undefined ? Number(rawIdx) : null;

      event.currentTarget.setPointerCapture(event.pointerId);
      draggingRef.current = true;
      setIsDragging(true);
      velocityRef.current = 0;
      dragStartXRef.current = event.clientX;
      dragStartOffsetRef.current = offsetRef.current;
      lastXRef.current = event.clientX;
      lastTimeRef.current = performance.now();
      movedDistanceRef.current = 0;
      wasDraggedRef.current = false;
    };

    const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
      if (!draggingRef.current) return;

      const now = performance.now();
      const dt = Math.max(1, now - lastTimeRef.current);
      const dx = event.clientX - lastXRef.current;

      velocityRef.current = (dx / dt) * 16;
      offsetRef.current = dragStartOffsetRef.current + (event.clientX - dragStartXRef.current);
      movedDistanceRef.current += Math.abs(dx);
      lastXRef.current = event.clientX;
      lastTimeRef.current = now;
    };

    const finishDrag = (event: PointerEvent<HTMLDivElement>, cancelled: boolean) => {
      if (!draggingRef.current) return;

      draggingRef.current = false;
      setIsDragging(false);
      wasDraggedRef.current = cancelled || movedDistanceRef.current >= 6;

      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }

      if (wasDraggedRef.current) {
        pressedSlideIndexRef.current = null;
      }
    };

    const handleTrackClick = () => {
      if (wasDraggedRef.current) {
        wasDraggedRef.current = false;
        pressedSlideIndexRef.current = null;
        return;
      }

      const slideIdx = pressedSlideIndexRef.current;
      pressedSlideIndexRef.current = null;
      if (slideIdx === null) return;

      const slide = MARQUEE_SLIDES[slideIdx];
      if (!slide) return;
      const project = PROJECTS.find((p) => p.id === slide.projectId);
      if (project) {
        onOpenProject(project.slug);
      }
    };

    const handleProjectLinkClick = (event: MouseEvent<HTMLAnchorElement>, slug: string) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
        return;
      }
      event.preventDefault();
      onOpenProject(slug);
    };

    return (
      <section
        ref={ref}
        id="work"
        aria-labelledby="work-heading"
        className="relative overflow-hidden border-t border-black/[0.08] bg-white pt-[86px] sm:pt-[94px]"
      >
        <PointerTraceField />

        {/* Centered Unified Archivo Black Display Header (Mask-Up Choreography) */}
        <div data-reveal="mask-up" className="relative z-10 px-4 text-center sm:px-6">
          <h2
            id="work-heading"
            className="section-display-title mx-auto max-w-3xl"
            style={{ fontSize: 'clamp(2.4rem, min(5.4vw, 7.8svh), 4.5rem)' }}
          >
            <span className="block">Product</span>
            <span className="block">Reel</span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-[14.5px] leading-[1.6] text-[#525252] sm:mt-4 sm:text-base">
            Drag the strip or click any frame to open the full project page.
          </p>
        </div>

        {/* Curved-Mask Infinite Drag-Physics Image Marquee (Rise-Bloom Choreography) */}
        <div
          data-reveal="rise-bloom"
          style={{ '--reveal-delay': '140ms' } as CSSProperties}
          className="relative z-10 mt-6 overflow-hidden bg-transparent py-4 sm:mt-8"
        >
          {/* Top Concave White Mask */}
          <div className="pointer-events-none absolute top-0 right-0 left-0 z-10 h-[80px] sm:h-[100px]">
            <svg
              viewBox="0 0 1440 100"
              preserveAspectRatio="none"
              className="h-full w-full"
              aria-hidden="true"
            >
              <path
                fill="#ffffff"
                d="M0 0H1440V50C1440 50 1200 100 720 100C240 100 0 50 0 50V0Z"
              />
            </svg>
          </div>

          {/* Bottom Concave White Mask */}
          <div className="pointer-events-none absolute right-0 bottom-0 left-0 z-10 h-[80px] sm:h-[100px]">
            <svg
              viewBox="0 0 1440 100"
              preserveAspectRatio="none"
              className="h-full w-full"
              aria-hidden="true"
            >
              <path
                fill="#ffffff"
                d="M0 100H1440V50C1440 50 1200 0 720 0C240 0 0 50 0 50V100Z"
              />
            </svg>
          </div>

          {/* Draggable Track */}
          <div
            ref={trackRef}
            data-marquee-track="true"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={(e) => finishDrag(e, false)}
            onPointerCancel={(e) => finishDrag(e, true)}
            onClick={handleTrackClick}
            style={{ willChange: 'transform' }}
            className={`flex w-max touch-pan-y select-none gap-3 py-4 sm:gap-4 ${
              isDragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
          >
            {DOUBLED_SLIDES.map((slide, idx) => {
              const slideIndex = idx % MARQUEE_SLIDES.length;
              const isDuplicate = idx >= MARQUEE_SLIDES.length;
              return (
                  <div
                    key={`${slide.id}-${idx}`}
                    data-slide-index={slideIndex}
                    className="h-80 w-60 flex-shrink-0 overflow-hidden rounded-2xl border border-black/[0.06] bg-white sm:h-[32rem] sm:w-80"
                  >
                    {slide.mediaType === 'video' ? (
                      <video
                        src={slide.src}
                        poster={slide.poster}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        aria-hidden={isDuplicate || undefined}
                        className={`pointer-events-none h-full w-full object-cover ${slide.objectPosition}`}
                      />
                    ) : (
                      <img
                        src={slide.src}
                        alt={isDuplicate ? '' : slide.alt}
                        aria-hidden={isDuplicate || undefined}
                        decoding="async"
                        draggable={false}
                        className={`pointer-events-none h-full w-full object-cover ${slide.objectPosition}`}
                      />
                    )}
                  </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Underlined Project Links (CampusMarket, KSBSA Quiz Portal, kova only) */}
        <div
          data-reveal="rise-bloom"
          style={{ '--reveal-delay': '180ms' } as CSSProperties}
          className="relative z-10 mx-auto max-w-2xl px-4 pt-2 pb-10 text-center sm:px-6 sm:pb-14"
        >
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {PROJECTS.map((project) => (
              <a
                key={project.id}
                id={`project-${project.id}`}
                href={`/projects/${project.slug}`}
                onClick={(e) => handleProjectLinkClick(e, project.slug)}
                className={UNDERLINED_LINK_CLASS}
              >
                {project.title}
              </a>
            ))}
          </div>
        </div>
      </section>
    );
  },
);
