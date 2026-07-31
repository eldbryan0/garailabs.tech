"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDown, Check, RefreshCw } from "lucide-react";

function AnimatedNumber({ value, suffix = "" }: { value: string; suffix?: string }) {
  return (
    <span className="tabular-nums font-bold tracking-tight" style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)" }}>
      {value}{suffix}
    </span>
  );
}

export default function TelemetryDashboard() {
  const [horizon, setHorizon] = useState("h=6 (30 min)");
  const [riskModel, setRiskModel] = useState("Quarter-Kelly");
  const [saved, setSaved] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const metrics = [
    { value: "92.4", suffix: "%", label: "Signal Precision", detail: "Conformal Gate Active", trend: "+4.2% (M4)" },
    { value: "14.2", suffix: "ms", label: "Inference Speed", detail: "ROCm Memory Pinning", trend: "-2.1ms" },
    { value: "27", suffix: "%", label: "Coverage Band", detail: "Selective Gating", trend: "Target: 27-45%" },
  ];

  return (
    <section
      ref={sectionRef}
      id="telemetry"
      className="relative w-full py-28 md:py-40 px-5 sm:px-8 bg-[#efede3] text-[#0a0a0a] overflow-hidden"
    >
      <div className="max-w-5xl mx-auto space-y-16">
        {/* Header */}
        <div className="max-w-2xl space-y-4">
          <span className="inline-flex items-center gap-2 text-[10px] font-mono font-semibold uppercase tracking-[0.2em] text-[#62605b]">
            <span className="w-2 h-2 rounded-full bg-[#0a0a0a]" />
            Real-Time Telemetry
          </span>
          <h2
            className="text-[#0a0a0a] font-normal leading-[1.1] tracking-tight"
            style={{ fontSize: "clamp(1.75rem, 4vw, 3rem)" }}
          >
            Live Model Telemetry{" "}
            <span className="font-serif italic text-[#0a0a0a]/60">&amp; Controls</span>
          </h2>
        </div>

        {/* Metrics Strip -- fluid horizontal display */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-12">
          {metrics.map((m, i) => (
            <div
              key={m.label}
              className={`space-y-2 transition-all duration-700 ease-out ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <AnimatedNumber value={m.value} suffix={m.suffix} />
              <div className="text-xs font-semibold text-[#0a0a0a] uppercase tracking-wider">
                {m.label}
              </div>
              <div className="text-[10px] text-[#62605b] font-mono">
                {m.detail}
              </div>
              <div className="text-[10px] text-[#0a0a0a]/50 font-mono tabular-nums">
                {m.trend}
              </div>
            </div>
          ))}
        </div>

        {/* Decorative Divider */}
        <div className="divider-line">
          <span className="dot" />
          <span className="line" />
          <span className="dot" />
        </div>

        {/* Parameter Controls -- inline, not card-in-card */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-2xl">
          <div className="space-y-1.5">
            <label className="block text-[10px] font-mono font-semibold text-[#62605b] uppercase tracking-[0.15em]">
              Prediction Horizon
            </label>
            <div className="relative">
              <select
                value={horizon}
                onChange={(e) => setHorizon(e.target.value)}
                className="w-full bg-transparent border-b border-[#0a0a0a]/15 px-0 py-2.5 text-[#0a0a0a] text-sm font-semibold appearance-none focus:outline-none focus:border-[#0a0a0a]/40 transition-colors cursor-pointer"
              >
                <option value="h=6 (30 min)" className="bg-[#efede3]">h=6 (30 min)</option>
                <option value="h=12 (1 hour)" className="bg-[#efede3]">h=12 (1 hour)</option>
                <option value="h=24 (2 hours)" className="bg-[#efede3]">h=24 (2 hours)</option>
              </select>
              <ChevronDown className="w-4 h-4 text-[#0a0a0a]/30 absolute right-0 top-3 pointer-events-none" />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-[10px] font-mono font-semibold text-[#62605b] uppercase tracking-[0.15em]">
              Risk Strategy
            </label>
            <div className="relative">
              <select
                value={riskModel}
                onChange={(e) => setRiskModel(e.target.value)}
                className="w-full bg-transparent border-b border-[#0a0a0a]/15 px-0 py-2.5 text-[#0a0a0a] text-sm font-semibold appearance-none focus:outline-none focus:border-[#0a0a0a]/40 transition-colors cursor-pointer"
              >
                <option className="bg-[#efede3]">Quarter-Kelly</option>
                <option className="bg-[#efede3]">Half-Kelly</option>
                <option className="bg-[#efede3]">Fixed Fractional</option>
              </select>
              <ChevronDown className="w-4 h-4 text-[#0a0a0a]/30 absolute right-0 top-3 pointer-events-none" />
            </div>
          </div>

          <div className="sm:col-span-2">
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0a0a0a] text-[#efede3] hover:bg-[#1a1a1a] text-xs font-semibold uppercase tracking-[0.12em] transition-all duration-300 active:scale-[0.98]"
            >
              {saved ? <Check className="w-3.5 h-3.5" /> : <RefreshCw className="w-3.5 h-3.5" />}
              {saved ? "Specs Applied" : "Apply Parameters"}
            </button>
          </div>
        </div>

        {/* Footer Note */}
        <div className="text-[10px] font-mono text-[#0a0a0a]/30 tracking-wide">
          TARGET_HARDWARE: AMD-MI300X &middot; PRECISION_THRESHOLD &ge; 90% &middot; COVERAGE: 27-45%
        </div>
      </div>
    </section>
  );
}