import Link from "next/link";

const SOCIAL = {
  linkedin: "https://www.linkedin.com/in/ewoke-lenny-bryan",
  github: "https://github.com/dbryan-tech",
  x: "https://x.com/el_dbryan",
  email: "mailto:garailabs@gmail.com",
};

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] text-[#efede3] pt-20 pb-12 px-6 sm:px-10 border-t border-[#efede3]/10">
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Top Anthropic-style Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Mission & Brand (Col 1-5) */}
          <div className="md:col-span-5 space-y-5">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-9 h-9 rounded-xl bg-[#efede3] flex items-center justify-center p-2 transition-transform duration-300 group-hover:scale-105">
                <img src="/gar-logo.png" alt="Gar AI Labs" className="w-full h-full object-contain" />
              </div>
              <span className="text-xl tracking-tight text-[#efede3]">
                <span className="font-serif italic">gar</span>
                <span className="font-bold">ailabs</span>
              </span>
            </Link>

            <p className="text-sm text-[#efede3]/50 leading-relaxed max-w-sm font-normal">
              Gar AI Labs exists to develop artificial intelligence that is research-driven, rigorous, and beneficial. Our models are evidence-gated, our methods documented, and our products built to solve real-world problems.
            </p>

            {/* Logo Buttons Row instead of text names */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={SOCIAL.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 rounded-full bg-[#efede3]/8 hover:bg-[#efede3] text-[#efede3] hover:text-[#0a0a0a] flex items-center justify-center transition-all duration-300 border border-[#efede3]/10 hover:border-transparent"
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
                className="w-10 h-10 rounded-full bg-[#efede3]/8 hover:bg-[#efede3] text-[#efede3] hover:text-[#0a0a0a] flex items-center justify-center transition-all duration-300 border border-[#efede3]/10 hover:border-transparent"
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
                className="w-10 h-10 rounded-full bg-[#efede3]/8 hover:bg-[#efede3] text-[#efede3] hover:text-[#0a0a0a] flex items-center justify-center transition-all duration-300 border border-[#efede3]/10 hover:border-transparent"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>

              <a
                href={SOCIAL.email}
                aria-label="Email"
                className="w-10 h-10 rounded-full bg-[#efede3]/8 hover:bg-[#efede3] text-[#efede3] hover:text-[#0a0a0a] flex items-center justify-center transition-all duration-300 border border-[#efede3]/10 hover:border-transparent"
              >
                <svg className="w-4 h-4 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="16" x="2" y="4" rx="2"/>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Navigation Link Columns (Col 6-12) */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            
            {/* Column 1: Research & Models */}
            <div className="space-y-4">
              <h4 className="text-[10px] font-mono font-semibold uppercase tracking-[0.2em] text-[#efede3]/40">
                Research &amp; Models
              </h4>
              <ul className="space-y-2.5 text-xs text-[#efede3]/60 font-medium">
                <li>
                  <Link href="/gaia" className="hover:text-[#efede3] transition-colors duration-200">
                    GAIA Organism
                  </Link>
                </li>
                <li>
                  <Link href="/#telemetry" className="hover:text-[#efede3] transition-colors duration-200">
                    Conformal Gating
                  </Link>
                </li>
                <li>
                  <Link href="/#telemetry" className="hover:text-[#efede3] transition-colors duration-200">
                    CUSUM Event Sampling
                  </Link>
                </li>
                <li>
                  <Link href="/#telemetry" className="hover:text-[#efede3] transition-colors duration-200">
                    ROCm Hardware Engine
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 2: Shipped Products */}
            <div className="space-y-4">
              <h4 className="text-[10px] font-mono font-semibold uppercase tracking-[0.2em] text-[#efede3]/40">
                Ecosystem
              </h4>
              <ul className="space-y-2.5 text-xs text-[#efede3]/60 font-medium">
                <li>
                  <Link href="/agrivil" className="hover:text-[#efede3] transition-colors duration-200">
                    AgriVil Market
                  </Link>
                </li>
                <li>
                  <Link href="/knust-bazaar" className="hover:text-[#efede3] transition-colors duration-200">
                    KNUST Bazaar
                  </Link>
                </li>
                <li>
                  <Link href="/studio" className="hover:text-[#efede3] transition-colors duration-200">
                    Gar AI Studio
                  </Link>
                </li>
                <li>
                  <Link href="/#capabilities" className="hover:text-[#efede3] transition-colors duration-200">
                    Open Research
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Navigation */}
            <div className="space-y-4">
              <h4 className="text-[10px] font-mono font-semibold uppercase tracking-[0.2em] text-[#efede3]/40">
                Navigation
              </h4>
              <ul className="space-y-2.5 text-xs text-[#efede3]/60 font-medium">
                <li>
                  <Link href="/" className="hover:text-[#efede3] transition-colors duration-200">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/#work" className="hover:text-[#efede3] transition-colors duration-200">
                    Work Showcase
                  </Link>
                </li>
                <li>
                  <Link href="/#lab" className="hover:text-[#efede3] transition-colors duration-200">
                    The Lab
                  </Link>
                </li>
                <li>
                  <Link href="/#contact" className="hover:text-[#efede3] transition-colors duration-200">
                    Get in Touch
                  </Link>
                </li>
              </ul>
            </div>

          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#efede3]/8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-[#efede3]/30 font-mono">
          <div className="flex items-center gap-2">
            <img src="/gar-logo.png" alt="" className="w-3.5 h-3.5 object-contain filter invert opacity-50" />
            <span>&copy; {new Date().getFullYear()} Gar AI Labs. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-6">
            <span className="hover:text-[#efede3]/60 transition-colors">Privacy Policy</span>
            <span className="hover:text-[#efede3]/60 transition-colors">Terms of Service</span>
            <span className="hover:text-[#efede3]/60 transition-colors">garailabs.tech</span>
          </div>
        </div>
      </div>
    </footer>
  );
}