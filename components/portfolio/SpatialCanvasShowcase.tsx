"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Home,
  Layers,
  FileText,
  Image as ImageIcon,
  Sliders,
  Settings,
  Search,
  Check,
  Wrench,
  ChevronRight,
  Sparkles,
} from "lucide-react";

export default function SpatialCanvasShowcase() {
  const [activeLayer, setActiveLayer] = useState("Art");
  const [activeNav, setActiveNav] = useState("Projects");

  return (
    <section
      id="spatial-canvas-showcase"
      className="relative w-full bg-[#FFFFFF] text-[#0a0a0a] py-20 px-4 sm:px-6 lg:px-12 border-b border-black/[0.08] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* Top Mini Brand Bar */}
        <div className="flex items-center justify-between pb-6 mb-10 border-b border-black/[0.06] text-xs font-medium text-black/70">
          <div className="flex items-center gap-2 font-bold tracking-tight text-[#0a0a0a] text-sm">
            <div className="w-5 h-5 rounded-md bg-black text-white flex items-center justify-center text-[10px] font-mono">
              ◇
            </div>
            <span>Spatial Canvas OS</span>
          </div>

          <span className="text-black/40 font-mono text-[11px] tracking-wider uppercase">
            Portfolio Showcase &middot; Act II.A
          </span>
        </div>

        {/* Section Headline Lockup */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-[-0.035em] leading-[0.98] text-[#0a0a0a] mb-4">
            SPATIAL CANVAS OS <span className="font-light text-black/30">|</span> Redefining Creativity
          </h2>
          <p className="text-base sm:text-xl font-normal text-black/70 tracking-tight mb-2">
            High-End Modern UI Design Portfolio Showcase
          </p>
          <p className="text-xs sm:text-sm font-light text-black/40 font-mono tracking-wide">
            Modern Sans-Serif Typography: &ldquo;Geist Sans&rdquo;, clean, balanced, glass-depth architecture
          </p>
        </div>

        {/* Main Stage: Minimal Studio Interior with Floating Spatial UI */}
        <div className="relative w-full rounded-3xl overflow-hidden border border-black/10 shadow-[0_24px_80px_rgba(0,0,0,0.08)] bg-[#F3EFEA] min-h-[580px] lg:min-h-[640px] flex items-center justify-center p-4 sm:p-8 lg:p-12">
          {/* Studio Interior Architectural Background with Window View */}
          <div
            className="absolute inset-0 z-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop')`,
              filter: "brightness(0.96) contrast(1.02)",
            }}
          />

          {/* Light Studio Ambient Veil */}
          <div className="absolute inset-0 z-0 bg-gradient-to-t from-[#f5f2eb]/90 via-[#f5f2eb]/40 to-[#f5f2eb]/70 backdrop-blur-[2px] pointer-events-none" />

          {/* FLOATING SPATIAL WINDOW CONTAINER */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-4xl flex items-center justify-center"
          >
            {/* 1. Left Vertical Tool Dock */}
            <div className="hidden sm:flex flex-col items-center gap-3 p-2 rounded-2xl bg-white/65 backdrop-blur-xl border border-white/80 shadow-[0_8px_32px_rgba(0,0,0,0.08)] mr-4 -ml-4 z-20">
              <button className="w-9 h-9 rounded-xl bg-black text-white flex items-center justify-center shadow-xs">
                <Sparkles className="w-4 h-4" />
              </button>
              <button className="w-9 h-9 rounded-xl hover:bg-black/5 text-black/70 flex items-center justify-center transition-colors">
                <Layers className="w-4 h-4" />
              </button>
              <button className="w-9 h-9 rounded-xl hover:bg-black/5 text-black/70 flex items-center justify-center transition-colors">
                <FileText className="w-4 h-4" />
              </button>
              <button className="w-9 h-9 rounded-xl hover:bg-black/5 text-black/70 flex items-center justify-center transition-colors">
                <ImageIcon className="w-4 h-4" />
              </button>
            </div>

            {/* 2. Primary Floating Frosted Canvas Window */}
            <div className="relative flex-1 bg-white/75 backdrop-blur-2xl rounded-3xl border border-white/90 shadow-[0_16px_48px_rgba(0,0,0,0.12)] p-6 sm:p-8 overflow-hidden z-10">
              {/* Window Header */}
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-black/[0.06] text-xs">
                <div className="flex items-center gap-2 text-black/60 font-mono text-[11px] uppercase tracking-wider font-semibold">
                  <span>Alpine Ascent Project</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[11px] font-mono text-black/50">LIVE CANVAS &middot; 60 FPS</span>
                </div>
              </div>

              {/* Window Body Grid */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                {/* Main Content Area */}
                <div className="md:col-span-8">
                  <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-[#0a0a0a] mb-4">
                    ALPINE ASCENT
                  </h3>

                  {/* Thumbnail cards */}
                  <div className="grid grid-cols-2 gap-3 mb-5">
                    <div className="aspect-[4/3] rounded-xl overflow-hidden shadow-xs border border-white/60">
                      <img
                        src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800&auto=format&fit=crop"
                        alt="Snow mountain peak"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="aspect-[4/3] rounded-xl overflow-hidden shadow-xs border border-white/60">
                      <img
                        src="https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=800&auto=format&fit=crop"
                        alt="Alpine landscape"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm font-light text-black/70 leading-relaxed">
                    <strong>Project Scope:</strong> Interactive spatial mapping and topographical
                    relief layers for sub-zero alpine expeditions.
                  </p>
                </div>

                {/* Right Mini Panel: Notes & Graph Widget */}
                <div className="md:col-span-4 flex flex-col gap-4">
                  <div className="bg-white/60 backdrop-blur-md p-4 rounded-xl border border-white/80 shadow-xs">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-black/60 mb-2">
                      Notes
                    </h4>
                    <ul className="text-[11px] font-mono text-black/70 space-y-1.5">
                      <li className="flex items-center gap-1.5">
                        <span className="w-1 h-1 rounded-full bg-black/40" />
                        Alpine High-Res Textures
                      </li>
                      <li className="flex items-center gap-1.5">
                        <span className="w-1 h-1 rounded-full bg-black/40" />
                        Kinetics Spring Physics
                      </li>
                      <li className="flex items-center gap-1.5">
                        <span className="w-1 h-1 rounded-full bg-black/40" />
                        Spatial Z-Depth Offset
                      </li>
                    </ul>
                  </div>

                  {/* Elevation Curve Graph */}
                  <div className="bg-white/60 backdrop-blur-md p-4 rounded-xl border border-white/80 shadow-xs">
                    <div className="flex items-center justify-between text-[11px] font-mono text-black/50 mb-2">
                      <span>ELEVATION PROFILE</span>
                      <span className="text-black font-bold">3,842m</span>
                    </div>
                    <svg viewBox="0 0 200 60" className="w-full h-12 stroke-black" fill="none">
                      <path
                        d="M 0 50 Q 40 45, 70 20 T 130 35 T 200 10"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                      <circle cx="200" cy="10" r="3.5" fill="#0a0a0a" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* 3. Floating Layers Panel (Right Side) */}
            <div className="hidden lg:flex flex-col gap-2 w-44 bg-white/70 backdrop-blur-xl p-3 rounded-2xl border border-white/80 shadow-[0_12px_40px_rgba(0,0,0,0.1)] ml-4 -mr-4 z-20">
              <div className="text-[10px] font-bold uppercase tracking-wider text-black/40 px-2 py-1">
                Layers Panel
              </div>
              {["Art", "Images", "Tools", "More"].map((layer) => (
                <button
                  key={layer}
                  onClick={() => setActiveLayer(layer)}
                  className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                    activeLayer === layer
                      ? "bg-white text-black shadow-xs font-bold"
                      : "text-black/60 hover:bg-white/40 hover:text-black"
                  }`}
                >
                  <span>{layer}</span>
                  {activeLayer === layer && <Check className="w-3.5 h-3.5 text-black" />}
                </button>
              ))}
            </div>
          </motion.div>

          {/* 4. Floating Bottom Navigation Glass Dock */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1.5 p-1.5 bg-white/70 backdrop-blur-2xl rounded-2xl border border-white/90 shadow-[0_12px_36px_rgba(0,0,0,0.12)]">
            {[
              { id: "Home", icon: Home },
              { id: "Projects", icon: Layers },
              { id: "Tools", icon: Wrench },
              { id: "Search", icon: Search },
              { id: "Settings", icon: Settings },
            ].map((nav) => {
              const Icon = nav.icon;
              const isSelected = activeNav === nav.id;
              return (
                <button
                  key={nav.id}
                  onClick={() => setActiveNav(nav.id)}
                  className={`flex flex-col items-center px-3 py-1.5 rounded-xl text-[10px] font-medium transition-all ${
                    isSelected
                      ? "bg-black text-white shadow-xs font-bold"
                      : "text-black/60 hover:text-black hover:bg-black/5"
                  }`}
                >
                  <Icon className="w-4 h-4 mb-0.5" />
                  <span>{nav.id}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom 3-Column Architecture Breakdown (Directly matching project-spatial.jpg) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-16 mt-6 border-t border-black/[0.08]">
          <div className="pr-4 border-r-0 md:border-r border-black/[0.06]">
            <h3 className="text-xl font-bold text-[#0a0a0a] tracking-tight mb-2">
              Spatial Architecture
            </h3>
            <p className="text-sm font-light text-black/60 leading-relaxed">
              Floating spatial OS interfaces with multi-layered depth, dynamic frosted glass
              refraction, and natural studio light cast shadows.
            </p>
          </div>

          <div className="pr-4 border-r-0 md:border-r border-black/[0.06]">
            <h3 className="text-xl font-bold text-[#0a0a0a] tracking-tight mb-2">
              Fluid Gestures
            </h3>
            <p className="text-sm font-light text-black/60 leading-relaxed">
              Physics-driven spring feedback and momentum scrolling. Windows interactively respond to
              cursor gaze with subtle z-axis elevation.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold text-[#0a0a0a] tracking-tight mb-2">
              Enhanced Productivity
            </h3>
            <p className="text-sm font-light text-black/60 leading-relaxed">
              Infinite viewport space with decoupled panels, custom tools, and real-time telemetry
              collaboration engineered directly in modern React.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
