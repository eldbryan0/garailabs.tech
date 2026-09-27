"use client";

import React from "react";
import FractalGlass from "@/components/ui/fractal-glass";

export default function FractalGlassDemo() {
  return (
    <div className="w-full h-[650px] sm:h-[750px] md:h-[800px] border border-white/10 rounded-2xl overflow-hidden relative shadow-2xl">
      <FractalGlass
        imageSrc="/assets/backup/hero-3/9c0892e59c262cc1da34c88d977221da3f36aaef35ede7924d66b80c219be979.jpg"
        containerPosition="relative"
      />
    </div>
  );
}
