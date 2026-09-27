"use client";

import React from "react";
import FractalGlassDemo from "@/components/ui/fractal-glass-demo";

export default function FractalGlassSection() {
  return (
    <section
      id="fractal-glass"
      className="relative w-full py-12 sm:py-20 px-4 sm:px-6 md:px-8 bg-[#0a0a0a]"
    >
      <div className="max-w-7xl mx-auto">
        <FractalGlassDemo />
      </div>
    </section>
  );
}
