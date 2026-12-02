import { forwardRef, type CSSProperties } from 'react';
import { ArrowDown } from 'lucide-react';
import { PointerTraceField } from './PointerTraceField';

type MosaicCell =
  | { kind: 'photo'; src: string; objectPosition?: string }
  | { kind: 'video'; src: string; poster: string; objectPosition?: string };

const COL_1: MosaicCell[] = [
  { kind: 'photo', src: '/media/tiles/cm-splash.png', objectPosition: 'object-center' },
  {
    kind: 'video',
    src: '/media/cm/m00-home-scroll.mp4',
    poster: '/media/cm/m01-home.png',
    objectPosition: 'object-top',
  },
  { kind: 'photo', src: '/media/m/kova2.png', objectPosition: 'object-center' },
  { kind: 'photo', src: '/media/tiles/cm-welcome.png', objectPosition: 'object-center' },
  { kind: 'photo', src: '/media/m/ksb1.jpg', objectPosition: 'object-top' },
  { kind: 'photo', src: '/media/cm/m12-account.png', objectPosition: 'object-top' },
];

const COL_2: MosaicCell[] = [
  { kind: 'photo', src: '/media/tiles/cm-hostel-pick.png', objectPosition: 'object-top' },
  { kind: 'photo', src: '/media/m/kova1.png', objectPosition: 'object-top' },
  { kind: 'photo', src: '/media/m/ksb4.png', objectPosition: 'object-top' },
  { kind: 'photo', src: '/media/tiles/cm-all-set.png', objectPosition: 'object-center' },
  {
    kind: 'video',
    src: '/media/cm/mobile1.mp4',
    poster: '/media/cm/m01-home.png',
    objectPosition: 'object-top',
  },
  { kind: 'photo', src: '/media/m/ksb2.png', objectPosition: 'object-center' },
];

const COL_3: MosaicCell[] = [
  { kind: 'photo', src: '/media/tiles/cm-sal-hostel.png', objectPosition: 'object-top' },
  { kind: 'photo', src: '/media/cm/m01-home.png', objectPosition: 'object-top' },
  { kind: 'photo', src: '/media/m/ksb3.png', objectPosition: 'object-top' },
  { kind: 'photo', src: '/media/tiles/cm-electronics.png', objectPosition: 'object-top' },
  { kind: 'photo', src: '/media/tiles/cm-food-detail.png', objectPosition: 'object-top' },
  { kind: 'photo', src: '/media/tiles/cm-src-notice.png', objectPosition: 'object-top' },
];

const COL_EXTRA: MosaicCell[] = [
  {
    kind: 'video',
    src: '/media/tiles/cm-recording.mp4',
    poster: '/media/tiles/cm-welcome.png',
    objectPosition: 'object-top',
  },
  { kind: 'photo', src: '/media/m/ksb2.png', objectPosition: 'object-center' },
  { kind: 'photo', src: '/media/m/kova1.png', objectPosition: 'object-top' },
  { kind: 'photo', src: '/media/tiles/cm-splash.png', objectPosition: 'object-center' },
  {
    kind: 'video',
    src: '/media/cm/m00-home-scroll.mp4',
    poster: '/media/cm/m01-home.png',
    objectPosition: 'object-top',
  },
  { kind: 'photo', src: '/media/m/kova2.png', objectPosition: 'object-center' },
];

const HEADLINE_LINES = ['PRODUCTS', 'DESIGNED', '& SHIPPED', 'WITH AI'] as const;

