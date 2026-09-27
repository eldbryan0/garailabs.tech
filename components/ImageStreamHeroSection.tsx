"use client";

import React from "react";
import DemoOne from "@/components/ui/image-stream-hero-demo";

export default function ImageStreamHeroSection() {
  return (
    <section
      id="capabilities"
      className="relative w-full bg-[#efede3] text-[#0a0a0a] py-16 sm:py-24 px-4 sm:px-6 md:px-8 z-10"
    >
      <div className="max-w-6xl mx-auto">
        <DemoOne />
      </div>
    </section>
  );
}
