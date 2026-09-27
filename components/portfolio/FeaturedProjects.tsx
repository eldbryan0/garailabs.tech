"use client";

import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Code2, Layers, Cpu, Compass } from "lucide-react";
import Magnet from "@/components/motion/Magnet";

interface ProjectItem {
  id: string;
  num: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  tech: string[];
  metrics: { label: string; value: string }[];
  image: string;
  codeSnippet: string;
}

const PROJECTS: ProjectItem[] = [
  {
    id: "spatial-canvas",
    num: "01",
    title: "SPATIAL CANVAS OS",
    category: "Spatial UI & WebXR Windowing",
    tagline: "Fluid Glassmorphism & Depth Architecture for the Modern Browser",
    description:
      "A complete spatial windowing engine implementing Apple visionOS design principles directly in WebGL and React. Features multi-layered frosted glass refraction, z-depth positioning, and gaze-like cursor tracking.",
    tech: ["Next.js 15", "Three.js / WebGL", "TailwindCSS", "Framer Motion"],
    metrics: [
      { label: "Render Frame Budget", value: "< 14.2ms" },
      { label: "Glass Dispersion", value: "Chromatic 4K" },
      { label: "Physics Frequency", value: "90Hz Sub-Frame" },
    ],
    image: "/showcase/project-spatial.jpg",
    codeSnippet: `// Spatial windowing depth pipeline
const useSpatialZIndex = (depth: number) => {
  return useTransform(scrollYProgress, [0, 1], [depth, depth * 1.85]);
};`,
  },
  {
    id: "kinetics-ui",
    num: "02",
    title: "KINETICS DESIGN SYSTEM",
    category: "Physics Interaction Engine",
    tagline: "Tactile Spring Damping & Ergonomic Micro-Interactions",
    description:
      "A boutique component system built from first principles with zero external UI bloat. Employs Verlet mass-spring simulation curves, directional momentum swipe sheets, and natural magnetic hover fields.",
    tech: ["TypeScript", "GSAP ScrollTrigger", "CSS Houdini", "Vanilla Motion"],
    metrics: [
      { label: "Spring Stiffness", value: "400 N/m" },
      { label: "Damping Ratio", value: "28 Ns/m" },
      { label: "Bundle Impact", value: "4.8 KB Gzip" },
    ],
    image: "/showcase/m4-drl-closeup.jpg",
    codeSnippet: `// Spring momentum state solver
const solveMomentum = (vel: number, delta: number) => {
  return vel * Math.exp(-DAMPING * delta);
};`,
  },
  {
    id: "veloce-studio",
    num: "03",
    title: "VELOCE CHOREOGRAPHY",
    category: "Creative AI & Video Sequencing",
    tagline: "High-Speed Timeline Scrubbing & Automotive Cinematics",
    description:
      "An experimental browser suite combining AI frame interpolation with interactive multi-angle camera scrubbing. Designed for luxury automotive and high-end hardware showcase reels.",
    tech: ["Canvas 2D Engine", "Web Workers", "AV1 Hardware Decode", "GLSL Shaders"],
    metrics: [
      { label: "Frame Scrub Latency", value: "< 8ms" },
      { label: "Resolution", value: "UltraHD 60fps" },
      { label: "Memory Overhead", value: "Zero Memory Leak" },
    ],
    image: "/showcase/m4-side-snow.jpg",
    codeSnippet: `// Real-time canvas frame interpolator
ctx.drawImage(frames[activeIdx], 0, 0, width, height);`,
  },
];

