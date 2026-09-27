"use client";

import React from "react";
import { CoverFlowCarousel, type CarouselItem } from "@/components/ui/3-d-coverflow-carousel";

const MOTION_INDEX: CarouselItem[] = [
  {
    tag: "01 / SIGNAL",
    titleLine1: "GAIA",
    titleLine2: "ORGANISM",
    desc: "A market-reading model that makes its next move legible.",
    img: "/assets/backup/project-carousel/photo-1620641788421-7a1c342ea42e.jpg",
    ctaText: "Open case study",
    ctaUrl: "/gaia",
  },
  {
    tag: "02 / ROUTE",
    titleLine1: "AGRIVIL",
    titleLine2: "MARKET",
    desc: "A fresher route from smallholder farms to residence halls.",
    img: "/assets/backup/project-carousel/hf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png",
    ctaText: "Open case study",
    ctaUrl: "/agrivil",
  },
  {
    tag: "03 / EXCHANGE",
    titleLine1: "KNUST",
    titleLine2: "BAZAAR",
    desc: "A small city in your pocket, built for campus life.",
    img: "/assets/backup/project-carousel/photo-1634017839464-5c339ebe3cb4.jpg",
    ctaText: "Open case study",
    ctaUrl: "/knust-bazaar",
  },
  {
    tag: "04 / PLAYGROUND",
    titleLine1: "GAR AI",
    titleLine2: "STUDIO",
    desc: "Generative systems, motion studies, and useful little experiments.",
    img: "/sculptures/greek-kings-1.png",
    ctaText: "Enter studio",
    ctaUrl: "/studio",
  },
];

export default function CoverFlowSection() {
  return (
    <section id="coverflow-showcase" className="coverflow-section" aria-labelledby="motion-index-title">
      <div className="gar-container coverflow-heading">
        <div>
          <p className="gar-overline">A second kind of motion</p>
          <h2 id="motion-index-title">The motion index.</h2>
        </div>
        <p>
          Four studies, four different tempos. Flip through the work as if it were sitting on a
          shelf in the studio.
        </p>
      </div>
      <div className="coverflow-frame">
        <CoverFlowCarousel
          items={MOTION_INDEX}
          sectionLabel="MOTION INDEX"
          autoplay={false}
          theme="light"
        />
      </div>
    </section>
  );
}
