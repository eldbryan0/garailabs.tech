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
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import FadeIn from "@/components/motion/FadeIn";
import Magnet from "@/components/motion/Magnet";
import AnimatedText from "@/components/motion/AnimatedText";

const SOCIAL = {
  linkedin: "https://www.linkedin.com/in/dbryan-tech",
  github: "https://github.com/dbryan-tech",
  x: "https://x.com/dbryan_tech",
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

      {/* 4. About & Founder Story Section with Character Scroll Reveal & 3D Accents */}
      <section
        id="lab"
        className="relative min-h-screen py-28 md:py-40 px-5 sm:px-8 bg-[#0a0a0a] text-[#efede3] overflow-hidden flex flex-col justify-center items-center"
      >
        {/* Floating Decorative 3D Elements from design.md */}
        <FadeIn delay={0.1} x={-60} y={0} className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] pointer-events-none z-0">
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png"
            alt=""
            className="w-[90px] sm:w-[140px] md:w-[190px] opacity-70 filter drop-shadow-2xl animate-pulse"
          />
        </FadeIn>

        <FadeIn delay={0.15} x={60} y={0} className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] pointer-events-none z-0">
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png"
            alt=""
            className="w-[90px] sm:w-[140px] md:w-[190px] opacity-70 filter drop-shadow-2xl"
          />
        </FadeIn>

        <FadeIn delay={0.25} x={-60} y={0} className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] pointer-events-none z-0">
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png"
            alt=""
            className="w-[80px] sm:w-[120px] md:w-[160px] opacity-60 filter drop-shadow-2xl"
          />
        </FadeIn>

        <FadeIn delay={0.3} x={60} y={0} className="absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] pointer-events-none z-0">
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png"
            alt=""
            className="w-[100px] sm:w-[150px] md:w-[200px] opacity-60 filter drop-shadow-2xl"
          />
        </FadeIn>

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-12">
          {/* Logo Mark with Magnet */}
          <FadeIn delay={0} y={20} className="flex justify-center">
            <Magnet padding={100} strength={3}>
              <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-[#efede3]/8 flex items-center justify-center ring-1 ring-[#efede3]/20 ring-offset-4 ring-offset-[#0a0a0a] shadow-2xl">
                <img
                  src="/gar-logo.png"
                  alt="Gar AI Labs Logo"
                  className="w-12 sm:w-16 filter invert opacity-80"
                />
              </div>
            </Magnet>
          </FadeIn>

          {/* Heading */}
          <FadeIn delay={0.15} y={40}>
            <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#efede3]/40 block mb-2 font-mono">
              The Lab &amp; Vision
            </span>
            <h2
              className="hero-heading font-black uppercase leading-none tracking-tight"
              style={{ fontSize: "clamp(2.5rem, 8vw, 120px)" }}
            >
              Founder Story
            </h2>
          </FadeIn>

          {/* Character-by-Character Scroll Reveal Text */}
          <div className="px-4">
            <AnimatedText
              text="As a student builder passionate about meaningful technology, I develop projects that solve real problems in my community -- from market analysis tools to campus trading platforms. Each is built with curiosity, rigor, and a commitment to open research."
              className="text-base sm:text-2xl font-medium leading-relaxed max-w-3xl text-[#efede3]"
            />
          </div>

          {/* Social Logo Buttons with Magnet */}
          <FadeIn delay={0.4} y={20} className="flex items-center justify-center gap-4 pt-4">
            <Magnet padding={50} strength={2}>
              <a
                href={SOCIAL.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-12 h-12 rounded-full bg-[#efede3]/10 hover:bg-[#efede3] text-[#efede3] hover:text-[#0a0a0a] flex items-center justify-center transition-all duration-300 border border-[#efede3]/20 hover:scale-110 shadow-lg"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                </svg>
              </a>
            </Magnet>
            <Magnet padding={50} strength={2}>
              <a
                href={SOCIAL.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-12 h-12 rounded-full bg-[#efede3]/10 hover:bg-[#efede3] text-[#efede3] hover:text-[#0a0a0a] flex items-center justify-center transition-all duration-300 border border-[#efede3]/20 hover:scale-110 shadow-lg"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
                </svg>
              </a>
            </Magnet>
            <Magnet padding={50} strength={2}>
              <a
                href={SOCIAL.x}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X / Twitter"
                className="w-12 h-12 rounded-full bg-[#efede3]/10 hover:bg-[#efede3] text-[#efede3] hover:text-[#0a0a0a] flex items-center justify-center transition-all duration-300 border border-[#efede3]/20 hover:scale-110 shadow-lg"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
            </Magnet>
          </FadeIn>
        </div>
      </section>

      {/* 5. Services & Capabilities Section */}
      <CapabilityExplorer />

      {/* 6. Sticky-Stacking Projects Showcase Section */}
      <ProjectCarousel />

      {/* 7. Telemetry & Contact */}
      <TelemetryDashboard />
      <ContactSection />
      <Footer />
    </main>
  );
}