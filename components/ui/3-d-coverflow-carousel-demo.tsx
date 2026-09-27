"use client";

import React from "react";
import { CoverFlowCarousel, defaultItems } from "@/components/ui/3-d-coverflow-carousel";

export default function CoverFlowCarouselDemo() {
  return <CoverFlowCarousel items={defaultItems} theme="light" />;
}
