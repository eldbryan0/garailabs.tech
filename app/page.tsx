"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import OnyxOracleIntegration from "@/components/OnyxOracleIntegration";
import BoomerangPanel from "@/components/BoomerangPanel";
import WandorSection from "@/components/WandorSection";
import MarqueeSection from "@/components/motion/MarqueeSection";
import CapabilityExplorer from "@/components/CapabilityExplorer";
import ProjectCarousel from "@/components/ProjectCarousel";
import TelemetryDashboard from "@/components/TelemetryDashboard";
import FounderSection from "@/components/FounderSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const SOCIAL = {
  linkedin: "https://www.linkedin.com/in/ewoke-lenny-bryan",
  github: "https://github.com/dbryan-tech",
  x: "https://x.com/el_dbryan",
};

export { SOCIAL };

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-[#efede3] selection:bg-[#efede3] selection:text-[#0a0a0a] overflow-x-clip">
      {/* 1. Main Hero -- Kept completely intact */}
      <Navbar />
      <Hero />

      {/* 1.5 Onyx Oracle Integration (Ritual & Phase I Verdicts) */}
      <OnyxOracleIntegration />

      {/* 2. Scroll-Driven Dual-Row Marquee Section */}
      <MarqueeSection />

      {/* 3. Interactive Boomerang & Wandor Systems */}
      <BoomerangPanel />
      <WandorSection />

      {/* 4. Services & Capabilities Section */}
      <CapabilityExplorer />

      {/* 5. Sticky-Stacking Projects Showcase Section */}
      <ProjectCarousel />

      {/* 6. Telemetry & Real-Time Controls */}
      <TelemetryDashboard />

      {/* 7. Founder's Desk & Research Vision */}
      <FounderSection />

      {/* 8. Contact & Next Steps */}
      <ContactSection />
      <Footer />
    </main>
  );
}