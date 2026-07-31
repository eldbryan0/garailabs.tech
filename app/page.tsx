import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BoomerangPanel from "@/components/BoomerangPanel";
import WandorSection from "@/components/WandorSection";
import CapabilityExplorer from "@/components/CapabilityExplorer";
import ProjectCarousel from "@/components/ProjectCarousel";
import TelemetryDashboard from "@/components/TelemetryDashboard";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Gar AI Labs -- Building Intelligence",
  description:
    "Gar AI Labs builds research-driven, production-grade AI: from original models to shipped products that solve real problems in our community.",
  metadataBase: new URL("https://www.garailabs.tech"),
  openGraph: {
    title: "Gar AI Labs -- Building Intelligence",
    description:
      "Research-driven AI lab. Original models, shipped products, applied intelligence.",
    url: "https://www.garailabs.tech",
    siteName: "Gar AI Labs",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Gar AI Labs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gar AI Labs -- Building Intelligence",
    description:
      "Research-driven AI lab. Original models, shipped products, applied intelligence.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/gar-logo.png",
    apple: "/gar-logo.png",
  },
};

const SOCIAL = {
  linkedin: "https://www.linkedin.com/in/dbryan-tech",
  github: "https://github.com/dbryan-tech",
  x: "https://x.com/dbryan_tech",
};

export { SOCIAL };

export default function Home() {
  return (
    <main className="min-h-screen bg-[#efede3] text-[#0a0a0a] selection:bg-[#0a0a0a] selection:text-[#efede3]">
      <Navbar />
      <Hero />
      <BoomerangPanel />
      <WandorSection />
      <CapabilityExplorer />
      <ProjectCarousel />
      <TelemetryDashboard />

      {/* Founder Story -- ONYX-INK contrast section */}
      <section id="lab" className="relative py-28 md:py-40 px-5 sm:px-8 bg-[#0a0a0a] text-[#efede3] overflow-hidden">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16">
            {/* Left: Profile Mark */}
            <div className="flex-shrink-0 flex flex-col items-center gap-4">
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-[#efede3]/8 flex items-center justify-center ring-1 ring-[#efede3]/10 ring-offset-4 ring-offset-[#0a0a0a]">
                <img
                  src="/gar-logo.png"
                  alt="Gar AI Labs Logo"
                  className="w-14 md:w-16 filter invert opacity-70"
                />
              </div>
              <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#efede3]/30">
                The Lab
              </span>
            </div>

            {/* Right: Editorial Text */}
            <div className="space-y-6 text-center md:text-left">
              <h2
                className="font-serif text-[#efede3] leading-[1.15] tracking-tight"
                style={{ fontSize: "clamp(1.5rem, 3vw, 2.25rem)" }}
              >
                Founder Story
              </h2>
              <p className="text-base sm:text-lg text-[#efede3]/60 leading-relaxed max-w-xl">
                As a student builder passionate about meaningful technology, I develop
                projects that solve real problems in my community -- from market analysis
                tools to campus trading platforms. Each is built with curiosity, rigor,
                and a commitment to open research.
              </p>

              {/* Social Logo Buttons Row */}
              <div className="flex items-center justify-center md:justify-start gap-3 pt-2">
                <a
                  href={SOCIAL.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  title="GitHub"
                  className="w-10 h-10 rounded-full bg-[#efede3]/8 hover:bg-[#efede3] text-[#efede3] hover:text-[#0a0a0a] flex items-center justify-center transition-all duration-300 border border-[#efede3]/10 hover:border-transparent hover:scale-105"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                  </svg>
                </a>
                <a
                  href={SOCIAL.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                  className="w-10 h-10 rounded-full bg-[#efede3]/8 hover:bg-[#efede3] text-[#efede3] hover:text-[#0a0a0a] flex items-center justify-center transition-all duration-300 border border-[#efede3]/10 hover:border-transparent hover:scale-105"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
                  </svg>
                </a>
                <a
                  href={SOCIAL.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X / Twitter"
                  title="X / Twitter"
                  className="w-10 h-10 rounded-full bg-[#efede3]/8 hover:bg-[#efede3] text-[#efede3] hover:text-[#0a0a0a] flex items-center justify-center transition-all duration-300 border border-[#efede3]/10 hover:border-transparent hover:scale-105"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
      <Footer />
    </main>
  );
}