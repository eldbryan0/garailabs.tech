import { useEffect } from 'react';

/**
 * Coordinates GPU-composited scroll reveals for every element tagged with `data-reveal`.
 * Triggers right as elements enter the active viewport (never hidden off-screen at 0%–24%),
 * and cleanly resets ONLY when an element sits completely below the viewport again so
 * scrolling back down replays each section's signature reveal without flickering upward scrolls.
 */
export function useScrollReveal(dependencyKey?: string | null) {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (nodes.length === 0) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      nodes.forEach((node) => node.setAttribute('data-revealed', 'true'));
      return;
    }

    // Immediately reveal elements that are already above or inside the current viewport on mount
    const vh = window.innerHeight || 720;
    nodes.forEach((node) => {
      const rect = node.getBoundingClientRect();
      if (rect.top < vh * 0.92 && rect.bottom > 0) {
        node.setAttribute('data-revealed', 'true');
      } else if (rect.top >= vh * 0.92) {
        node.removeAttribute('data-revealed');
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        const viewportH = window.innerHeight || 720;
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            el.setAttribute('data-revealed', 'true');
          } else if (entry.boundingClientRect.top > viewportH * 1.02) {
            // Only reset if the user scrolled back above the section so re-entering replays cleanly
            el.removeAttribute('data-revealed');
          }
        }
      },
      {
        rootMargin: '0px 0px -6% 0px',
        threshold: 0.02,
      },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [dependencyKey]);
}
