"use client";

import { useState, useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import {
  ChevronDown,
  ChevronRight,
  TrendingDown,
  TrendingUp,
  X,
} from "lucide-react";

interface GaugeProps {
  value: number;
  color?: string;
  showLabels?: boolean;
  min?: string;
  max?: string;
}

function Gauge({
  value,
  color = "#0a0a0a",
  showLabels = false,
  min = "389K",
  max = "425K",
}: GaugeProps) {
  const totalTicks = 40;
  const activeTicks = Math.round((value / 100) * totalTicks);
  const ticks = Array.from({ length: totalTicks });

  return (
    <div className="flex flex-col items-center my-2">
      <svg viewBox="0 0 200 120" className="w-full max-w-[220px]">
        {ticks.map((_, i) => {
          const angle = Math.PI + (i / (totalTicks - 1)) * Math.PI;
          const rOuter = 80;
          const rInner = 68;
          const cx = 100;
          const cy = 100;
          const x1 = cx + rInner * Math.cos(angle);
          const y1 = cy + rInner * Math.sin(angle);
          const x2 = cx + rOuter * Math.cos(angle);
          const y2 = cy + rOuter * Math.sin(angle);
          const isActive = i < activeTicks;
          return (
            <line
              key={i}
              x1={x1} y1={y1} x2={x2} y2={y2}
              stroke={isActive ? color : "rgba(10, 10, 10, 0.12)"}
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          );
        })}
        <text x="100" y="98" textAnchor="middle" className="text-xl font-bold fill-[#0a0a0a]">
          {value}%
        </text>
      </svg>
      {showLabels && (
        <div className="flex justify-between w-full max-w-[200px] text-[10px] font-mono text-[#62605b] mt-1">
          <span>{min}</span>
          <span>{max}</span>
        </div>
      )}
    </div>
  );
}

export default function BoomerangPanel() {
  const [activeTabCard1, setActiveTabCard1] = useState<"impressions" | "clicks">("impressions");
  const [activeTabCard3, setActiveTabCard3] = useState<"starts" | "clicks">("starts");
  const [period, setPeriod] = useState("This month");
  const [comparePeriod, setComparePeriod] = useState("Month-to-date (MTD)");
  const [targetMonth, setTargetMonth] = useState("10");
  const [targetYear, setTargetYear] = useState("100");
  const [saved, setSaved] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-boomerang-head]", {
        opacity: 0,
        y: 36,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });

      gsap.from("[data-boomerang-tray]", {
        opacity: 0,
        scale: 0.96,
        y: 40,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "[data-boomerang-tray]",
          start: "top 85%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <section
      ref={sectionRef}
      id="convix-section"
      data-boomerang
      className="relative w-full pt-20 pb-28 md:pt-12 md:pb-36 px-4 sm:px-6 overflow-hidden bg-[#efede3] text-[#0a0a0a] rounded-t-[28px] -mt-7 z-10 grain-overlay"
    >
      {/* Foreground Content */}
      <div className="relative z-10 max-w-5xl mx-auto space-y-14">
        {/* Header Section */}
        <div data-boomerang-head className="flex flex-col items-center text-center space-y-5 max-w-3xl mx-auto px-4 pt-8">
          <span className="inline-flex items-center gap-2.5 liquid-glass rounded-full px-4 py-1.5 text-[11px] font-mono font-semibold text-[#0a0a0a] tracking-[0.12em] uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0a0a0a]" />
            Gar AI Labs Software
          </span>

          <h2
            className="text-[#0a0a0a] font-normal leading-[1.08] tracking-tight"
            style={{ fontSize: "clamp(2rem, 6vw, 4rem)" }}
          >
            Shaping{" "}
            <span className="font-serif italic">Systems</span>
            <br /> of tomorrow
          </h2>

          <p className="text-sm sm:text-base text-[#62605b] max-w-lg mx-auto leading-relaxed">
            The All-In-One AI Software Powering the Future of Living Research
            &amp; Autonomous Microstructure Models.
          </p>

          <button
            type="button"
            className="inline-flex items-center gap-3 bg-[#0a0a0a] text-[#efede3] rounded-full pl-6 pr-2 py-2.5 text-xs font-semibold hover:bg-[#1a1a1a] transition-all duration-300 group cursor-pointer active:scale-[0.98]"
          >
            Get Started
            <span className="w-7 h-7 rounded-full bg-[#efede3]/10 flex items-center justify-center group-hover:bg-[#efede3]/15 transition-colors">
              <ChevronRight className="w-4 h-4 text-[#efede3]" />
            </span>
          </button>
        </div>

        {/* Dashboard Preview Tray */}
        <div data-boomerang-tray className="liquid-glass rounded-3xl p-4 sm:p-6 max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

            {/* Card 1 -- Clicks & Precision Gauge */}
            <div className="bg-white/80 rounded-2xl p-5 flex flex-col justify-between space-y-3">
              <div>
                <div className="flex justify-between items-center text-[10px] font-mono font-semibold text-[#0a0a0a] mb-1.5 uppercase tracking-wider">
                  <span>Clicks</span>
                  <span className="text-[#62605b]">This Month</span>
                </div>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-2xl font-bold tracking-tight text-[#0a0a0a]">6,896</span>
                  <span className="inline-flex items-center text-[10px] font-semibold text-[#0a0a0a]/70 bg-[#0a0a0a]/5 px-2 py-0.5 rounded-full">
                    <TrendingDown className="w-3 h-3 mr-1" /> -3,382 (33%)
                  </span>
                </div>
                <p className="text-[10px] text-[#62605b] mt-1">Compared to yesterday</p>
                <div className="text-center mt-2 text-[10px] font-semibold text-[#0a0a0a]/60 font-mono">
                  Month Target achieved
                </div>
                <Gauge value={92} color="#0a0a0a" showLabels min="389K" max="425K" />
              </div>
              <div className="bg-[#0a0a0a]/5 rounded-full p-0.5 flex text-[10px] font-semibold font-mono">
                <button
                  type="button"
                  onClick={() => setActiveTabCard1("impressions")}
                  className={`flex-1 py-1.5 rounded-full transition-all text-center ${
                    activeTabCard1 === "impressions"
                      ? "bg-white text-[#0a0a0a] shadow-sm"
                      : "text-[#0a0a0a]/50 hover:text-[#0a0a0a]"
                  }`}
                >
                  Impressions
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTabCard1("clicks")}
                  className={`flex-1 py-1.5 rounded-full transition-all text-center ${
                    activeTabCard1 === "clicks"
                      ? "bg-white text-[#0a0a0a] shadow-sm"
                      : "text-[#0a0a0a]/50 hover:text-[#0a0a0a]"
                  }`}
                >
                  Clicks
                </button>
              </div>
            </div>

            {/* Card 2 -- Form Controls */}
            <div className="bg-white/80 rounded-2xl p-5 flex flex-col justify-between space-y-3">
              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-[#62605b] font-medium mb-1 text-[10px] font-mono uppercase tracking-wider">Show figures for</label>
                  <div className="relative">
                    <select
                      value={period}
                      onChange={(e) => setPeriod(e.target.value)}
                      className="w-full bg-[#0a0a0a]/4 border border-[#0a0a0a]/10 rounded-xl px-3 py-2 text-[#0a0a0a] text-xs font-semibold appearance-none focus:outline-none focus:border-[#0a0a0a]/30 transition-colors"
                    >
                      <option className="bg-white text-[#0a0a0a]">This month</option>
                      <option className="bg-white text-[#0a0a0a]">Last month</option>
                      <option className="bg-white text-[#0a0a0a]">Year-to-date</option>
                    </select>
                    <ChevronDown className="w-3.5 h-3.5 text-[#0a0a0a]/40 absolute right-3 top-2.5 pointer-events-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-[#62605b] font-medium mb-1 text-[10px] font-mono uppercase tracking-wider">Compare period by</label>
                  <div className="relative">
                    <select
                      value={comparePeriod}
                      onChange={(e) => setComparePeriod(e.target.value)}
                      className="w-full bg-[#0a0a0a]/4 border border-[#0a0a0a]/10 rounded-xl px-3 py-2 text-[#0a0a0a] text-xs font-semibold appearance-none focus:outline-none focus:border-[#0a0a0a]/30 transition-colors"
                    >
                      <option className="bg-white text-[#0a0a0a]">Month-to-date (MTD)</option>
                      <option className="bg-white text-[#0a0a0a]">Year-over-year (YOY)</option>
                    </select>
                    <ChevronDown className="w-3.5 h-3.5 text-[#0a0a0a]/40 absolute right-3 top-2.5 pointer-events-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-[#62605b] font-medium mb-1 text-[10px] font-mono uppercase tracking-wider">Set targets (Month)</label>
                  <input
                    type="text"
                    value={targetMonth}
                    onChange={(e) => setTargetMonth(e.target.value)}
                    className="w-full bg-[#0a0a0a]/4 border border-[#0a0a0a]/10 rounded-xl px-3 py-2 text-[#0a0a0a] text-xs font-semibold focus:outline-none focus:border-[#0a0a0a]/30 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[#62605b] font-medium mb-1 text-[10px] font-mono uppercase tracking-wider">Set targets (Year)</label>
                  <input
                    type="text"
                    value={targetYear}
                    onChange={(e) => setTargetYear(e.target.value)}
                    className="w-full bg-[#0a0a0a]/4 border border-[#0a0a0a]/10 rounded-xl px-3 py-2 text-[#0a0a0a] text-xs font-semibold focus:outline-none focus:border-[#0a0a0a]/30 transition-colors"
                  />
                </div>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-[#0a0a0a]/8 text-xs">
                <button
                  type="button"
                  onClick={handleSave}
                  className="bg-[#0a0a0a] text-[#efede3] hover:bg-[#1a1a1a] font-semibold px-4 py-2 rounded-lg transition-all text-[11px]"
                >
                  {saved ? "Saved!" : "Save"}
                </button>
                <button type="button" className="text-[#62605b] hover:text-[#0a0a0a] underline font-medium text-[11px]">
                  Cancel
                </button>
                <button type="button" aria-label="Close form" className="p-1 rounded-lg text-[#62605b] hover:text-[#0a0a0a]">
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Card 3 -- Video Starts Gauge */}
            <div className="bg-white/80 rounded-2xl p-5 flex flex-col justify-between space-y-3">
              <div>
                <div className="flex justify-between items-center text-[10px] font-mono font-semibold text-[#0a0a0a] mb-1.5 uppercase tracking-wider">
                  <span>Video Starts</span>
                  <span className="text-[#62605b]">today</span>
                </div>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-2xl font-bold tracking-tight text-[#0a0a0a]">0</span>
                  <span className="inline-flex items-center text-[10px] font-semibold text-[#0a0a0a]/70 bg-[#0a0a0a]/5 px-2 py-0.5 rounded-full">
                    <TrendingUp className="w-3 h-3 mr-1" /> 0
                  </span>
                </div>
                <p className="text-[10px] text-[#62605b] mt-1">Compared to yesterday</p>
                <Gauge value={68} color="#0a0a0a" showLabels={false} />
              </div>
              <div className="bg-[#0a0a0a]/5 rounded-full p-0.5 flex text-[10px] font-semibold font-mono">
                <button
                  type="button"
                  onClick={() => setActiveTabCard3("clicks")}
                  className={`flex-1 py-1.5 rounded-full transition-all text-center ${
                    activeTabCard3 === "clicks"
                      ? "bg-white text-[#0a0a0a] shadow-sm"
                      : "text-[#0a0a0a]/50 hover:text-[#0a0a0a]"
                  }`}
                >
                  Video Clicks
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTabCard3("starts")}
                  className={`flex-1 py-1.5 rounded-full transition-all text-center ${
                    activeTabCard3 === "starts"
                      ? "bg-white text-[#0a0a0a] shadow-sm"
                      : "text-[#0a0a0a]/50 hover:text-[#0a0a0a]"
                  }`}
                >
                  Video Starts
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
