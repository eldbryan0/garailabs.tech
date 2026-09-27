"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import FadeIn from "@/components/motion/FadeIn";

interface CaseStudy {
  id: string;
  num: string;
  category: string;
  title: string;
  subtitle: string;
  context: string;
  metricValue: string;
  metricLabel: string;
  problem: string;
  solution?: string;
  methodology: string;
  outcomes: string[];
  techStack: string[];
  link: string;
}

const CASE_STUDIES: CaseStudy[] = [
  {
    id: "gaia",
    num: "01",
    category: "Quantitative ML Trading",
    title: "GAIA Organism",
    subtitle: "Evidence-gated market microstructure & conformal prediction gating",
    context: "Internal Quantitative Architecture",
    metricValue: ">90%",
    metricLabel: "Signal precision threshold with \u2265 30-min lead time",
    problem:
      "Financial time-series data contains overwhelming tick noise, regime shifts, and overlap leakage that cause standard predictive models to decay rapidly in live production.",
    methodology:
      "Constructed an evidence-gated autonomous organism utilizing CUSUM event-driven sampling to filter noise, purged and embargoed walk-forward validation, and Quarter-Kelly capital allocation.",
    outcomes: [
      "Signals published \u2265 30 minutes ahead of structural volatility shifts",
      "Purged cross-validation prevents temporal lookahead contamination",
      "Memory-pinned ROCm inference on AMD MI300X accelerators (<15ms)",
    ],
    techStack: ["PyTorch", "ROCm", "AMD MI300X", "CUSUM Filtering", "Conformal Prediction"],
    link: "/gaia",
  },
  {
    id: "agrivil",
    num: "02",
    category: "Agri-Tech Logistics",
    title: "AgriVil Market",
    subtitle: "Zero-middleman campus agricultural distribution network",
    context: "Campus Communities & Smallholder Cooperatives",
    metricValue: "< 24h",
    metricLabel: "Harvest-to-doorstep delivery across 45+ partner farms",
    problem:
      "Campus student populations in Ghana face inflated food prices and multi-day transit delays from intermediary brokers, while regional smallholder farmers capture minimal yield value.",
    solution:
      "Engineered a digital farm marketplace aggregating daily harvest yields from 45+ local farms with mobile pooled ordering and residence hall distribution.",
    methodology:
      "Direct aggregation of regional harvest schedules, pooled batch fulfillment by campus residence halls, and transparent same-day digital farmer payouts.",
    outcomes: [
      "25% to 35% average food bill savings for university campus residents",
      "Direct partnerships with 45+ smallholder farms across Ghana",
      "Sub-24 hour fulfillment from morning harvest to student residence",
    ],
    techStack: ["React", "TypeScript", "Node.js", "Geolocation API", "Mobile Web"],
    link: "/agrivil",
  },
  {
    id: "knust-bazaar",
    num: "03",
    category: "Campus Micro-Economy",
    title: "KNUST Bazaar",
    subtitle: "Verified student peer-to-peer commerce & equipment exchange",
    context: "University Student Ecosystem",
    metricValue: "99.4%",
    metricLabel: "Verified trade trust score across 3,200+ active student traders",
    problem:
      "Informal student trading across unmoderated chat groups suffered from impersonation risks, unverified counterparties, and payment fraud.",
    methodology:
      "Built an institutional-verified student exchange network with campus identity validation, trust ratings, and verified physical meetup zones.",
    outcomes: [
      "Over 3,200 verified student traders active in the campus network",
      "Average transaction meetup completed in under 15 minutes",
      "Zero fraud incidents across verified student exchange channels",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "WebSockets", "Auth API"],
    link: "/knust-bazaar",
  },
];

