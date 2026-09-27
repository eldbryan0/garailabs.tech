"use client";

import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ArrowRight, Mail } from "lucide-react";

export default function WandorSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Soft line-by-line philosophy reveal (scrubbed)
      gsap.from("[data-philosophy-line]", {
        opacity: 0.15,
        y: 18,
        stagger: 0.08,
        scrollTrigger: {
          trigger: "[data-philosophy]",
          start: "top 75%",
          end: "center 45%",
          scrub: 0.6,
        },
      });

      // Top intro reveal
      gsap.from("[data-about-intro]", {
        opacity: 0,
        y: 24,
        duration: 0.75,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative w-full bg-[#efede3] text-[#0a0a0a] py-24 md:py-36 px-5 sm:px-8 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto space-y-16">
        {/* Top Area -- centered intro */}
        <div data-about-intro className="max-w-2xl mx-auto text-center space-y-6">
          <p className="text-[#62605b] text-base md:text-lg leading-relaxed">
            We craft tools that move with your rhythm, not over it. Designed for
            ease, presence, and flow.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="mailto:garailabs@gmail.com"
              className="inline-flex items-center gap-3 bg-[#0a0a0a] text-[#efede3] rounded-full pl-1.5 pr-5 py-1.5 text-xs font-semibold uppercase tracking-wide hover:bg-[#1a1a1a] transition-all duration-300 group"
            >
              <span className="w-8 h-8 rounded-full bg-[#efede3] flex items-center justify-center">
                <Mail className="w-4 h-4 text-[#0a0a0a]" />
              </span>
              Say hello
            </a>
            <a
              href="/#capabilities"
              className="inline-flex items-center gap-3 bg-[#0a0a0a]/10 text-[#0a0a0a] rounded-full pl-1.5 pr-5 py-1.5 text-xs font-semibold uppercase tracking-wide hover:bg-[#0a0a0a]/15 transition-all duration-300 group"
            >
              <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                <ArrowRight className="w-4 h-4 text-[#0a0a0a]" />
              </span>
              Learn more
            </a>
          </div>
        </div>

        {/* Decorative Divider */}
        <div className="divider-line max-w-4xl mx-auto">
          <span className="dot" />
          <span className="line" />
          <span className="dot" />
        </div>

        {/* Bottom Area -- editorial split / research philosophy text */}
        <div data-philosophy className="max-w-5xl mx-auto flex flex-col md:flex-row gap-10 md:gap-16 items-start">
          {/* Left: Logo + Label */}
          <div className="flex-shrink-0 flex flex-col items-center md:items-start gap-3 md:pt-2">
            <div className="w-10 h-10 rounded-xl bg-[#0a0a0a] flex items-center justify-center p-2">
              <img src="/gar-logo.png" alt="Gar AI Labs emblem insignia" className="w-full h-full object-contain filter invert" />
            </div>
            <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#62605b] leading-tight text-center md:text-left">
              Research
              <br />
              Philosophy
            </span>
          </div>

          {/* Right: Large editorial text with line reveals */}
          <div>
            <p
              className="text-[#0a0a0a] font-normal leading-[1.3] tracking-tight space-y-2"
              style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.5rem)" }}
            >
              <span data-philosophy-line className="block">
                We build AI tools and autonomous systems. But, most importantly,
              </span>
              <span data-philosophy-line className="block">
                we help you see what intelligent productivity looks like when
              </span>
              <span data-philosophy-line className="block">
                software moves with you, not over you. We create systems that
              </span>
              <span data-philosophy-line className="block">
                carry the cognitive weight, so you can attend to what truly counts.
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
