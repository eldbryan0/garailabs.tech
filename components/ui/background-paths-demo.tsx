"use client";

import React from "react";
import { BackgroundPaths } from "@/components/ui/background-paths";

export function DemoBackgroundPaths() {
    const handleScroll = () => {
        const target = document.getElementById("telemetry") || document.getElementById("contact");
        if (target) {
            target.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <BackgroundPaths
            id="paths-showcase"
            title="Background Paths"
            onCtaClick={handleScroll}
        />
    );
}

export default DemoBackgroundPaths;
