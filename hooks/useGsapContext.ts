"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

export function useGsapContext(
  func: (ctx: gsap.Context) => void,
  scope?: React.RefObject<HTMLElement | null> | HTMLElement | null,
  deps: React.DependencyList = []
) {
  const ctxRef = useRef<gsap.Context | null>(null);

  useLayoutEffect(() => {
    const scopeEl = scope && "current" in scope ? scope.current : scope;
    const ctx = gsap.context((c) => {
      func(c);
    }, scopeEl || undefined);
    ctxRef.current = ctx;

    return () => {
      ctx.revert();
    };
  }, deps);

  return ctxRef;
}
