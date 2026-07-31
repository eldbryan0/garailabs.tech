"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import Magnet from "@/components/motion/Magnet";

interface ProjectData {
  id: string;
  num: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  link: string;
  badge: string;
  stats: { label: string; value: string }[];
  col1TopImage: string;
  col1BottomImage: string;
  col2TallImage: string;
}

const PROJECTS: ProjectData[] = [
  {
    id: "gaia",
    num: "01",
    title: "GAIA ORGANISM",
    category: "Quantitative ML Trading",
    tagline: "Evidence-Gated Autonomous Market Brain",
    description:
      "A triple-barrier directional outcome specialist model for BTC and Gold. Uses CUSUM-filtered events and conformal prediction gating with strict 30-minute lead-time validation.",
    link: "/gaia",
    badge: "Active Milestone M3",
    stats: [
      { label: "Precision Target", value: ">90%" },
      { label: "Lead-Time Law", value: "\u2265 30 min" },
    ],
    col1TopImage:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85",
    col1BottomImage:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85",
    col2TallImage:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85",
  },
  {
    id: "agrivil",
    num: "02",
    title: "AGRIVIL MARKET",
    category: "Agri-Tech & Logistics",
    tagline: "Fresh Farm Produce Direct to Student Doors",
    description:
      "Direct-to-consumer campus agricultural marketplace connecting local smallholder farms in Ghana with student communities with zero middlemen.",
    link: "/agrivil",
    badge: "Live Marketplace",
    stats: [
      { label: "Farm Partners", value: "45+" },
      { label: "Delivery", value: "< 24 hrs" },
    ],
    col1TopImage:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85",
    col1BottomImage:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85",
    col2TallImage:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85",
  },
  {
    id: "knust-bazaar",
    num: "03",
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
    col1TopImage:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85",
    col1BottomImage:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85",
    col2TallImage:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85",
  },
  {
    id: "studio",
    num: "04",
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
    col1TopImage:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1280&q=80",
    col1BottomImage:
      "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1280&q=80",
    col2TallImage:
      "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&w=1280&q=80",
  },
];

function CardItem({
  project,
  index,
  total,
}: {
  project: ProjectData;
  index: number;
  total: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "start start"],
  });

  const targetScale = 1 - (total - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div
      ref={cardRef}
      className="sticky top-20 md:top-28 mb-12 sm:mb-16 md:mb-20 flex justify-center"
      style={{ top: `calc(5rem + ${index * 24}px)` }}
    >
      <motion.div
        style={{ scale }}
        className="w-full max-w-6xl rounded-[32px] sm:rounded-[44px] md:rounded-[56px] border-2 border-[#D7E2EA]/30 bg-[#0a0a0a] p-6 sm:p-8 md:p-12 text-[#efede3] shadow-2xl overflow-hidden relative"
      >
        {/* Top Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-[#efede3]/10">
          <div className="flex items-baseline gap-6">
            <span className="font-black text-4xl sm:text-6xl md:text-7xl text-[#efede3]/30 tracking-tight">
              {project.num}
            </span>
            <div>
              <div className="flex items-center gap-3 mb-1">
                <span className="px-3 py-1 rounded-full bg-[#efede3]/10 text-[10px] font-mono font-semibold uppercase tracking-widest text-[#efede3]">
                  {project.badge}
                </span>
                <span className="text-xs font-mono text-[#efede3]/50 uppercase tracking-wider">
                  {project.category}
                </span>
              </div>
              <h3 className="hero-heading font-black uppercase text-2xl sm:text-4xl md:text-5xl tracking-tight">
                {project.title}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Magnet padding={60} strength={3}>
              <a
                href={project.link}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] hover:bg-[#D7E2EA]/10 font-medium uppercase tracking-widest text-xs transition-all duration-300 active:scale-95"
              >
                Live Project <ArrowUpRight className="w-4 h-4" />
              </a>
            </Magnet>
          </div>
        </div>

        {/* Middle Stats & Description Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 py-6 items-start">
          <div className="lg:col-span-7 space-y-3">
            <p className="font-serif italic text-lg sm:text-xl text-[#efede3]/80">
              "{project.tagline}"
            </p>
            <p className="text-xs sm:text-sm text-[#efede3]/60 leading-relaxed max-w-2xl">
              {project.description}
            </p>
          </div>
          <div className="lg:col-span-5 flex gap-8 lg:justify-end">
            {project.stats.map((st) => (
              <div key={st.label}>
                <div className="text-xl sm:text-2xl font-bold tracking-tight text-[#efede3]">
                  {st.value}
                </div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-[#efede3]/40 mt-0.5">
                  {st.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Multi-Column Media Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-10 gap-4 pt-4">
          {/* Left Column (40% width) - 2 stacked images */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="h-[140px] sm:h-[180px] md:h-[210px] rounded-[24px] sm:rounded-[36px] overflow-hidden border border-[#efede3]/10">
              <img
                src={project.col1TopImage}
                alt={`${project.title} Preview 1`}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="h-[160px] sm:h-[220px] md:h-[250px] rounded-[24px] sm:rounded-[36px] overflow-hidden border border-[#efede3]/10">
              <img
                src={project.col1BottomImage}
                alt={`${project.title} Preview 2`}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>

          {/* Right Column (60% width) - 1 tall image */}
          <div className="lg:col-span-6 h-[314px] sm:h-[416px] md:h-[476px] rounded-[24px] sm:rounded-[36px] overflow-hidden border border-[#efede3]/10">
            <img
              src={project.col2TallImage}
              alt={`${project.title} Main Preview`}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function ProjectCarousel() {
  return (
    <section
      id="projects"
      className="relative bg-[#0a0a0a] pt-24 sm:pt-32 pb-24 px-5 sm:px-8 -mt-12 rounded-t-[40px] sm:rounded-t-[60px] z-20"
    >
      <div className="max-w-6xl mx-auto mb-16 text-center">
        <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.2em] text-[#efede3]/40 block mb-3">
          Curated Systems &amp; Platforms
        </span>
        <h2 className="hero-heading font-black uppercase text-4xl sm:text-6xl md:text-7xl tracking-tight">
          Projects
        </h2>
        <p className="text-sm sm:text-base text-[#efede3]/60 max-w-xl mx-auto mt-4 leading-relaxed">
          Sticky-stacking showcase of active quantitative engines, community logistics platforms, and open research labs.
        </p>
      </div>

      <div className="relative">
        {PROJECTS.map((project, idx) => (
          <CardItem
            key={project.id}
            project={project}
            index={idx}
            total={PROJECTS.length}
          />
        ))}
      </div>
    </section>
  );
}