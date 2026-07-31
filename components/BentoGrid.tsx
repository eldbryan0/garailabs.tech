"use client";

import { useState } from "react";
import Section from "@/components/Section";
import Reveal from "@/components/Reveal";

const ITEMS = [
  {
    label: "Research",
    title: "Original Models",
    desc: "CUSUM-filtered market models, conformal prediction gating, and open research notebooks published for the community.",
    video: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_081127_0992a171-d3c6-4978-8213-0ec5df8b6d63.mp4",
  },
  {
    label: "Products",
    title: "Shipped Tools",
    desc: "Production-grade platforms serving real communities — from farm-to-door agricultural logistics to campus trading infrastructure.",
    video: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260625_174131_395bc785-bb21-4e65-abf6-27c56f0764b6.mp4",
  },
  {
    label: "Applied AI",
    title: "Living Systems",
    desc: "Agentic architectures for autonomous decision-making, generative interfaces, and mathematical visualization tools.",
    video: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260525_052706_d2e390fd-1846-4fe7-a4d8-8d2f1c875358.mp4",
  },
  {
    label: "Research",
    title: "Open Notebooks",
    desc: "All codebases, models, and experiments are open-access — built for clarity, reproducibility, and community contribution.",
    video: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_081042_df7202bf-bd80-4b2b-bbc6-1f09ba2870e9.mp4",
  },
  {
    label: "Lab",
    title: "Founder Story",
    desc: "A student builder passionate about meaningful technology — developing projects that solve real problems with curiosity and rigor.",
    video: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_092026_dd05b805-ea0f-40b2-8c52-332b88502592.mp4",
  },
  {
    label: "Contact",
    title: "Get in Touch",
    desc: "hello@garailabs.tech — we respond within one business day. Let&apos;s discuss your project or research need.",
    video: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_080959_4cac5234-3573-464e-a5b7-76b94b8a7d61.mp4",
  },
];

export default function BentoGrid() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section id="lab" className="py-20 md:py-28 px-4 sm:px-6 bg-[#f4f1ea] text-[#0a0a0a]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#0a0a0a] text-[#f4f1ea] text-xs font-semibold uppercase tracking-widest mb-3">
            The Lab
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif leading-tight">
            Explore the Work
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5b5b54] max-w-lg mx-auto">
            From original ML research to community-facing products — every project is built with rigor and published openly.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ITEMS.map((item) => (
            <Reveal key={item.label}>
              <div
                className="group relative rounded-2xl overflow-hidden bg-white border border-[rgba(10,10,10,0.06)] shadow-sm hover:shadow-lg transition-shadow duration-300 cursor-pointer"
                onMouseEnter={() => setHovered(item.label)}
                onMouseLeave={() => setHovered(null)}
              >
                <div className="aspect-video relative overflow-hidden">
                  <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500"
                  >
                    <source src={item.video} type="video/mp4" />
                  </video>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/80 via-[#0a0a0a]/20 to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span className="inline-block px-2.5 py-1 rounded-full bg-[#0a0a0a]/70 backdrop-blur-md text-[11px] font-semibold uppercase tracking-widest text-[#f4f1ea]">
                      {item.label}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold mb-1.5">{item.title}</h3>
                  <p className="text-sm text-[#5b5b54] leading-relaxed">{item.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}