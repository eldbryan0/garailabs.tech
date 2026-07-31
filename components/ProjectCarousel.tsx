"use client";

import { useState } from "react";
import { ArrowRight, ArrowLeft, ExternalLink } from "lucide-react";

interface Project {
  id: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  link: string;
  badge: string;
  stats: { label: string; value: string }[];
}

const PROJECTS: Project[] = [
  {
    id: "gaia",
    title: "GAIA ORGANISM",
    category: "Quantitative ML Trading",
    tagline: "Evidence-Gated Autonomous Market Brain",
    description:
      "A triple-barrier directional outcome specialist model for BTC and Gold. Uses CUSUM-filtered events and conformal prediction gating.",
    link: "/gaia",
    badge: "Active Milestone M3",
    stats: [
      { label: "Precision Target", value: ">90%" },
      { label: "Lead-Time Law", value: "\u2265 30 min" },
    ],
  },
  {
    id: "agrivil",
    title: "AGRIVIL MARKET",
    category: "Agri-Tech & Logistics",
    tagline: "Fresh Farm Produce Direct to Student Doors",
    description:
      "Direct-to-consumer campus agricultural marketplace connecting local smallholder farms in Ghana with student communities.",
    link: "/agrivil",
    badge: "Live Marketplace",
    stats: [
      { label: "Farm Partners", value: "45+" },
      { label: "Delivery", value: "< 24 hrs" },
    ],
  },
  {
    id: "knust-bazaar",
    title: "KNUST BAZAAR",
    category: "Campus Micro-Economy",
    tagline: "Student Peer-to-Peer Trading Platform",
    description:
      "A fast, safe campus trading network built for university students to exchange goods, services, and academic tools seamlessly.",
    link: "/knust-bazaar",
    badge: "Active Ecosystem",
    stats: [
      { label: "Student Traders", value: "3,200+" },
      { label: "Safety Rating", value: "99.4%" },
    ],
  },
  {
    id: "studio",
    title: "GAR AI STUDIO",
    category: "Generative & Research",
    tagline: "Living Systems Research Sandbox",
    description:
      "A creative research studio synthesizing generative AI, interactive web canvases, and living mathematical tools.",
    link: "/studio",
    badge: "Research Lab",
    stats: [
      { label: "Open Models", value: "8 Tools" },
      { label: "Community", value: "Open-Access" },
    ],
  },
];

export default function ProjectCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentProject = PROJECTS[activeIndex];

  const navigate = (dir: "next" | "prev") => {
    if (dir === "next") {
      setActiveIndex((prev) => (prev + 1) % PROJECTS.length);
    } else {
      setActiveIndex((prev) => (prev + PROJECTS.length - 1) % PROJECTS.length);
    }
  };

  return (
    <section
      id="work"
      className="relative w-full py-28 md:py-40 px-5 sm:px-8 overflow-hidden bg-[#efede3] text-[#0a0a0a]"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Eyebrow */}
        <div className="flex items-center gap-2.5 mb-8">
          <span className="w-2 h-2 rounded-full bg-[#0a0a0a]" />
          <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.2em] text-[#0a0a0a]">
            Projects Showcase
          </span>
        </div>

        {/* Editorial Spread */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start mb-16">
          {/* Left: Title + Badge + Stats */}
          <div className="space-y-5">
            <span className="inline-block px-3 py-1 rounded-full bg-[#0a0a0a]/8 text-[10px] font-mono font-semibold uppercase tracking-[0.15em] text-[#0a0a0a]">
              {currentProject.badge}
            </span>
            <h2
              className="text-[#0a0a0a] font-semibold leading-[1.05] tracking-tighter"
              style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
            >
              {currentProject.title}
            </h2>
            <p className="font-serif italic text-[#0a0a0a]/70 text-lg">
              {currentProject.tagline}
            </p>

            {/* Stats */}
            <div className="flex gap-8 pt-4">
              {currentProject.stats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0a0a0a]">
                    {stat.value}
                  </div>
                  <div className="text-[10px] uppercase tracking-[0.15em] font-mono text-[#62605b] mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Description + CTA */}
          <div className="flex flex-col justify-between h-full space-y-6 md:pt-2">
            <div>
              <span className="text-[10px] text-[#62605b] uppercase tracking-[0.2em] font-mono block mb-3">
                {currentProject.category}
              </span>
              <p className="text-sm sm:text-base leading-relaxed text-[#3a3a34]">
                {currentProject.description}
              </p>
            </div>
            <a
              href={currentProject.link}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#0a0a0a] text-[#efede3] hover:bg-[#1a1a1a] text-xs font-semibold uppercase tracking-[0.12em] transition-all duration-300 w-fit active:scale-[0.98]"
            >
              Explore System <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Decorative Divider */}
        <div className="divider-line mb-10">
          <span className="dot" />
          <span className="line" />
          <span className="dot" />
        </div>

        {/* Bottom: Selector Row (Guide 3 style) + Navigation */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex flex-wrap gap-2">
            {PROJECTS.map((proj, idx) => (
              <button
                key={proj.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`group flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-300 ${
                  idx === activeIndex
                    ? "bg-[#0a0a0a] text-[#efede3]"
                    : "bg-[#0a0a0a]/5 text-[#0a0a0a]/50 hover:bg-[#0a0a0a]/10 hover:text-[#0a0a0a]"
                }`}
              >
                <span className="text-[10px] font-mono opacity-50">0{idx + 1}</span>
                <span className="text-[10px] font-mono opacity-30">/</span>
                <span className="text-xs font-semibold">{proj.title}</span>
                <ArrowRight className={`w-3.5 h-3.5 transition-all duration-200 ${
                  idx === activeIndex ? "opacity-80" : "opacity-0 group-hover:opacity-40 group-hover:translate-x-0.5"
                }`} />
              </button>
            ))}
          </div>

          {/* Nav Arrows */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate("prev")}
              aria-label="Previous project"
              className="w-11 h-11 rounded-full border border-[#0a0a0a]/15 bg-transparent text-[#0a0a0a] hover:bg-[#0a0a0a] hover:text-[#efede3] flex items-center justify-center transition-all duration-300"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <span className="text-[10px] font-mono text-[#0a0a0a]/40 px-1 tabular-nums">
              {activeIndex + 1} / {PROJECTS.length}
            </span>
            <button
              type="button"
              onClick={() => navigate("next")}
              aria-label="Next project"
              className="w-11 h-11 rounded-full border border-[#0a0a0a]/15 bg-transparent text-[#0a0a0a] hover:bg-[#0a0a0a] hover:text-[#efede3] flex items-center justify-center transition-all duration-300"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}