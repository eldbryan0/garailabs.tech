"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import FadeIn from "@/components/motion/FadeIn";
import Magnet from "@/components/motion/Magnet";
import { ArrowUpRight } from "lucide-react";

const SOCIAL = {
  linkedin: "https://www.linkedin.com/in/ewoke-lenny-bryan",
  github: "https://github.com/dbryan-tech",
  x: "https://x.com/el_dbryan",
};

const PRINCIPLES = [
  {
    num: "01",
    title: "Empirical Rigor",
    tagline: "Walk-forward validation & conformal proof",
    desc: "No speculative algorithms. Every directional model is gated with strict precision bounds and verifiable out-of-sample lead time.",
  },
  {
    num: "02",
    title: "Grounded Utility",
    tagline: "Infrastructure built for real communities",
    desc: "From campus logistics in Ghana to decentralized peer exchanges, intelligence is evaluated by the tangible friction it removes.",
  },
  {
    num: "03",
    title: "Open Research",
    tagline: "Transparent architectures & public notebooks",
    desc: "Democratizing high-performance engineering through documented research, public benchmarks, and reproducible tooling.",
  },
];

export default function FounderSection() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const rotateBadge = useTransform(scrollYProgress, [0, 1], [0, 360]);

  return (
    <section
      ref={containerRef}
      id="lab"
      className="relative w-full pt-8 md:pt-12 pb-12 md:pb-16 px-5 sm:px-8 bg-[#efede3] text-[#0a0a0a] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto space-y-10 sm:space-y-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-[#0a0a0a]/15 pb-6">
          <FadeIn delay={0} y={20}>
            <h2
              className="font-serif font-normal text-[#0a0a0a] leading-[1.05] tracking-tight"
              style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)" }}
            >
              Building with <span className="italic font-serif">conviction</span> &amp; rigor.
            </h2>
          </FadeIn>

          <FadeIn delay={0.1} y={20}>
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold uppercase tracking-wide text-[#0a0a0a] hidden sm:block">
                Ewoke Lenny Bryan
              </span>
              <div className="w-8 h-8 rounded-full bg-[#0a0a0a] flex items-center justify-center p-2 shadow-sm">
                <img src="/gar-logo.png" alt="Gar AI Labs" className="w-full h-full object-contain filter invert" />
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Main Grid: Left Portrait & Bio | Right Story & Principles */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* Left Column: Framed Circular Portrait with Multi-Ring Accents */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6">
            <FadeIn delay={0.15} y={30} className="relative group">
              {/* Outer Decorative Concentric Rings */}
              <div className="relative p-3 sm:p-4 rounded-full">
                {/* Orbital Rotating Ambient Ring */}
                <motion.div
                  style={{ rotate: rotateBadge }}
                  className="absolute inset-0 rounded-full border border-dashed border-[#0a0a0a]/20 pointer-events-none"
                />

                {/* Second Etched Ring */}
                <div className="absolute inset-1.5 sm:inset-2 rounded-full border border-[#0a0a0a]/10 pointer-events-none" />

                {/* Circular Framed Photo Container */}
                <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-full overflow-hidden shadow-2xl ring-1 ring-[#0a0a0a]/20 ring-offset-4 ring-offset-[#efede3] bg-[#0a0a0a]">
                  <Image
                    src="/founder.jpg"
                    alt="Ewoke Lenny Bryan — Founder of Gar AI Labs"
                    fill
                    sizes="(max-width: 640px) 256px, (max-width: 768px) 288px, 320px"
                    className="object-cover object-top filter grayscale contrast-105 brightness-95 transition-all duration-700 ease-out group-hover:scale-105 group-hover:brightness-100"
                    priority
                  />
                  {/* Subtle Vignette Overlay */}
                  <div className="absolute inset-0 bg-radial from-transparent via-transparent to-[#0a0a0a]/25 pointer-events-none" />
                </div>
              </div>
            </FadeIn>

            {/* Profile Info & Direct Social Links */}
            <FadeIn delay={0.25} y={20} className="space-y-3 w-full max-w-sm">
              <div className="space-y-1">
                <h3 className="text-xl font-bold tracking-tight text-[#0a0a0a]">
                  Ewoke Lenny Bryan
                </h3>
                <p className="text-sm text-[#0a0a0a]/80 leading-relaxed font-normal">
                  Based in Ghana &middot; Building high-assurance predictive machines, community market networks, and open tools.
                </p>
              </div>

              {/* Social Connect Buttons */}
              <div className="flex items-center justify-center lg:justify-start gap-3 pt-2">
                <Magnet padding={40} strength={2}>
                  <a
                    href={SOCIAL.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub Profile"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0a0a0a]/5 hover:bg-[#0a0a0a] text-[#0a0a0a] hover:text-[#efede3] text-xs font-semibold tracking-wide transition-all duration-300 border border-[#0a0a0a]/10 hover:border-transparent group"
                  >
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                    </svg>
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3 h-3 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
                  </a>
                </Magnet>

                <Magnet padding={40} strength={2}>
                  <a
                    href={SOCIAL.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn Profile"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0a0a0a]/5 hover:bg-[#0a0a0a] text-[#0a0a0a] hover:text-[#efede3] text-xs font-semibold tracking-wide transition-all duration-300 border border-[#0a0a0a]/10 hover:border-transparent group"
                  >
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
                    </svg>
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-3 h-3 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
                  </a>
                </Magnet>

                <Magnet padding={40} strength={2}>
                  <a
                    href={SOCIAL.x}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="X Profile"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0a0a0a]/5 hover:bg-[#0a0a0a] text-[#0a0a0a] hover:text-[#efede3] text-xs font-semibold tracking-wide transition-all duration-300 border border-[#0a0a0a]/10 hover:border-transparent group"
                  >
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                    <span>X</span>
                    <ArrowUpRight className="w-3 h-3 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
                  </a>
                </Magnet>
              </div>
            </FadeIn>
          </div>

          {/* Right Column: Editorial Narrative & Principles directly on background */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Editorial Statement */}
            <FadeIn delay={0.2} y={30} className="space-y-4">
              <blockquote
                className="font-serif text-[#0a0a0a] leading-[1.3] tracking-tight font-normal"
                style={{ fontSize: "clamp(1.4rem, 2.8vw, 2.25rem)" }}
              >
                &ldquo;We don&apos;t build technology to replace human intuition. We engineer systems that shoulder the computational weight so real ambition can move forward.&rdquo;
              </blockquote>

              <div className="space-y-3 text-sm sm:text-base text-[#4a4844] font-normal leading-relaxed">
                <p>
                  As a student builder and systems researcher, my work stems from a simple premise: advanced artificial intelligence must be grounded in mathematical truth and direct community impact.
                </p>
                <p>
                  At Gar AI Labs, this manifests across the entire spectrum &mdash; from designing non-ergodic quantitative signal architectures like <strong className="text-[#0a0a0a] font-semibold">GAIA</strong> to deploying zero-middleman agricultural distribution platforms like <strong className="text-[#0a0a0a] font-semibold">Agrivil</strong> and decentralized campus trading networks like <strong className="text-[#0a0a0a] font-semibold">KNUST Bazaar</strong>.
                </p>
              </div>
            </FadeIn>

            {/* Principles (Sitting directly on background) */}
            <div className="space-y-5 pt-2">
              {PRINCIPLES.map((item, idx) => (
                <FadeIn key={item.num} delay={0.25 + idx * 0.07} y={15}>
                  <div className="space-y-1 pb-4 border-b border-[#0a0a0a]/10 last:border-none last:pb-0">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono font-bold text-[#0a0a0a]">
                        {item.num}
                      </span>
                      <h4 className="text-sm font-bold text-[#0a0a0a] uppercase tracking-wider">
                        {item.title}
                      </h4>
                    </div>
                    <p className="text-xs font-semibold text-[#0a0a0a]/80">
                      {item.tagline}
                    </p>
                    <p className="text-sm text-[#4a4844] leading-relaxed font-normal">
                      {item.desc}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>

            {/* Signature Area */}
            <FadeIn delay={0.45} y={15} className="pt-4 flex items-center justify-between border-t border-[#0a0a0a]/10">
              <div>
                <span className="font-serif italic text-2xl sm:text-3xl text-[#0a0a0a] tracking-tight block">
                  Ewoke Lenny Bryan
                </span>
                <p className="text-xs text-[#0a0a0a]/70 font-medium pt-0.5">
                  Gar AI Labs &middot; Kumasi, Ghana
                </p>
              </div>
            </FadeIn>

          </div>
        </div>
      </div>
    </section>
  );
}