function MosaicTile({ cell, compact }: { cell: MosaicCell; compact?: boolean }) {
  const sizeClass = compact
    ? 'h-[205px] sm:h-[255px] rounded-[18px]'
    : 'h-[285px] xl:h-[335px] rounded-[22px]';

  if (cell.kind === 'video') {
    return (
      <div
        className={`relative w-full shrink-0 overflow-hidden border border-black/[0.06] bg-white ${sizeClass}`}
      >
        <video
          src={cell.src}
          poster={cell.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          className={`pointer-events-none h-full w-full object-cover ${cell.objectPosition ?? 'object-center'}`}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full shrink-0 overflow-hidden border border-black/[0.06] bg-white ${sizeClass}`}
    >
      <img
        src={cell.src}
        alt=""
        aria-hidden="true"
        decoding="async"
        draggable={false}
        className={`h-full w-full object-cover ${cell.objectPosition ?? 'object-center'}`}
      />
    </div>
  );
}

function MosaicColumn({
  cells,
  direction,
  offsetClass,
  compact,
  extraClass = '',
}: {
  cells: MosaicCell[];
  direction: 'down' | 'up';
  offsetClass: string;
  compact?: boolean;
  extraClass?: string;
}) {
  const doubled = [...cells, ...cells];
  const gapClass = compact ? 'gap-[10px] pb-[10px]' : 'gap-[13px] pb-[13px]';
  const animClass = direction === 'down' ? 'mosaic-col-down' : 'mosaic-col-up';

  return (
    <div
      className={`overflow-hidden ${
        compact ? 'flex-1' : 'w-[168px] xl:w-[190px] min-[1380px]:w-[205px]'
      } ${extraClass}`}
    >
      <div className={offsetClass}>
        <div className={`flex flex-col ${gapClass} ${animClass}`}>
          {doubled.map((cell, idx) => (
            <MosaicTile key={idx} cell={cell} compact={compact} />
          ))}
        </div>
      </div>
    </div>
  );
}

export const OpeningMosaicHero = forwardRef<HTMLElement, object>(function OpeningMosaicHero(_, ref) {
  return (
    <section
      ref={ref}
      id="mosaic"
      aria-label="Ewoke Lenny Bryan — Gar AI Labs studio mosaic"
      className="relative flex flex-col justify-start overflow-hidden bg-white text-[#0f0f0e] lg:h-[100svh] lg:min-h-[520px] lg:max-h-[920px] lg:justify-between"
    >
      <PointerTraceField />

      {/* Subtle architectural top edge */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-black/[0.08]" />

      <div className="curtain-inner-reveal relative z-10 flex flex-1 flex-col justify-between lg:block lg:h-full">
        {/* Desktop Right-Side Vertical Scrolling Mosaic (Distinct Slide-From-Right Convergence) */}
        <div
          aria-hidden="true"
          data-reveal="slide-right"
          style={{ '--reveal-delay': '110ms' } as CSSProperties}
          className="pointer-events-none absolute top-0 right-5 bottom-0 z-0 hidden gap-[13px] overflow-hidden lg:flex xl:right-8"
        >
          <MosaicColumn
            cells={COL_EXTRA}
            direction="up"
            offsetClass="-mt-[40px]"
            extraClass="hidden 2xl:block"
          />
          <MosaicColumn cells={COL_1} direction="down" offsetClass="mt-[28px]" />
          <MosaicColumn cells={COL_2} direction="up" offsetClass="-mt-[52px]" />
          <MosaicColumn cells={COL_3} direction="down" offsetClass="mt-[44px]" />
        </div>

        {/* Left Editorial Content — Distinct Slide-From-Left Convergence */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col justify-center px-5 pt-[86px] pb-6 sm:px-8 sm:pt-[92px] sm:pb-8 lg:h-full lg:px-[60px] lg:pt-[76px] lg:pb-6 xl:px-[72px] min-[1380px]:px-[86px]">
          <div data-reveal="slide-left" className="max-w-[445px] min-[1380px]:max-w-[500px]">
            <h2
              className="section-display-title"
              style={{
                fontSize: 'clamp(2.15rem, min(4.85vw, 7.6svh), 4.75rem)',
                lineHeight: 0.94,
                letterSpacing: '-0.052em',
                WebkitTextStroke: '0.5px currentColor',
              }}
            >
              {HEADLINE_LINES.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>

            <p className="mt-4 max-w-[38ch] text-[15px] leading-[1.6] text-[#525252] sm:mt-[2.6svh] sm:text-[16px] lg:text-[clamp(15px,2svh,17.5px)]">
              Live web and mobile builds shaped around real problems — from{' '}
              <strong className="font-semibold text-[#0f0f0e]">CampusMarket</strong> and{' '}
              <strong className="font-semibold text-[#0f0f0e]">KSBSA Quiz Portal</strong> to{' '}
              <strong className="font-semibold text-[#0f0f0e]">kova</strong>.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-[3.2svh] sm:gap-3.5">
              <a
                href="#projects"
                aria-label="Explore selected builds"
                className="btn-press group inline-flex h-11 items-center gap-2 rounded-full bg-[#0f0f0e] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#0f0f0e] sm:h-12 sm:px-7 sm:text-[14.5px]"
              >
                <span>Explore builds</span>
                <ArrowDown
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </a>

              <a
                href="#contact"
                className="btn-press inline-flex h-11 items-center rounded-full border border-black/[0.14] bg-white px-6 text-[14px] font-medium text-[#171717] transition-colors hover:border-black/40 hover:text-[#0f0f0e] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#0f0f0e] sm:h-12 sm:px-7 sm:text-[14.5px]"
              >
                Get in touch
              </a>
            </div>
          </div>
        </div>

        {/* Mobile & Tablet 3-Column Alternating Vertical Scrolling Mosaic Band */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative z-0 flex h-[38svh] min-h-[270px] max-h-[390px] w-full gap-[10px] overflow-hidden px-3 pb-3 sm:px-7 lg:hidden"
        >
          <MosaicColumn cells={COL_1} direction="down" offsetClass="mt-4" compact />
          <MosaicColumn cells={COL_2} direction="up" offsetClass="-mt-6" compact />
          <MosaicColumn cells={COL_3} direction="down" offsetClass="mt-8" compact />
        </div>
      </div>
    </section>
  );
});
