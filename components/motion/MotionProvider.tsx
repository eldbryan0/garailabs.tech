"use client";

import { useEffect, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function MotionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Do not enable smooth scrolling on mobile devices or reduced motion
    const isMobile = window.innerWidth < 900;
    if (reducedMotion || isMobile) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      wheelMultiplier: 0.85,
      touchMultiplier: 1,
    });

    const update = (time: number) => {
      lenis.raf(time * 1000);
    };

    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    ScrollTrigger.refresh();

    // Cursor glow tracker
    let rafId: number;
    const handlePointerMove = (e: PointerEvent) => {
      rafId = requestAnimationFrame(() => {
        document.documentElement.style.setProperty("--pointer-x", `${e.clientX}px`);
        document.documentElement.style.setProperty("--pointer-y", `${e.clientY}px`);
      });
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      cancelAnimationFrame(rafId);
      gsap.ticker.remove(update);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="site-shell relative min-h-screen">
      {children}
    </div>
  );
}
