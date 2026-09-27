"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown, Eye, Gauge, Shield, Zap } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface Hotspot {
  id: string;
  badge: string;
  title: string;
  desc: string;
  top: string;
  left: string;
  enter: number;
  exit: number;
}

const HOTSPOTS: Hotspot[] = [
  {
    id: "drl",
    badge: "01 / PHOTON DRL 540NM",
    title: "Neon Magenta Optical Signature",
    desc: "Bespoke high-output laser diodes calibrated for maximum contrast in sub-zero alpine blizzards.",
    top: "38%",
    left: "64%",
    enter: 0.1,
    exit: 0.42,
  },
  {
    id: "aero",
    badge: "02 / AERO COMPOSITE",
    title: "Dual-Stage Carbon Air Curtains",
    desc: "Active front splitter and carbon winglets directing high-velocity laminar airflow around wheel arches.",
    top: "72%",
    left: "32%",
    enter: 0.38,
    exit: 0.72,
  },
  {
    id: "chassis",
    badge: "03 / CHASSIS VECTORING",
    title: "Dynamic M xDrive Differential",
    desc: "Sub-millisecond multi-plate clutch torque redistribution across low-friction snow and ice regimes.",
    top: "50%",
    left: "75%",
    enter: 0.68,
    exit: 0.95,
  },
];

const CAR_ANGLES = [
  {
    src: "/showcase/m4-snow.jpg",
    label: "Camera 01 · Front Stance",
  },
  {
    src: "/showcase/m4-drl-closeup.jpg",
    label: "Camera 02 · Macro DRL Focus",
  },
  {
    src: "/showcase/m4-side-snow.jpg",
    label: "Camera 03 · Dynamic Alpine Track",
  },
];

