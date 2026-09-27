"use client";

import React, { useState } from "react";
import { WovenCloth } from "@/components/ui/woven-cloth";
import { Sparkles, Activity, Sliders, RefreshCw } from "lucide-react";

interface ClothPreset {
  name: string;
  hue: number;
  saturation: number;
  brightness: number;
  accent: string;
}

const PRESETS: ClothPreset[] = [
  { name: "Neon Magenta", hue: -60, saturation: 1.4, brightness: 1.1, accent: "#ec4899" },
  { name: "Alpine Cyan", hue: 185, saturation: 1.3, brightness: 1.05, accent: "#06b6d4" },
  { name: "Kyoto Crimson", hue: 0, saturation: 1, brightness: 1, accent: "#ef4444" },
  { name: "Obsidian Slate", hue: 0, saturation: 0, brightness: 0.85, accent: "#94a3b8" },
];

export default function MotionPlayground() {
  const [activePreset, setActivePreset] = useState<ClothPreset>(PRESETS[0]);
  const [resetKey, setResetKey] = useState(0);

  return (
    <section
      id="motion-playground"
      className="relative w-full py-24 md:py-32 bg-[#080808] text-white border-t border-white/10 overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full blur-[140px] pointer-events-none transition-all duration-700 opacity-20"
        style={{ backgroundColor: activePreset.accent }}
      />

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 lg:px-16 z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 pb-6 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono tracking-wider uppercase mb-4 text-white/70">
              <span
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ backgroundColor: activePreset.accent }}
              />
              Act IV &middot; Interactive Physics Playground
            </div>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white max-w-2xl">
              Tactile Verlet Physics.
            </h2>
          </div>

          <p className="text-sm sm:text-base font-light text-white/60 max-w-md leading-relaxed">
            Click, drag, and interact with this real-time 40&times;26 mass-spring Verlet lattice.
            Digital textile fibers rendered with anisotropic lighting and procedural weave.
          </p>
        </div>

        {/* Interactive Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 bg-white/5 p-4 rounded-2xl border border-white/10 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <Sliders className="w-4 h-4 text-white/50" />
            <span className="text-xs font-mono tracking-wider uppercase text-white/70 mr-2">
              Color Signature:
            </span>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((preset) => (
                <button
                  key={preset.name}
                  onClick={() => setActivePreset(preset)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 ${
                    activePreset.name === preset.name
                      ? "bg-white text-black font-semibold shadow-xs"
                      : "bg-white/5 text-white/70 hover:bg-white/10 border border-white/5"
                  }`}
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: preset.accent }}
                  />
                  {preset.name}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => setResetKey((k) => k + 1)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-white/60 hover:text-white transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Reset Cloth Lattice
          </button>
        </div>

        {/* Live Simulation Viewport */}
        <div
          key={resetKey}
          className="relative w-full h-[520px] rounded-3xl overflow-hidden border border-white/15 bg-black/60 shadow-2xl"
        >
          <WovenCloth
            mode="dark"
            hue={activePreset.hue}
            saturation={activePreset.saturation}
            brightness={activePreset.brightness}
            className="w-full h-full"
          />

          {/* Interaction Instruction Overlay */}
          <div className="absolute bottom-6 left-6 pointer-events-none bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 text-xs font-mono text-white/70 flex items-center gap-2">
            <Activity className="w-3.5 h-3.5 text-pink-400 animate-pulse" />
            <span>Click and drag on the cloth to disturb the lattice</span>
          </div>
        </div>
      </div>
    </section>
  );
}
