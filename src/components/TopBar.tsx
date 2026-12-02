import { ArrowUpRight } from 'lucide-react';
import { PROFILE, type SectionId } from '../data/portfolio';

interface TopBarProps {
  visible: boolean;
  activeSection: SectionId;
}

const NAV_ITEMS: { id: Exclude<SectionId, 'contact'>; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Builds' },
  { id: 'work', label: 'Reel' },
];

export function TopBar({ visible, activeSection }: TopBarProps) {
  const isContactActive = activeSection === 'contact';

  return (
    <header
      aria-hidden={!visible}
      {...(!visible ? { inert: true } : {})}
      className={`pointer-events-none fixed inset-x-0 top-0 z-40 flex justify-center px-3 pt-[calc(0.875rem+env(safe-area-inset-top,0px))] sm:px-6 sm:pt-[calc(1.125rem+env(safe-area-inset-top,0px))]`}
    >
      <div
        className={`floating-dock pointer-events-auto flex h-[50px] max-w-full items-center gap-1 rounded-full border border-black/[0.09] px-1.5 sm:h-[54px] sm:gap-2 sm:px-2 ${
          visible
            ? 'translate-y-0 scale-100 opacity-100'
            : 'pointer-events-none -translate-y-5 scale-[0.96] opacity-0'
        }`}
      >
        {/* Brand Identity Capsule */}
        <a
          href="#top"
          aria-label="Back to top — Ewoke Lenny Bryan"
          className="btn-press group inline-flex h-[38px] shrink-0 items-center gap-2 rounded-full pl-1.5 pr-2.5 text-[#0f0f0e] transition-colors hover:bg-black/[0.04] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f0f0e] sm:h-[40px] sm:gap-2.5 sm:pl-2 sm:pr-3"
        >
          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-black/[0.08] bg-white sm:h-8 sm:w-8">
            <img
              src="/media/gar-logo.webp"
              alt=""
              aria-hidden="true"
              width={18}
              height={18}
              className="h-4 w-4 object-contain sm:h-[18px] sm:w-[18px]"
            />
          </span>
          <span className="hidden whitespace-nowrap text-[13px] font-semibold tracking-[-0.02em] text-[#0f0f0e] sm:inline">
            {PROFILE.fullName}
          </span>
          <span className="hidden whitespace-nowrap text-[12px] font-semibold tracking-[-0.02em] text-[#0f0f0e] min-[390px]:inline sm:hidden">
            Ewoke
          </span>
        </a>

        <span aria-hidden="true" className="h-4 w-px shrink-0 bg-black/[0.09]" />

        {/* Segmented Pill Navigation */}
        <nav aria-label="Site navigation" className="flex items-center gap-0.5 sm:gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`btn-press inline-flex h-[34px] items-center rounded-full px-2.5 text-[12px] font-semibold tracking-[-0.01em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f0f0e] sm:h-[38px] sm:px-4 sm:text-[13px] ${
                  isActive
                    ? 'bg-[#0f0f0e] text-white'
                    : 'text-[#525252] hover:bg-black/[0.045] hover:text-[#0f0f0e]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <span aria-hidden="true" className="hidden h-4 w-px shrink-0 bg-black/[0.09] sm:block" />

        {/* Direct Contact Action Pill */}
        <a
          href="#contact"
          aria-current={isContactActive ? 'location' : undefined}
          className={`btn-press group inline-flex h-[34px] shrink-0 items-center gap-1 rounded-full px-3 text-[12px] font-semibold tracking-[-0.01em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f0f0e] sm:h-[38px] sm:gap-1.5 sm:px-4 sm:text-[13px] ${
            isContactActive
              ? 'border border-[#0f0f0e] bg-white text-[#0f0f0e]'
              : 'bg-[#0f0f0e] text-white hover:bg-neutral-800'
          }`}
        >
          <span>Contact</span>
          <ArrowUpRight
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]"
            strokeWidth={2.2}
            aria-hidden="true"
          />
        </a>
      </div>
    </header>
  );
}