export default function CinematicCarScrub() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeFrame, setActiveFrame] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    const stage = stageRef.current;
    if (!el || !stage) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "+=350%",
      pin: stage,
      scrub: 0.4,
      anticipatePin: 1,
      onUpdate: (self) => {
        const p = self.progress;
        setScrollProgress(p);

        // Smooth camera angle switching based on scroll progress
        if (p < 0.35) {
          setActiveFrame(0);
        } else if (p < 0.7) {
          setActiveFrame(1);
        } else {
          setActiveFrame(2);
        }
      },
    });

    return () => {
      st.kill();
    };
  }, []);

  return (
    <section
      id="car-showcase"
      ref={containerRef}
      className="relative w-full bg-[#050505] text-[#FAFAFA] min-h-[450vh]"
    >
      {/* Pinned Stage Viewport */}
      <div
        ref={stageRef}
        className="w-full h-screen relative flex flex-col justify-between overflow-hidden bg-[#050505]"
      >
        {/* Ambient magenta back-glow */}
        <div
          className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full blur-[160px] pointer-events-none transition-opacity duration-700"
          style={{
            background:
              activeFrame === 1
                ? "radial-gradient(circle, rgba(236, 72, 153, 0.28) 0%, transparent 70%)"
                : "radial-gradient(circle, rgba(236, 72, 153, 0.12) 0%, transparent 70%)",
          }}
        />

        {/* Top HUD Bar */}
        <div className="relative z-30 w-full px-6 md:px-12 pt-8 flex items-center justify-between text-xs font-mono tracking-wider text-white/60">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-pink-500 animate-ping" />
            <span className="text-white font-semibold uppercase tracking-[0.2em]">
              Act III &middot; Motion Engineering Showcase
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden sm:inline-block text-white/40">
              {CAR_ANGLES[activeFrame].label}
            </span>
            <div className="flex items-center gap-1 bg-white/10 rounded-full px-3 py-1 border border-white/10 text-[11px]">
              <span>PROGRESS</span>
              <span className="text-pink-400 font-bold ml-1">
                {Math.round(scrollProgress * 100)}%
              </span>
            </div>
          </div>
        </div>

        {/* Center Stage: Scrubbed High-Res Camera Angles */}
        <div className="absolute inset-0 z-10 flex items-center justify-center p-4 sm:p-8 md:p-12 pointer-events-none">
          <div className="relative w-full max-w-6xl aspect-[16/9] max-h-[80vh] rounded-3xl overflow-hidden border border-white/10 shadow-[0_24px_80px_rgba(0,0,0,0.8)] bg-black/40 backdrop-blur-md">
            {CAR_ANGLES.map((angle, idx) => (
              <img
                key={angle.src}
                src={angle.src}
                alt={angle.label}
                className="absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ease-out"
                style={{
                  opacity: activeFrame === idx ? 1 : 0,
                  transform:
                    activeFrame === idx
                      ? "scale(1)"
                      : activeFrame > idx
                      ? "scale(1.08)"
                      : "scale(0.94)",
                  filter: activeFrame === idx ? "brightness(1.02)" : "brightness(0.7)",
                }}
              />
            ))}

            {/* Subtle Vignette & Shimmer Veil */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />

            {/* Dynamic Telemetry Callout Hotspots */}
            {HOTSPOTS.map((spot) => {
              const visible =
                scrollProgress >= spot.enter && scrollProgress <= spot.exit;
              return (
                <div
                  key={spot.id}
                  className="absolute pointer-events-auto transition-all duration-500 ease-out"
                  style={{
                    top: spot.top,
                    left: spot.left,
                    opacity: visible ? 1 : 0,
                    transform: visible
                      ? "translate(-50%, -50%) scale(1)"
                      : "translate(-50%, -40%) scale(0.9)",
                    pointerEvents: visible ? "auto" : "none",
                  }}
                >
                  <div className="relative group">
                    {/* Glowing Beacon */}
                    <div className="w-6 h-6 rounded-full bg-pink-500/30 border border-pink-400 flex items-center justify-center cursor-pointer shadow-[0_0_20px_rgba(236,72,153,0.8)]">
                      <span className="w-2 h-2 rounded-full bg-pink-400 animate-pulse" />
                    </div>

                    {/* Popover Card */}
                    <div className="absolute left-8 top-1/2 -translate-y-1/2 w-64 sm:w-72 bg-black/90 backdrop-blur-md p-4 rounded-xl border border-white/20 shadow-2xl text-left pointer-events-none group-hover:pointer-events-auto">
                      <div className="text-[10px] font-mono tracking-widest text-pink-400 uppercase font-semibold mb-1">
                        {spot.badge}
                      </div>
                      <div className="text-sm font-bold text-white mb-1">
                        {spot.title}
                      </div>
                      <div className="text-xs font-light text-white/70 leading-relaxed">
                        {spot.desc}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Control Dock & Drawer Toggle */}
        <div className="relative z-30 w-full px-6 md:px-12 pb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="max-w-md">
            <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white mb-1">
              Scroll-Pinned Motion Architecture
            </h3>
            <p className="text-xs font-light text-white/60">
              Interactive multi-act camera choreography synchronized to scroll momentum.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setDrawerOpen(!drawerOpen)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-semibold uppercase tracking-wider text-white transition-all backdrop-blur-md"
            >
              <span>{drawerOpen ? "Close Specs" : "Inspect Specs"}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-300 ${
                  drawerOpen ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>
        </div>

        {/* Collapsible Inspection Drawer (Apple-Grade) */}
        {drawerOpen && (
          <div className="absolute bottom-24 left-6 right-6 md:left-12 md:right-12 z-40 bg-[#0a0a0a]/95 backdrop-blur-xl rounded-3xl border border-white/20 p-6 md:p-8 shadow-2xl animate-in fade-in slide-in-from-bottom-6 duration-300">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
              <span className="text-xs font-mono uppercase tracking-widest text-pink-400 font-bold">
                Technical Specifications &middot; Alpine Aerodynamics
              </span>
              <button
                onClick={() => setDrawerOpen(false)}
                className="text-xs font-mono text-white/40 hover:text-white"
              >
                [ESC TO CLOSE]
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
              <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                <Zap className="w-5 h-5 text-pink-400 mb-2" />
                <div className="text-sm font-bold text-white mb-1">Optical Engine</div>
                <p className="text-xs text-white/60 leading-relaxed">
                  540nm wavelength custom LED/laser diodes with frosted acrylic lightbars.
                </p>
              </div>

              <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                <Shield className="w-5 h-5 text-cyan-400 mb-2" />
                <div className="text-sm font-bold text-white mb-1">Cold-Weather Aero</div>
                <p className="text-xs text-white/60 leading-relaxed">
                  Dry carbon fiber construction maintaining rigidity down to -35&deg;C.
                </p>
              </div>

              <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                <Gauge className="w-5 h-5 text-emerald-400 mb-2" />
                <div className="text-sm font-bold text-white mb-1">Sub-Zero Vectoring</div>
                <p className="text-xs text-white/60 leading-relaxed">
                  Variable 100:0 to 0:100 torque split between axles for low-traction drift stability.
                </p>
              </div>

              <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                <Eye className="w-5 h-5 text-purple-400 mb-2" />
                <div className="text-sm font-bold text-white mb-1">Camera Lerp Budget</div>
                <p className="text-xs text-white/60 leading-relaxed">
                  Decoupled frame tick running on rAF with 0.14 damping constant for cinematic glide.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
