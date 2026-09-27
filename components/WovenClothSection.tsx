"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { WovenCloth, WOVEN_CLOTH_DEFAULTS } from "./ui/woven-cloth";

interface ClothPreset {
  name: string;
  hue: number;
  saturation: number;
  brightness: number;
  accent: string;
}

const PRESETS: ClothPreset[] = [
  {
    name: "Kyoto Crimson",
    hue: 0,
    saturation: 1,
    brightness: 1,
    accent: "#b02330",
  },
  {
    name: "Azure Matrix",
    hue: 180,
    saturation: 1.3,
    brightness: 1.05,
    accent: "#0ea5e9",
  },
  {
    name: "Verdant Silk",
    hue: 100,
    saturation: 1.2,
    brightness: 0.95,
    accent: "#10b981",
  },
  {
    name: "Amethyst Loom",
    hue: -65,
    saturation: 1.25,
    brightness: 1.05,
    accent: "#a855f7",
  },
  {
    name: "Obsidian Monochrome",
    hue: 0,
    saturation: 0,
    brightness: 0.85,
    accent: "#71717a",
  },
];

export default function WovenClothSection() {
  const [activePreset, setActivePreset] = useState<ClothPreset>(PRESETS[0]);
  const [mode, setMode] = useState<"dark" | "light">("dark");

  return (
    <section
      id="woven-cloth"
      aria-label="Kinetic Textile & Verlet Simulation Showcase"
      className="relative w-full py-24 md:py-32 bg-[#0c0506] text-[#efede3] overflow-hidden border-t border-red-950/30"
    >
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-red-950/20 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(176,35,48,0.08),_transparent_70%)] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/50 border border-red-500/20 text-red-400 text-xs font-mono tracking-wider uppercase mb-4 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              Verlet Physics · WebGL Dynamic Textile
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif tracking-tight text-white max-w-2xl">
              Kinetic Textiles &amp; Authentic Micro-Fiber Simulation
            </h2>
          </div>

          <p className="text-sm md:text-base text-neutral-400 max-w-md leading-relaxed">
            Real-time cloth physics computed on a 40&times;26 mass-spring Verlet lattice.
            Simulated digital threads with anisotropic light distribution and procedural weave noise.
          </p>
        </div>

        {/* Interactive Preset Control Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6 p-2 rounded-2xl bg-neutral-900/60 border border-neutral-800/80 backdrop-blur-xl">
          <div className="flex items-center gap-2 text-xs font-mono text-neutral-400 px-3 py-1">
            <span className="hidden sm:inline">PALETTE FILTER:</span>
            <span className="text-neutral-200 font-semibold">{activePreset.name}</span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {PRESETS.map((preset) => {
              const isSelected = activePreset.name === preset.name;
              return (
                <button
                  key={preset.name}
                  onClick={() => setActivePreset(preset)}
                  className={`relative flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-medium transition-all duration-200 ${
                    isSelected
                      ? "bg-neutral-800 text-white shadow-sm border border-neutral-700"
                      : "text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800/40 border border-transparent"
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full ring-1 ring-white/20"
                    style={{ backgroundColor: preset.accent }}
                  />
                  <span>{preset.name}</span>
                </button>
              );
            })}

            <div className="h-4 w-px bg-neutral-800 mx-1 hidden sm:block" />

            <button
              onClick={() => setMode((m) => (m === "dark" ? "light" : "dark"))}
              className="px-3 py-1.5 rounded-xl text-xs font-mono text-neutral-300 hover:text-white bg-neutral-800/50 hover:bg-neutral-800 border border-neutral-700/60 transition-colors"
            >
              MODE: {mode.toUpperCase()}
            </button>
          </div>
        </div>

        {/* Main Canvas Container */}
        <div className="relative w-full h-[650px] sm:h-[720px] md:h-[780px] lg:h-[820px] rounded-2xl md:rounded-3xl overflow-hidden border border-red-900/30 shadow-[0_20px_70px_rgba(10,4,5,0.8)] bg-[#16090b]">
          {/* Subtle Corner Accents */}
          <div className="absolute top-4 left-4 z-20 pointer-events-none flex items-center gap-2 px-3 py-1 rounded-md bg-black/40 backdrop-blur-md border border-white/10 text-[11px] font-mono text-[#b99a8f]">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            <span>INTERACTIVE VERLET SIMULATION</span>
          </div>

          <div className="absolute bottom-4 right-4 z-20 pointer-events-none hidden sm:flex items-center gap-3 px-3.5 py-1.5 rounded-md bg-black/40 backdrop-blur-md border border-white/10 text-[11px] font-mono text-neutral-400">
            <span>DAMP: 0.985</span>
            <span className="text-neutral-600">|</span>
            <span>GRAV: -3.1</span>
            <span className="text-neutral-600">|</span>
            <span>NODES: 1,066</span>
          </div>

          {/* Woven Cloth Simulation */}
          <WovenCloth
            mode={mode}
            hue={activePreset.hue}
            saturation={activePreset.saturation}
            brightness={activePreset.brightness}
            className="w-full h-full"
          />
        </div>
      </div>
    </section>
  );
}
