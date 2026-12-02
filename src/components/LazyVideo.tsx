import { useEffect, useRef, useState } from 'react';

interface LazyVideoProps {
  src: string;
  poster?: string;
  className?: string;
  ariaLabel?: string;
  ariaHidden?: boolean;
}

/**
 * Network-friendly video player:
 * - Downloads 0 video bytes on initial page load (shows lightweight WebP poster instead).
 * - Attaches `src` and starts silent looping playback only when nearing the viewport.
 * - Automatically pauses when scrolled out of view to save CPU & mobile battery.
 */
export function LazyVideo({
  src,
  poster,
  className = '',
  ariaLabel,
  ariaHidden,
}: LazyVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true);
      return;
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          if (!prefersReduced) {
            el.play().catch(() => {
              /* autoplay policy fallback: poster remains cleanly visible */
            });
          }
        } else {
          el.pause();
        }
      },
      { rootMargin: '180px 0px', threshold: 0.01 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = videoRef.current;
    if (!shouldLoad || !el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    el.play().catch(() => {});
  }, [shouldLoad]);

  return (
    <video
      ref={videoRef}
      src={shouldLoad ? src : undefined}
      poster={shouldLoad ? poster : undefined}
      muted
      loop
      playsInline
      preload="none"
      aria-label={ariaLabel}
      aria-hidden={ariaHidden}
      className={className}
    />
  );
}
