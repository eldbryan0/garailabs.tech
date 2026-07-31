"use client";

import { useEffect, useRef } from "react";

export default function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Opt into the animation (content stays visible if this never runs).
    el.classList.add("reveal-armed");

    const show = () => el.classList.add("is-visible");

    // Reveal if already in view at mount.
    const r = el.getBoundingClientRect();
    if (r.top < (window.innerHeight || 800) * 0.92) {
      show();
      return;
    }

    // Watch scroll (rAF-throttled) — works in real browsers.
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const b = el.getBoundingClientRect();
        if (b.top < (window.innerHeight || 800) * 0.92) {
          show();
          window.removeEventListener("scroll", onScroll);
          window.removeEventListener("resize", onScroll);
        }
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    // GUARANTEED fallback: never leave content hidden, even if scroll/IO
    // never fire (e.g. headless context). Reveals after a short delay.
    const t = window.setTimeout(show, 900);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.clearTimeout(t);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}
