"use client";

import { useState } from "react";
import { Play, Shield, Activity, Cpu } from "lucide-react";

interface EnvironmentScene {
  id: string;
  name: string;
  video: string;
  badge: string;
  headline: string;
  subtext: string;
  icon: any;
}

const SCENES: EnvironmentScene[] = [
  {
    id: "scene-1",
    name: "Market Dynamics",
    video: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_081127_0992a171-d3c6-4978-8213-0ec5df8b6d63.mp4",
    badge: "GAIA Telemetry Feed",
    headline: "Triple-barrier event probability vectors in high-frequency regimes.",
    subtext: "Continuously monitoring order flow toxicity and volatility bursts.",
    icon: Activity,
  },
  {
    id: "scene-2",
    name: "Neural Synthesis",
    video: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_092026_dd05b805-ea0f-40b2-8c52-332b88502592.mp4",
    badge: "Gar AI Studio Research",
    headline: "Generative tools designed for developer clarity and mathematical rigor.",
    subtext: "Synthesizing deep learning models into accessible canvas tools and research-backed web software.",
    icon: Cpu,
  },
  {
    id: "scene-3",
    name: "Autonomous Systems",
    video: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_081042_df7202bf-bd80-4b2b-bbc6-1f09ba2870e9.mp4",
    badge: "Conformal Prediction Gating",
    headline: "Uncertainty-gated decision pipelines holding >90% precision bounds.",
    subtext: "Signals stay on the shelf before the move occurs — enforced by the 30-minute Lead-Time Law.",
    icon: Shield,
  },
  {
    id: "scene-4",
    name: "Real-Time Telemetry",
    video: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_080959_4cac5234-3573-464e-a5b7-76b94b8a7d61.mp4",
    badge: "Live Execution Network",
    headline: "Distributed inference nodes running continuous diagnostics.",
    subtext: "Purged and embargoed cross-validation ensuring zero data leakage in production.",
    icon: Play,
  },
];

export default function EnvironmentStudio() {
  const [activeIdx, setActiveIdx] = useState(0);
  const currentScene = SCENES[activeIdx];

  return (
    <section id="environment" className="relative w-full py-20 md:py-28 px-4 sm:px-6 overflow-hidden bg-[#0a0a0a] text-[#f4f1ea] flex flex-col justify-between">
      {/* Background Video Layer with Smooth Opacity Crossfade */}
      {SCENES.map((scene, i) => (
        <video
          key={scene.id}
          autoPlay
          muted
          loop
          playsInline
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
            i === activeIdx ? "opacity-50" : "opacity-0"
          }`}
        >
          <source src={scene.video} type="video/mp4" />
        </video>
      ))}

      {/* Dark Vignette Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-[#0a0a0a]/80 pointer-events-none z-1" />

      {/* Top Header Tag */}
      <div className="relative z-10 max-w-6xl mx-auto w-full flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-12">
        <div className="flex items-center gap-3">
          <span className="w-2.5 h-2.5 rounded-full bg-[#f4f1ea] border border-white/20" />
          <span className="text-xs font-semibold uppercase tracking-widest text-[#f4f1ea]/70">
            Gar AI Telemetry Environment
          </span>
        </div>
        <div className="px-4 py-1.5 rounded-full text-xs font-mono text-[#f4f1ea]/60 border border-white/10">
          NODE: AMD-MI300X-ONLINE
        </div>
      </div>

      {/* Center Hero Copy */}
      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6 my-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 text-xs font-medium text-[#f4f1ea]/80">
          <currentScene.icon className="w-3.5 h-3.5" />
          <span>{currentScene.badge}</span>
        </div>

        <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif text-[#f4f1ea] leading-tight">
          {currentScene.headline}
        </h2>

        <p className="text-sm sm:text-base text-[#f4f1ea]/70 max-w-xl mx-auto leading-relaxed">
          {currentScene.subtext}
        </p>
      </div>

      {/* Bottom Scene Switcher */}
      <div className="relative z-10 max-w-4xl mx-auto w-full mt-10">
        <div className="rounded-2xl p-2 flex flex-wrap sm:flex-nowrap justify-center gap-2 border border-white/10">
          {SCENES.map((scene, i) => (
            <button
              key={scene.id}
              type="button"
              onClick={() => setActiveIdx(i)}
              className={`flex-1 min-w-[120px] py-3 px-3 rounded-xl text-xs font-semibold tracking-wider transition-all duration-300 flex items-center justify-center gap-2 ${
                i === activeIdx
                  ? "bg-[#f4f1ea] text-[#0a0a0a] shadow-lg"
                  : "text-[#f4f1ea]/50 hover:text-[#f4f1ea] hover:bg-white/5"
              }`}
            >
              <scene.icon className="w-3.5 h-3.5" />
              <span>{scene.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}