"use client";

import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ArrowRight } from "lucide-react";

const SOCIAL = {
  linkedin: "https://www.linkedin.com/in/ewoke-lenny-bryan",
  github: "https://github.com/dbryan-tech",
  x: "https://x.com/el_dbryan",
  email: "mailto:garailabs@gmail.com",
};

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-contact-content]", {
        opacity: 0,
        y: 36,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative w-full pt-10 md:pt-14 pb-24 md:pb-32 px-5 sm:px-8 bg-[#efede3] text-[#0a0a0a]"
    >
      <div className="max-w-4xl mx-auto space-y-10 sm:space-y-12">
        {/* Decorative Divider */}
        <div className="divider-line">
          <span className="dot" />
          <span className="line" />
          <span className="dot" />
        </div>

        {/* Content */}
        <div data-contact-content className="text-center space-y-8">
          <div className="w-12 h-12 rounded-2xl bg-[#0a0a0a] mx-auto flex items-center justify-center p-2.5 shadow-sm">
            <img src="/gar-logo.png" alt="Gar AI Labs" className="w-full h-full object-contain filter invert" />
          </div>

          <h2
            className="font-serif text-[#0a0a0a] leading-[1.1] tracking-tight"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
          >
            Let&apos;s build <em className="not-italic font-serif italic">something</em>
          </h2>
          <p className="text-sm sm:text-base text-[#62605b] max-w-md mx-auto leading-relaxed">
            Have a project idea or research question? We&apos;d love to hear from you.
          </p>

          {/* Email CTA */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-2">
            <a
              href={SOCIAL.email}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#0a0a0a] text-[#efede3] font-semibold tracking-wide hover:bg-[#1a1a1a] transition-all duration-300 group active:scale-[0.98] shadow-md"
            >
              garailabs@gmail.com
              <ArrowRight className="w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
            </a>
          </div>

          {/* Social Logo Buttons Row */}
          <div className="flex justify-center items-center gap-4 pt-4">
            <a
              href={SOCIAL.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className="w-11 h-11 rounded-full bg-[#0a0a0a]/5 hover:bg-[#0a0a0a] text-[#0a0a0a] hover:text-[#efede3] flex items-center justify-center transition-all duration-300 border border-[#0a0a0a]/10 hover:border-transparent hover:scale-105"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
              </svg>
            </a>

            <a
              href={SOCIAL.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="w-11 h-11 rounded-full bg-[#0a0a0a]/5 hover:bg-[#0a0a0a] text-[#0a0a0a] hover:text-[#efede3] flex items-center justify-center transition-all duration-300 border border-[#0a0a0a]/10 hover:border-transparent hover:scale-105"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
              </svg>
            </a>

            <a
              href={SOCIAL.x}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X / Twitter"
              title="X / Twitter"
              className="w-11 h-11 rounded-full bg-[#0a0a0a]/5 hover:bg-[#0a0a0a] text-[#0a0a0a] hover:text-[#efede3] flex items-center justify-center transition-all duration-300 border border-[#0a0a0a]/10 hover:border-transparent hover:scale-105"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}