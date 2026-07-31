"use client";

import { useState, useRef, useEffect } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

interface FeatureCard {
  id: string;
  title: string;
  desc: string;
  video: string;
  bullets: string[];
}

const FEATURES: FeatureCard[] = [
  {
    id: "feature-1",
    title: "Triple-Barrier Directional ML Organism",
    desc: "GAIA filters high-frequency market noise through CUSUM event sampling, outputting calibrated directional probability vectors locked to a 30-minute lead-time law.",
    video: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_102608_5fa1187d-9ac6-44fb-82ab-54376200abc0.mp4",
    bullets: [
      "Conformal prediction gate at >90% precision",
      "Purged & embargoed walk-forward validation",
      "ROCm / AMD MI300X optimized architecture",
    ],
  },
  {
    id: "feature-2",
    title: "Campus Peer-to-Peer Logistics & Micro-Economy",
    desc: "AgriVil and KNUST Bazaar build direct digital trade infrastructure into everyday community life, connecting local producers and students directly.",
    video: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260625_174131_395bc785-bb21-4e65-abf6-27c56f0764b6.mp4",
    bullets: [
      "Zero-middleman agricultural supply chain",
      "Real-time campus order fulfillment",
      "Built for low-bandwidth mobile reliability",
    ],
  },
  {
    id: "feature-3",
    title: "Open Generative Systems & Research Tools",
    desc: "Gar AI Studio builds accessible interfaces for complex AI models, bridging the gap between high-level academic research and practical software products.",
    video: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260525_052706_d2e390fd-1846-4fe7-a4d8-8d2f1c875358.mp4",
    bullets: [
      "Interactive 3D WebGL visualizations",
      "Open research notebooks & codebases",
      "Designed for clarity and developer flow",
    ],
  },
];

export default function CapabilityExplorer() {
  const [activeCard, setActiveCard] = useState("feature-1");
  const [revealedCards, setRevealedCards] = useState<Set<string>>(new Set());
  const cardRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  useEffect(() => {
    // Active card detection
    const activeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveCard(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );

    // Reveal animation detection
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setRevealedCards((prev) => new Set(prev).add(entry.target.id));
          }
        });
      },
      { threshold: 0.15 }
    );

    Object.values(cardRefs.current).forEach((el) => {
      if (el) {
        activeObserver.observe(el);
        revealObserver.observe(el);
      }
    });

    return () => {
      activeObserver.disconnect();
      revealObserver.disconnect();
    };
  }, []);

  const scrollToCard = (id: string) => {
    const el = cardRefs.current[id];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <section
      id="capabilities"
      className="relative bg-[#0a0a0a] text-[#efede3] py-24 md:py-40 px-5 sm:px-8 overflow-hidden"
    >
      {/* Fixed background image -- subtle atmospheric layer */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `url("https://images.unsplash.com/photo-1647356191320-d7a1f80ca777?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=60&w=1920")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      />
      <div className="absolute inset-0 bg-[#0a0a0a]/80 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-20 items-start">
        {/* Sticky Left Column */}
        <div className="lg:col-span-5 lg:sticky lg:top-0 lg:h-screen lg:flex lg:flex-col lg:justify-between lg:py-32">
          <div className="space-y-5">
            <span className="inline-block px-3.5 py-1 rounded-full liquid-glass-light text-[#efede3] font-semibold text-[10px] uppercase tracking-[0.2em]">
              Architecture &amp; Capabilities
            </span>
            <h2
              className="text-[#efede3] font-normal leading-[1.15] tracking-tight"
              style={{ fontSize: "clamp(1.75rem, 4vw, 2.8rem)" }}
            >
              Software that flows with your mind,{" "}
              <span className="font-serif italic text-[#efede3]/70">not over it.</span>
            </h2>
            <p className="text-sm text-[#efede3]/60 leading-relaxed max-w-sm">
              We design tools that carry the cognitive weight -- from predictive
              market intelligence to seamless community trading platforms.
            </p>
          </div>

          {/* Feature Selector Buttons */}
          <div className="hidden lg:flex flex-col gap-2 mt-10">
            {FEATURES.map((feat) => (
              <button
                key={feat.id}
                type="button"
                onClick={() => scrollToCard(feat.id)}
                className={`p-3.5 rounded-xl text-left text-sm font-medium transition-all duration-300 flex items-center justify-between gap-3 ${
                  activeCard === feat.id
                    ? "liquid-glass-light text-[#efede3]"
                    : "text-[#efede3]/40 hover:text-[#efede3]/70"
                }`}
              >
                <span className="truncate">{feat.title}</span>
                <ArrowRight className={`w-4 h-4 shrink-0 transition-opacity ${activeCard === feat.id ? "opacity-80" : "opacity-20"}`} />
              </button>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="hidden lg:block mt-10">
            <p className="text-xs text-[#efede3]/40 mb-4 leading-relaxed">
              No noise. No complicated systems. Just intelligent tools, gently engineered.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#efede3] text-[#0a0a0a] hover:bg-[#e0ddd2] text-xs font-semibold uppercase tracking-[0.12em] transition-all duration-300 active:scale-[0.98]"
            >
              Partner With The Lab <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Right Column: Scrolling Cards */}
        <div className="lg:col-span-7 space-y-8 lg:py-32">
          {FEATURES.map((feat) => {
            const isRevealed = revealedCards.has(feat.id);
            return (
              <div
                key={feat.id}
                id={feat.id}
                ref={(el) => { cardRefs.current[feat.id] = el; }}
                className={`p-6 sm:p-10 rounded-3xl liquid-glass-light space-y-6 transition-all duration-700 ease-out ${
                  isRevealed
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 translate-x-16"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#efede3]/10 flex items-center justify-center">
                    <img src="/gar-logo.png" alt="" className="w-5 h-5 object-contain filter invert opacity-70" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-[#efede3]">
                    {feat.title}
                  </h3>
                </div>

                <div className="aspect-video rounded-2xl overflow-hidden bg-[#0a0a0a]/50 relative">
                  <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover opacity-80"
                  >
                    <source src={feat.video} type="video/mp4" />
                  </video>
                </div>

                <p className="text-sm text-[#efede3]/60 leading-relaxed">
                  {feat.desc}
                </p>

                <ul className="space-y-2 pt-4 border-t border-[#efede3]/8">
                  {feat.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-2.5 text-xs text-[#efede3]/80 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0 opacity-50" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}

          {/* Mobile CTA */}
          <div className="lg:hidden text-center pt-8">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#efede3] text-[#0a0a0a] hover:bg-[#e0ddd2] text-xs font-semibold uppercase tracking-[0.12em] transition-all duration-300"
            >
              Partner With The Lab <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