export default function FeaturedProjects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeTabs, setActiveTabs] = useState<Record<string, "preview" | "code">>({
    "spatial-canvas": "preview",
    "kinetics-ui": "preview",
    "veloce-studio": "preview",
  });

  return (
    <section
      id="featured-projects"
      ref={containerRef}
      className="relative w-full bg-[#FAFAFA] text-[#0a0a0a] py-24 px-6 md:px-12 lg:px-16"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-black/[0.08] gap-6">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-black/50 block mb-2">
              02 / ACT II &middot; SELECTED WORK
            </span>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-[-0.03em] text-[#0a0a0a]">
              Featured Builds.
            </h2>
          </div>

          <p className="text-sm sm:text-base font-light text-black/60 max-w-md leading-relaxed">
            Production frontend architectures, interactive motion systems, and experimental
            software crafted with AI and high-performance web standards.
          </p>
        </div>

        {/* Projects Stacking Container */}
        <div className="flex flex-col gap-16 md:gap-24">
          {PROJECTS.map((proj, idx) => (
            <div
              key={proj.id}
              className="sticky top-28 w-full bg-white rounded-3xl border border-black/[0.08] shadow-[0_12px_40px_rgba(0,0,0,0.04)] overflow-hidden transition-all duration-300"
              style={{ zIndex: 10 + idx }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                {/* Left Col: Project Info */}
                <div className="lg:col-span-5 p-8 sm:p-10 md:p-12 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-black/[0.06]">
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-6">
                      <span className="font-mono text-sm font-bold text-black/40">
                        {proj.num} &mdash; 03
                      </span>
                      <span className="px-3 py-1 rounded-full bg-black/5 text-[11px] font-semibold tracking-wider uppercase text-black/70">
                        {proj.category}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-[#0a0a0a] mb-3">
                      {proj.title}
                    </h3>

                    <p className="text-sm font-medium text-black/80 mb-4 leading-snug">
                      {proj.tagline}
                    </p>

                    <p className="text-sm font-light text-black/60 leading-relaxed mb-8">
                      {proj.description}
                    </p>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-2 mb-8">
                      {proj.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-md bg-neutral-100 text-[11px] font-mono text-black/70 font-medium"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Metrics Row */}
                  <div className="pt-6 border-t border-black/[0.06] grid grid-cols-3 gap-4">
                    {proj.metrics.map((m) => (
                      <div key={m.label}>
                        <div className="font-bold text-sm text-[#0a0a0a] tracking-tight">
                          {m.value}
                        </div>
                        <div className="text-[10px] uppercase tracking-wider text-black/40 font-medium">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Col: Interactive Visual Mockup / Code Toggle */}
                <div className="lg:col-span-7 bg-[#f6f6f4] p-6 sm:p-8 flex flex-col justify-between relative min-h-[380px] lg:min-h-[500px]">
                  {/* Visual Frame Controls */}
                  <div className="flex items-center justify-between mb-4 z-10">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-black/20" />
                      <span className="w-2.5 h-2.5 rounded-full bg-black/20" />
                      <span className="w-2.5 h-2.5 rounded-full bg-black/20" />
                      <span className="ml-2 text-xs font-mono text-black/40">
                        build/{proj.id}.viewport
                      </span>
                    </div>

                    <div className="flex items-center gap-1 bg-white/80 backdrop-blur rounded-lg p-1 border border-black/10">
                      <button
                        onClick={() =>
                          setActiveTabs({ ...activeTabs, [proj.id]: "preview" })
                        }
                        className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors ${
                          activeTabs[proj.id] === "preview"
                            ? "bg-black text-white shadow-xs"
                            : "text-black/60 hover:text-black"
                        }`}
                      >
                        Visual
                      </button>
                      <button
                        onClick={() =>
                          setActiveTabs({ ...activeTabs, [proj.id]: "code" })
                        }
                        className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors ${
                          activeTabs[proj.id] === "code"
                            ? "bg-black text-white shadow-xs"
                            : "text-black/60 hover:text-black"
                        }`}
                      >
                        Source
                      </button>
                    </div>
                  </div>

                  {/* Visual Content */}
                  <div className="flex-grow flex items-center justify-center relative overflow-hidden rounded-2xl border border-black/[0.06] bg-white shadow-xs group">
                    {activeTabs[proj.id] === "preview" ? (
                      <div className="w-full h-full relative overflow-hidden">
                        <img
                          src={proj.image}
                          alt={proj.title}
                          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                          <span className="text-white text-xs font-medium tracking-wide flex items-center gap-1.5">
                            Inspect Architecture <ArrowUpRight className="w-4 h-4" />
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="w-full h-full bg-[#0a0a0a] text-white p-6 font-mono text-xs overflow-auto">
                        <pre className="text-emerald-400">
                          <code>{proj.codeSnippet}</code>
                        </pre>
                        <p className="mt-4 text-white/40 text-[11px]">
                          // Production unit tested · Clean architecture &middot; Zero fluff
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
