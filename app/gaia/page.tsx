import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowLeft, CheckCircle2, Cpu, Shield, Activity } from "lucide-react";

export const metadata = {
  title: "GAIA ORGANISM -- Gar AI Labs",
  description:
    "GAIA: An evidence-gated autonomous machine learning organism for market microstructure.",
};

export default function GaiaPage() {
  return (
    <main className="min-h-screen bg-[#efede3] text-[#0a0a0a] selection:bg-[#0a0a0a] selection:text-[#efede3]">
      <Navbar />

      <section className="pt-32 pb-20 px-4 sm:px-6 md:px-8 max-w-6xl mx-auto space-y-12">
        {/* Back navigation link */}
        <div>
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0a0a0a] hover:opacity-70 transition-opacity font-mono"
          >
            <ArrowLeft className="w-4 h-4 text-[#0a0a0a]" /> Back to Showcase
          </Link>
        </div>

        {/* Hero Header */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3.5 py-1 rounded-full bg-[#0a0a0a]/10 border border-[#0a0a0a]/15 text-xs font-mono font-semibold text-[#0a0a0a]">
              Active Milestone M3
            </span>
            <span className="text-xs font-mono text-[#62605b] uppercase tracking-widest">
              Quantitative ML Trading Organism
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-serif font-bold text-[#0a0a0a] tracking-tight leading-tight">
            GAIA ORGANISM
          </h1>

          <p className="text-lg sm:text-xl text-[#3a3a34] max-w-3xl leading-relaxed font-medium">
            An evidence-gated machine learning organism for market microstructure -- filtering high-frequency noise through CUSUM event sampling to emit directional outcome probabilities locked to a 30-minute lead-time law.
          </p>
        </div>

        {/* Metric Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-6 rounded-2xl bg-[#0a0a0a] text-[#efede3] shadow-md space-y-2">
            <div className="flex items-center gap-2 text-xs text-[#efede3]/80 font-mono uppercase tracking-wider">
              <Shield className="w-4 h-4 text-[#efede3]" /> Signal Gating
            </div>
            <div className="text-3xl font-bold text-[#efede3]">&gt;90% Precision</div>
            <p className="text-xs text-[#efede3]/70">Conformal prediction threshold holding tight bounds</p>
          </div>

          <div className="p-6 rounded-2xl bg-[#0a0a0a] text-[#efede3] shadow-md space-y-2">
            <div className="flex items-center gap-2 text-xs text-[#efede3]/80 font-mono uppercase tracking-wider">
              <Activity className="w-4 h-4 text-[#efede3]" /> Lead-Time Law
            </div>
            <div className="text-3xl font-bold text-[#efede3]">&ge; 30 Minutes</div>
            <p className="text-xs text-[#efede3]/70">Signals valid before market moves occur</p>
          </div>

          <div className="p-6 rounded-2xl bg-[#0a0a0a] text-[#efede3] shadow-md space-y-2">
            <div className="flex items-center gap-2 text-xs text-[#efede3]/80 font-mono uppercase tracking-wider">
              <Cpu className="w-4 h-4 text-[#efede3]" /> Hardware Engine
            </div>
            <div className="text-3xl font-bold text-[#efede3]">AMD MI300X</div>
            <p className="text-xs text-[#efede3]/70">ROCm memory-pinned high throughput inference</p>
          </div>
        </div>

        {/* Architecture Specs */}
        <div className="p-8 sm:p-10 rounded-3xl bg-white border border-[#0a0a0a]/10 shadow-sm space-y-6">
          <h2 className="text-2xl font-bold text-[#0a0a0a]">Core Architectural Principles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-bold text-sm text-[#0a0a0a]">
                <CheckCircle2 className="w-4 h-4 text-[#0a0a0a] shrink-0" />
                <span>CUSUM Noise Reduction Filter</span>
              </div>
              <p className="text-xs text-[#62605b] leading-relaxed pl-6">
                Replaces standard time-series bars with volatility-driven event sampling to eliminate non-informative tick noise.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 font-bold text-sm text-[#0a0a0a]">
                <CheckCircle2 className="w-4 h-4 text-[#0a0a0a] shrink-0" />
                <span>Purged &amp; Embargoed Cross-Validation</span>
              </div>
              <p className="text-xs text-[#62605b] leading-relaxed pl-6">
                Eliminates overlap leakage across sequential labels to guarantee reliable out-of-sample performance validation.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 font-bold text-sm text-[#0a0a0a]">
                <CheckCircle2 className="w-4 h-4 text-[#0a0a0a] shrink-0" />
                <span>Risk Gravity &amp; Kelly Allocation</span>
              </div>
              <p className="text-xs text-[#62605b] leading-relaxed pl-6">
                Capital sizing is capped at Quarter-Kelly fractional allocation with automatic regime kill-switches.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 font-bold text-sm text-[#0a0a0a]">
                <CheckCircle2 className="w-4 h-4 text-[#0a0a0a] shrink-0" />
                <span>Epistemic Honesty Gating</span>
              </div>
              <p className="text-xs text-[#62605b] leading-relaxed pl-6">
                Model publishes predictions only when uncertainty bounds are strictly met -- remaining idle during ambiguous regimes.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
