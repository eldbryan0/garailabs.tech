"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowLeft, Cpu, Sparkles, Code2 } from "lucide-react";

export default function StudioPage() {
  return (
    <main className="min-h-screen bg-[#efede3] text-[#0a0a0a] selection:bg-[#0a0a0a] selection:text-[#efede3]">
      <Navbar />

      <section className="pt-32 pb-20 px-4 sm:px-6 md:px-8 max-w-6xl mx-auto space-y-12">
        {/* Back navigation link */}
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0a0a0a] hover:opacity-70 transition-opacity font-mono"
          >
            <ArrowLeft className="w-4 h-4 text-[#0a0a0a]" /> Back to Home
          </Link>
        </div>

        {/* Hero Header */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3.5 py-1 rounded-full bg-[#0a0a0a]/10 border border-[#0a0a0a]/15 text-[#0a0a0a] text-xs font-mono font-semibold">
              Open Research Sandbox
            </span>
            <span className="text-xs font-mono text-[#62605b] uppercase tracking-widest">
              Generative &amp; Applied AI Tools
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-serif font-bold text-[#0a0a0a] tracking-tight leading-tight">
            GAR AI STUDIO
          </h1>

          <p className="text-lg sm:text-xl text-[#3a3a34] max-w-3xl leading-relaxed font-medium">
            A creative research studio synthesizing generative AI, interactive web canvases, and living mathematical tools -- built for mathematical clarity and developer flow.
          </p>
        </div>

        {/* Open Tools Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-white border border-[#0a0a0a]/10 shadow-sm space-y-4 hover:shadow-md transition-all">
            <div className="w-10 h-10 rounded-xl bg-[#0a0a0a] text-[#efede3] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-[#efede3]" />
            </div>
            <h3 className="text-xl font-bold text-[#0a0a0a]">Interactive 3D Canvases</h3>
            <p className="text-xs text-[#62605b] leading-relaxed font-medium">
              WebGL and Three.js visualizers mapping high-dimensional neural network activations into real-time 3D spaces.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-[#0a0a0a]/10 shadow-sm space-y-4 hover:shadow-md transition-all">
            <div className="w-10 h-10 rounded-xl bg-[#0a0a0a] text-[#efede3] flex items-center justify-center">
              <Code2 className="w-5 h-5 text-[#efede3]" />
            </div>
            <h3 className="text-xl font-bold text-[#0a0a0a]">Open Research Notebooks</h3>
            <p className="text-xs text-[#62605b] leading-relaxed font-medium">
              Reproducible Python &amp; ROCm notebooks detailing event sampling, conformal prediction, and triple-barrier labeling algorithms.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-[#0a0a0a]/10 shadow-sm space-y-4 hover:shadow-md transition-all">
            <div className="w-10 h-10 rounded-xl bg-[#0a0a0a] text-[#efede3] flex items-center justify-center">
              <Cpu className="w-5 h-5 text-[#efede3]" />
            </div>
            <h3 className="text-xl font-bold text-[#0a0a0a]">Live Model Benchmarks</h3>
            <p className="text-xs text-[#62605b] leading-relaxed font-medium">
              Real-time telemetry feeds tracking out-of-sample signal precision, latency, and drawdown metrics across market regimes.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
