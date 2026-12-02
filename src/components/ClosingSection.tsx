import { forwardRef, type CSSProperties } from 'react';
import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { PointerTraceField } from './PointerTraceField';

function GmailIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M3.6 19.5h2.9v-7.1L2.2 9.2v8.9c0 .77.63 1.4 1.4 1.4Z"
      />
      <path
        fill="#34A853"
        d="M17.5 19.5h2.9c.77 0 1.4-.63 1.4-1.4V9.2l-4.3 3.2v7.1Z"
      />
      <path
        fill="#FBBC04"
        d="M17.5 6.4v6l4.3-3.2V7.3c0-1.73-1.98-2.72-3.36-1.68l-.94.78Z"
      />
      <path
        fill="#EA4335"
        d="M6.5 12.4v-6l5.5 4.1 5.5-4.1v6l-5.5 4.1-5.5-4.1Z"
      />
      <path
        fill="#C5221F"
        d="M2.2 7.3v1.9l4.3 3.2v-6l-.94-.78C4.18 4.58 2.2 5.57 2.2 7.3Z"
      />
    </svg>
  );
}

function WhatsAppLogo() {
  return (
    <img
      src="/media/whatsapp-logo.png"
      alt=""
      aria-hidden="true"
      width={22}
      height={22}
      className="h-[22px] w-[22px] shrink-0 rounded-[5px] object-contain"
    />
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[16px] w-[16px] shrink-0 fill-current" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.27-.01-1.18-.02-2.14-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.96 10.96 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.26 5.67.42.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[16px] w-[16px] shrink-0" aria-hidden="true">
      <rect width="24" height="24" rx="4.5" fill="#0A66C2" />
      <path
        fill="#ffffff"
        d="M6.94 8.5a1.56 1.56 0 1 1 0-3.12 1.56 1.56 0 0 1 0 3.12ZM5.6 9.8h2.68v8.6H5.6V9.8Zm4.42 0h2.57v1.18h.04c.36-.68 1.23-1.4 2.54-1.4 2.72 0 3.22 1.79 3.22 4.11v4.71h-2.68v-4.18c0-1-.02-2.28-1.39-2.28-1.39 0-1.6 1.09-1.6 2.21v4.25h-2.7V9.8Z"
      />
    </svg>
  );
}

function XBrandIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[14px] w-[14px] shrink-0 fill-current" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
  );
}

function SocialBrandIcon({ label }: { label: string }) {
  if (label === 'GitHub') return <GitHubIcon />;
  if (label === 'LinkedIn') return <LinkedInIcon />;
  return <XBrandIcon />;
}

export const ClosingSection = forwardRef<HTMLElement, object>(function ClosingSection(_, ref) {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      ref={ref}
      id="contact"
      aria-label="Contact and closing"
      className="closing-split-vars relative grid h-[100svh] min-h-[540px] scroll-mt-0 grid-rows-2 overflow-hidden"
    >
      {/* True 50/50 Vertical Split Background + Centered Inverted Wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-white"
        style={{ clipPath: 'inset(0 0 50% 0)' }}
      >
        <p
          className="font-display absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap text-center font-extrabold uppercase leading-[0.88] tracking-[-0.02em] text-[#0f0f0e]"
          style={{ fontSize: 'var(--split-wordmark)' }}
        >
          <span data-reveal="split-horizon" className="inline-block">
            {PROFILE.fullName}
          </span>
        </p>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[#0f0f0f]"
        style={{ clipPath: 'inset(50% 0 0 0)' }}
      >
        <p
          className="font-display absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap text-center font-extrabold uppercase leading-[0.88] tracking-[-0.02em] text-white"
          style={{ fontSize: 'var(--split-wordmark)' }}
        >
          <span data-reveal="split-horizon" className="inline-block">
            {PROFILE.fullName}
          </span>
        </p>
      </div>

      {/* Top 50% — Pure Unobstructed White Half with Interactive Trace */}
      <div className="relative z-10 overflow-hidden">
        <PointerTraceField tone="light" />
      </div>

      {/* Bottom 50% — Pure Black Half with Interactive Light Trace + Rise Choreography */}
      <div className="relative z-10 flex flex-col justify-end overflow-hidden px-5 pt-16 pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))] sm:px-8 sm:pt-20 sm:pb-8 lg:px-14">
        <PointerTraceField tone="dark" />
        <div
          data-reveal="rise-bloom"
          style={{ '--reveal-delay': '120ms' } as CSSProperties}
          className="relative z-10 mx-auto w-full max-w-[1360px]"
        >
          <p className="mb-4 text-center text-sm font-medium text-white/60 sm:text-[15px]">
            Open for select design and build work.
          </p>

          {/* Primary Direct WhatsApp CTA Pill (Real WhatsApp Logo + Mobile Number) */}
          <div className="flex justify-center pb-7 sm:pb-9">
            <a
              href={PROFILE.whatsappHref}
              target="_blank"
              rel="noreferrer"
              aria-label={`WhatsApp ${PROFILE.whatsappDisplay}`}
              className="btn-press inline-flex h-12 items-center gap-2.5 rounded-full bg-white px-6 text-sm font-semibold text-[#0f0f0e] shadow-[0_10px_28px_-10px_rgba(0,0,0,0.45)] hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white sm:text-[15px]"
            >
              <WhatsAppLogo />
              <span className="tabular-nums tracking-[0.01em]">{PROFILE.whatsappDisplay}</span>
            </a>
          </div>

          <div className="flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-5 text-white sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-white/75 sm:text-sm">
              <img
                src="/media/gar-logo.png"
                alt="Gar AI mark"
                width={20}
                height={20}
                loading="lazy"
                className="h-5 w-5 shrink-0 object-contain brightness-0 invert"
              />
              <span className="font-semibold text-white">{PROFILE.fullName}</span>
              <span aria-hidden="true">·</span>
              <span>{PROFILE.handle}</span>
              <span aria-hidden="true">·</span>
              <span>{PROFILE.location}</span>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs font-medium sm:gap-x-6 sm:text-sm">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 text-white/85 transition-colors hover:text-white"
              >
                <GmailIcon />
                <span>{PROFILE.email}</span>
              </a>

              {PROFILE.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label === 'X' ? `X ${social.display}` : social.label}
                  className="inline-flex items-center gap-2 text-white/85 transition-colors hover:text-white"
                >
                  <SocialBrandIcon label={social.label} />
                  <span>{social.display}</span>
                </a>
              ))}

              <span aria-hidden="true" className="hidden h-3.5 w-px bg-white/15 sm:inline-block" />

              <button
                type="button"
                onClick={handleScrollTop}
                className="btn-press inline-flex cursor-pointer items-center gap-1.5 text-white/75 transition-colors hover:text-white"
              >
                <span>Top</span>
                <ArrowUp className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
});