export default function CaseStudiesSection() {
  const [activeTab, setActiveTab] = useState<string>("gaia");
  const current = CASE_STUDIES.find((s) => s.id === activeTab) || CASE_STUDIES[0];

  return (
    <section
      id="case-studies"
      className="relative w-full bg-[#efede3] text-[#0a0a0a] py-24 md:py-36 px-5 sm:px-8 border-t border-[#0a0a0a]/10"
    >
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#0a0a0a]/15 pb-8">
          <FadeIn delay={0} y={20}>
            <div className="space-y-2">
              <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-[#62605b]">
                Evidence &amp; Deployment
              </span>
              <h2
                className="font-serif font-normal text-[#0a0a0a] leading-[1.05] tracking-tight"
                style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)" }}
              >
                Case Studies &amp; <span className="italic font-serif">Outcomes</span>
              </h2>
            </div>
          </FadeIn>

          {/* Minimalist Text Navigation */}
          <div className="flex items-center gap-6 text-xs font-mono font-semibold uppercase tracking-wider">
            {CASE_STUDIES.map((study) => {
              const isActive = study.id === activeTab;
              return (
                <button
                  key={study.id}
                  type="button"
                  onClick={() => setActiveTab(study.id)}
                  className={`relative py-1 cursor-pointer transition-colors duration-200 ${
                    isActive ? "text-[#0a0a0a]" : "text-[#62605b] hover:text-[#0a0a0a]"
                  }`}
                >
                  <span>{study.category}</span>
                  {isActive && (
                    <span className="absolute left-0 bottom-0 w-full h-[1.5px] bg-[#0a0a0a]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Case Study Presentation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: Narrative & Methodology */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono font-bold text-[#0a0a0a]">
                  {current.num}
                </span>
                <span className="text-xs font-mono uppercase tracking-widest text-[#62605b]">
                  {current.context}
                </span>
              </div>
              <h3 className="text-2xl sm:text-4xl font-serif font-bold text-[#0a0a0a] tracking-tight">
                {current.title}
              </h3>
              <p className="text-sm sm:text-base text-[#4a4844] font-medium leading-relaxed">
                {current.subtitle}
              </p>
            </div>

            <div className="space-y-6 pt-2 text-sm text-[#4a4844] leading-relaxed">
              <div className="space-y-2">
                <h4 className="text-[11px] font-mono font-bold uppercase tracking-[0.15em] text-[#0a0a0a]">
                  The Challenge
                </h4>
                <p>{current.problem}</p>
              </div>

              <div className="space-y-2">
                <h4 className="text-[11px] font-mono font-bold uppercase tracking-[0.15em] text-[#0a0a0a]">
                  Architecture &amp; Methodology
                </h4>
                <p>{current.methodology}</p>
              </div>
            </div>

            {/* Tech Stack List */}
            <div className="space-y-2 pt-4 border-t border-[#0a0a0a]/10">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#62605b]">
                Infrastructure &amp; Stack
              </span>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-mono text-[#0a0a0a]">
                {current.techStack.map((tech) => (
                  <span key={tech} className="after:content-['/'] after:ml-4 after:text-[#0a0a0a]/20 last:after:content-none">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Key Metric & Validated Outcomes */}
          <div className="lg:col-span-5 space-y-8 lg:border-l lg:border-[#0a0a0a]/10 lg:pl-12">
            {/* Primary Stat Display */}
            <div className="space-y-2">
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#62605b]">
                Key Metric
              </span>
              <div className="text-4xl sm:text-6xl font-bold tracking-tight text-[#0a0a0a]">
                {current.metricValue}
              </div>
              <p className="text-xs text-[#62605b] font-mono leading-relaxed">
                {current.metricLabel}
              </p>
            </div>

            {/* Validated Deliverables */}
            <div className="space-y-4 pt-4 border-t border-[#0a0a0a]/10">
              <span className="text-[11px] font-mono font-bold uppercase tracking-[0.15em] text-[#0a0a0a]">
                Validated Deliverables
              </span>
              <ul className="space-y-3 text-xs sm:text-sm text-[#4a4844] leading-relaxed">
                {current.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0a0a0a] shrink-0 mt-2" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct Project Link */}
            <div className="pt-4">
              <Link
                href={current.link}
                className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#0a0a0a] hover:opacity-70 transition-opacity"
              >
                <span>Read Full Case Study</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
