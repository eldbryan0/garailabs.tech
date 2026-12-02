import { forwardRef, type CSSProperties } from 'react';
import { ArrowRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { PointerTraceField } from './PointerTraceField';

const AMBIENT_DROPS: {
  left: string;
  height: number;
  duration: string;
  delay: string;
  opacity: number;
  kind: 'line' | 'diamond';
}[] = [
  { left: '7%', height: 34, duration: '9.6s', delay: '-1.2s', opacity: 0.1, kind: 'line' },
  { left: '15%', height: 5, duration: '11.8s', delay: '-5.4s', opacity: 0.12, kind: 'diamond' },
  { left: '24%', height: 26, duration: '8.8s', delay: '-3.1s', opacity: 0.08, kind: 'line' },
  { left: '33%', height: 40, duration: '12.4s', delay: '-7.6s', opacity: 0.07, kind: 'line' },
  { left: '43%', height: 4, duration: '10.6s', delay: '-2.0s', opacity: 0.1, kind: 'diamond' },
  { left: '57%', height: 30, duration: '9.2s', delay: '-6.3s', opacity: 0.08, kind: 'line' },
  { left: '66%', height: 5, duration: '13.0s', delay: '-0.8s', opacity: 0.11, kind: 'diamond' },
  { left: '75%', height: 38, duration: '10.2s', delay: '-4.5s', opacity: 0.09, kind: 'line' },
  { left: '84%', height: 22, duration: '8.6s', delay: '-7.1s', opacity: 0.08, kind: 'line' },
  { left: '92%', height: 5, duration: '11.2s', delay: '-2.9s', opacity: 0.12, kind: 'diamond' },
];

export const CanvaMainHero = forwardRef<HTMLElement, object>(function CanvaMainHero(_, ref) {
  return (
    <section
      ref={ref}
      id="top"
      aria-label={`${PROFILE.fullName} — GARAILABS`}
      className="relative h-[100svh] min-h-[520px] w-full overflow-hidden bg-white text-black"
    >
      <PointerTraceField />

      {/* Subtle Ambient Background Falling Elements (GPU compositor transform+opacity only) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {AMBIENT_DROPS.map((drop, idx) => (
          <span
            key={idx}
            className="hero-drop-item absolute top-0 block"
            style={
              {
                left: drop.left,
                '--drop-duration': drop.duration,
                '--drop-delay': drop.delay,
                '--drop-opacity': String(drop.opacity),
              } as CSSProperties
            }
          >
            {drop.kind === 'line' ? (
              <span
                className="block w-px bg-black"
                style={{ height: `${drop.height}px` }}
              />
            ) : (
              <span
                className="block rotate-45 border border-black"
                style={{ width: `${drop.height}px`, height: `${drop.height}px` }}
              />
            )}
          </span>
        ))}
      </div>

      {/* Top Bar — Audiowide GARAILABS left · Centered Gar AI Mark · GET IN TOUCH → right */}
      <header className="relative z-30 flex w-full items-center justify-between px-[3.3%] pt-[calc(0.9rem+env(safe-area-inset-top,0px))] sm:pt-[3svh]">
        <a
          href="#top"
          className="font-normal uppercase tracking-[0.06em] text-black transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
          style={{
            fontFamily: '"Audiowide", "Geist", sans-serif',
            fontSize: 'clamp(12px, min(1.45vw, 2.5svh), 22px)',
          }}
        >
          GARAILABS
        </a>

        <a
          href="#top"
          aria-label="Gar AI Labs home"
          className="absolute top-[calc(0.55rem+env(safe-area-inset-top,0px))] left-1/2 -translate-x-1/2 transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black sm:top-[1.2svh]"
        >
          <img
            src="/media/gar-logo.webp"
            alt="Gar AI Labs logo"
            width={96}
            height={96}
            fetchPriority="high"
            className="h-10 w-auto object-contain sm:h-[10.4svh] sm:max-h-[108px]"
          />
        </a>

        <a
          href="#contact"
          className="btn-press inline-flex items-center gap-1.5 rounded-full border-[2px] border-black bg-white px-3.5 py-1.5 font-bold uppercase tracking-[0.04em] text-black hover:bg-black hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black sm:h-[5.8svh] sm:min-h-[36px] sm:max-h-[52px] sm:gap-2 sm:px-[1.6vw]"
          style={{ fontSize: 'clamp(10.5px, min(1vw, 1.8svh), 14px)' }}
        >
          <span>GET IN TOUCH</span>
          <ArrowRight
            className="h-3.5 w-3.5 sm:h-[1.8svh] sm:w-[1.8svh] sm:max-h-4 sm:max-w-4"
            strokeWidth={2.5}
            aria-hidden="true"
          />
        </a>
      </header>

      {/* Edge-to-Edge Audiowide Wordmark */}
      <h1
        className="pointer-events-none absolute right-0 left-0 top-[17svh] z-0 w-full select-none px-4 text-center text-[clamp(2.25rem,10.6vw,3.5rem)] font-normal uppercase leading-[0.96] tracking-[-0.015em] text-black sm:top-[16.5svh] sm:px-[3.2%] sm:whitespace-nowrap sm:text-[clamp(2.25rem,min(6.95vw,12.2svh),9.5rem)] sm:leading-[0.94]"
        style={{ fontFamily: '"Audiowide", "Geist", sans-serif' }}
      >
        <span className="sm:hidden">
          <span className="block">EWOKE LENNY</span>
          <span className="block">BRYAN</span>
        </span>
        <span className="hidden sm:inline">{PROFILE.fullName}</span>
      </h1>

      {/* Symmetrical Architectural Stepped Plinth Line Behind Portrait Shoulders */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[8.5svh] w-full sm:h-[9.5svh]"
      >
        <polyline
          points="0,92 148,92 246,12 580,12"
          fill="none"
          stroke="#000000"
          strokeWidth="5"
          strokeLinejoin="miter"
          strokeLinecap="square"
          vectorEffect="non-scaling-stroke"
        />
        <polyline
          points="860,12 1194,12 1292,92 1440,92"
          fill="none"
          stroke="#000000"
          strokeWidth="5"
          strokeLinejoin="miter"
          strokeLinecap="square"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* SVG Two-Tone Contour Filter — Equal 2.6px White Inner Rim + 2.6px Black Outer Rim */}
      <svg width="0" height="0" aria-hidden="true" className="pointer-events-none absolute">
        <defs>
          <filter
            id="portrait-double-contour"
            x="-10%"
            y="-10%"
            width="120%"
            height="120%"
            colorInterpolationFilters="sRGB"
          >
            <feMorphology in="SourceAlpha" operator="dilate" radius="2.6" result="innerRaw" />
            <feGaussianBlur in="innerRaw" stdDeviation="0.35" result="innerSmooth" />
            <feColorMatrix
              in="innerSmooth"
              type="matrix"
              values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 18 -6"
              result="whiteRim"
            />
            <feMorphology in="SourceAlpha" operator="dilate" radius="5.2" result="outerRaw" />
            <feGaussianBlur in="outerRaw" stdDeviation="0.35" result="outerSmooth" />
            <feColorMatrix
              in="outerSmooth"
              type="matrix"
              values="0 0 0 0 0.04  0 0 0 0 0.04  0 0 0 0 0.04  0 0 0 18 -6"
              result="blackOuterRim"
            />
            <feMerge>
              <feMergeNode in="blackOuterRim" />
              <feMergeNode in="whiteRim" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      </svg>

      {/* HD Transparent Monochrome Portrait — fills lower mobile frame heroically without shrinking to landscape width */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-center overflow-hidden">
        <img
          src="/media/founder-cutout.webp"
          alt="Ewoke Lenny Bryan monochrome portrait"
          width={944}
          height={752}
          fetchPriority="high"
          style={{ filter: 'url(#portrait-double-contour)' }}
          className="h-[55svh] w-auto max-w-none select-none object-contain object-bottom sm:h-[76.5svh] sm:max-w-[78vw]"
        />
      </div>
    </section>
  );
});
