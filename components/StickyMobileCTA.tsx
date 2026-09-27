"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";

export default function StickyMobileCTA() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (dismissed) return;

      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const windowHeight = window.innerHeight;

      // Reveal past the hero section, hide when nearing the footer or contact section
      const nearBottom = scrollY + windowHeight >= docHeight - 400;
      if (scrollY > 320 && !nearBottom) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [dismissed]);

  if (dismissed) return null;

  return (
    <aside
      aria-label="Quick Actions"
      className={`lg:hidden fixed bottom-5 left-4 right-4 z-40 transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        visible ? "translate-y-0 opacity-100 pointer-events-auto" : "translate-y-12 opacity-0 pointer-events-none"
      }`}
    >
      <div className="bg-[#0a0a0a]/90 text-[#efede3] backdrop-blur-xl rounded-full py-2 px-4 shadow-2xl border border-white/10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 pl-1 min-w-0">
          <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#efede3] truncate">
            Gar AI Labs
          </span>
          <span className="text-[10px] font-mono text-[#efede3]/40 hidden sm:inline">&middot; 24h reply</span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/#case-studies"
            className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#efede3]/70 hover:text-white px-2 py-1 transition-colors"
          >
            Studies
          </Link>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#FAFAFA] text-[#0a0a0a] text-[11px] font-mono font-bold uppercase tracking-wider hover:bg-white transition-all active:scale-95 shadow-sm"
          >
            <span>Contact</span>
            <ArrowRight className="w-3 h-3 text-[#0a0a0a]" />
          </Link>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            className="p-1 text-[#efede3]/40 hover:text-[#efede3] transition-colors shrink-0"
            aria-label="Close sticky bar"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
}
