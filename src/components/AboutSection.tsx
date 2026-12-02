import { forwardRef } from 'react';
import { CAPABILITIES, FAQS, PROFILE } from '../data/portfolio';
import { PointerTraceField } from './PointerTraceField';

export const AboutSection = forwardRef<HTMLElement, object>(function AboutSection(_, ref) {
  return (
    <section
      ref={ref}
      aria-labelledby="about-heading"
      className="relative flex scroll-mt-0 items-center overflow-hidden bg-white px-5 pt-[86px] pb-12 sm:px-8 sm:pt-[92px] sm:pb-14 lg:h-[100svh] lg:min-h-[100svh] lg:px-14 lg:pt-[86px] lg:pb-10"
    >
      <PointerTraceField />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-black/[0.08]"
      />

      <img
        src="/media/gar-logo.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute right-[5%] bottom-[6%] z-0 w-[min(36vw,250px)] select-none object-contain opacity-[0.025]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1360px]">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Unified Archivo Black Display Title + Bio */}
          <div className="lg:col-span-5">
            <h2
              id="about-heading"
              className="section-display-title"
              style={{ fontSize: 'clamp(2.4rem, min(4.8vw, 7svh), 4.4rem)' }}
            >
              WHO AM I?
            </h2>

            <p className="mt-4 max-w-[44ch] text-[14.5px] leading-[1.62] text-[#525252] sm:mt-5 sm:text-[15.5px]">
              {PROFILE.aboutBio}
            </p>
          </div>

          {/* Right Column: Clean 2x2 Craft Matrix + Quiet Native FAQ */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 border-t border-black/[0.08] sm:grid-cols-2">
              {CAPABILITIES.map((cap, idx) => (
                <div
                  key={cap.title}
                  className={`border-b border-black/[0.08] py-3.5 sm:py-4 ${
                    idx % 2 === 0 ? 'sm:pr-7' : 'sm:border-l sm:pl-7'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-[14.5px] font-semibold tracking-[-0.015em] text-[#0f0f0e]">
                      {cap.title}
                    </h3>
                    <span className="text-[12.5px] text-[#737373]">{cap.meta}</span>
                  </div>
                  <p className="mt-1 text-[13.5px] leading-[1.52] text-[#525252]">{cap.detail}</p>
                </div>
              ))}
            </div>

            <div className="editorial-accordion mt-1" aria-label="Frequently asked questions">
              {FAQS.map((item) => (
                <details key={item.question}>
                  <summary>{item.question}</summary>
                  <p className="pb-3.5 pl-7 text-[13.5px] leading-[1.6] text-[#525252]">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
