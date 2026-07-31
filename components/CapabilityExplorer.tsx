"use client";

import React from "react";
import FadeIn from "@/components/motion/FadeIn";
import { CheckCircle2, ArrowRight } from "lucide-react";

interface ServiceItem {
  num: string;
  title: string;
  desc: string;
  bullets: string[];
  video?: string;
}

const SERVICES: ServiceItem[] = [
  {
    num: "01",
    title: "QUANTITATIVE ML & PREDICTIVE SIGNALS",
    desc: "GAIA organism filters high-frequency market noise through CUSUM event sampling, outputting calibrated directional probability vectors locked to a 30-minute lead-time law.",
    bullets: [
      "Conformal prediction gate at >90% precision",
      "Purged & embargoed walk-forward validation",
      "ROCm / AMD MI300X optimized architecture",
    ],
    video:
      "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_102608_5fa1187d-9ac6-44fb-82ab-54376200abc0.mp4",
  },
  {
    num: "02",
    title: "AGRI-TECH & CAMPUS LOGISTICS",
    desc: "Direct-to-consumer campus agricultural marketplace connecting local smallholder farms in Ghana directly with student communities.",
    bullets: [
      "Zero-middleman agricultural supply chain",
      "Real-time campus order fulfillment",
      "Built for low-bandwidth mobile reliability",
    ],
    video:
      "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260625_174131_395bc785-bb21-4e65-abf6-27c56f0764b6.mp4",
  },
  {
    num: "03",
    title: "CAMPUS PEER-TO-PEER MARKETPLACES",
    desc: "KNUST Bazaar builds digital trade infrastructure into everyday community life, enabling safe peer-to-peer student transactions.",
    bullets: [
      "Instant peer verification and trust ratings",
      "Academic tools & student trading ecosystem",
      "Decentralized community exchange",
    ],
  },
  {
    num: "04",
    title: "INTERACTIVE WEBGL & 3D CANVAS",
    desc: "High-quality, photorealistic WebGL and Three.js visual canvases that bring complex scientific concepts and data to life.",
    bullets: [
      "Real-time shader and physics simulations",
      "Fluid responsive 3D viewports",
      "Custom materials and dynamic lighting",
    ],
    video:
      "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260525_052706_d2e390fd-1846-4fe7-a4d8-8d2f1c875358.mp4",
  },
  {
    num: "05",
    title: "OPEN RESEARCH & GENERATIVE LABS",
    desc: "Synthesizing generative AI, research notebooks, and living mathematical tools to democratize advanced technical workflows.",
    bullets: [
      "Open-access model research and benchmarks",
      "Transparent engineering documentation",
      "Community-driven technical exploration",
    ],
  },
];

export default function CapabilityExplorer() {
  return (
    <section
      id="services"
      className="relative bg-[#efede3] text-[#0a0a0a] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 py-20 sm:py-24 md:py-32 z-10"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn delay={0} y={40} className="text-center mb-16 sm:mb-20 md:mb-28">
          <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.2em] text-[#0a0a0a]/50 block mb-3">
            Core Capabilities
          </span>
          <h2
            className="font-black uppercase tracking-tight text-[#0a0a0a] leading-none"
            style={{ fontSize: "clamp(2.5rem, 8vw, 100px)" }}
          >
            Services &amp; Labs
          </h2>
        </FadeIn>

        <div className="space-y-4 max-w-5xl mx-auto">
          {SERVICES.map((item, idx) => (
            <FadeIn key={item.num} delay={idx * 0.08} y={30}>
              <div className="py-8 sm:py-10 md:py-12 border-b border-[#0a0a0a]/15 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 md:gap-12">
                {/* Number */}
                <span
                  className="font-black leading-none text-[#0a0a0a] shrink-0"
                  style={{ fontSize: "clamp(3rem, 8vw, 110px)" }}
                >
                  {item.num}
                </span>

                {/* Content */}
                <div className="flex-1 space-y-4">
                  <h3 className="font-semibold uppercase tracking-tight text-lg sm:text-2xl text-[#0a0a0a]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-base text-[#0a0a0a]/70 font-light leading-relaxed max-w-2xl">
                    {item.desc}
                  </p>

                  {/* Bullets */}
                  <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2">
                    {item.bullets.map((b) => (
                      <span
                        key={b}
                        className="inline-flex items-center gap-2 text-xs font-mono text-[#0a0a0a]/80"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 opacity-60 text-[#0a0a0a]" />
                        {b}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Optional Media Preview */}
                {item.video && (
                  <div className="w-full md:w-56 h-32 rounded-2xl overflow-hidden bg-[#0a0a0a]/10 shrink-0 border border-[#0a0a0a]/10">
                    <video
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="w-full h-full object-cover"
                    >
                      <source src={item.video} type="video/mp4" />
                    </video>
                  </div>
                )}
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
