import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowLeft, Repeat, ShieldCheck, Users, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "KNUST Bazaar -- Gar AI Labs",
  description:
    "KNUST Bazaar: A mobile-first campus peer-to-peer marketplace built for university students.",
};

export default function KnustBazaarPage() {
  return (
    <main className="min-h-screen bg-[#efede3] text-[#0a0a0a] selection:bg-[#0a0a0a] selection:text-[#efede3]">
      <Navbar />

      <section className="pt-32 pb-20 px-4 sm:px-6 md:px-8 max-w-6xl mx-auto space-y-12">
        {/* Back navigation link */}
        <div>
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0a0a0a] hover:opacity-70 transition-opacity font-mono"
          >
            <ArrowLeft className="w-4 h-4 text-[#0a0a0a]" /> Back to Showcase
          </Link>
        </div>

        {/* Hero Header */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3.5 py-1 rounded-full bg-[#0a0a0a]/10 border border-[#0a0a0a]/15 text-[#0a0a0a] text-xs font-mono font-semibold">
              Active Ecosystem
            </span>
            <span className="text-xs font-mono text-[#62605b] uppercase tracking-widest">
              Campus Micro-Economy Network
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-serif font-bold text-[#0a0a0a] tracking-tight leading-tight">
            KNUST BAZAAR
          </h1>

          <p className="text-lg sm:text-xl text-[#3a3a34] max-w-3xl leading-relaxed font-medium">
            A fast, safe campus trading network built for university students to exchange goods, services, electronics, and academic materials seamlessly.
          </p>
        </div>

        {/* Metric Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-6 rounded-2xl bg-[#0a0a0a] text-[#efede3] shadow-md space-y-2">
            <div className="flex items-center gap-2 text-xs text-[#efede3]/80 font-mono uppercase tracking-wider">
              <Users className="w-4 h-4 text-[#efede3]" /> Active Student Traders
            </div>
            <div className="text-3xl font-bold text-[#efede3]">3,200+</div>
            <p className="text-xs text-[#efede3]/70">Verified campus community members</p>
          </div>

          <div className="p-6 rounded-2xl bg-[#0a0a0a] text-[#efede3] shadow-md space-y-2">
            <div className="flex items-center gap-2 text-xs text-[#efede3]/80 font-mono uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-[#efede3]" /> Trust Score
            </div>
            <div className="text-3xl font-bold text-[#efede3]">99.4%</div>
            <p className="text-xs text-[#efede3]/70">Verified student trade completions</p>
          </div>

          <div className="p-6 rounded-2xl bg-[#0a0a0a] text-[#efede3] shadow-md space-y-2">
            <div className="flex items-center gap-2 text-xs text-[#efede3]/80 font-mono uppercase tracking-wider">
              <Repeat className="w-4 h-4 text-[#efede3]" /> Average Transaction Time
            </div>
            <div className="text-3xl font-bold text-[#efede3]">&lt; 15 Minutes</div>
            <p className="text-xs text-[#efede3]/70">Campus-wide pickup &amp; exchange</p>
          </div>
        </div>

        {/* Features Specs */}
        <div className="p-8 sm:p-10 rounded-3xl bg-white border border-[#0a0a0a]/10 shadow-sm space-y-6">
          <h2 className="text-2xl font-bold text-[#0a0a0a]">Key Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-bold text-sm text-[#0a0a0a]">
                <CheckCircle2 className="w-4 h-4 text-[#0a0a0a] shrink-0" />
                <span>Verified Student Identity</span>
              </div>
              <p className="text-xs text-[#62605b] leading-relaxed pl-6">
                Institutional ID verification creates a trusted network where buyers and sellers are recognized campus peers.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 font-bold text-sm text-[#0a0a0a]">
                <CheckCircle2 className="w-4 h-4 text-[#0a0a0a] shrink-0" />
                <span>Mobile-First Peer-to-Peer Trading</span>
              </div>
              <p className="text-xs text-[#62605b] leading-relaxed pl-6">
                Lightweight mobile web architecture designed for rapid listing, chat, and location-based meetup scheduling.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 font-bold text-sm text-[#0a0a0a]">
                <CheckCircle2 className="w-4 h-4 text-[#0a0a0a] shrink-0" />
                <span>Academic Tool Swap &amp; Rental</span>
              </div>
              <p className="text-xs text-[#62605b] leading-relaxed pl-6">
                Dedicated categories for lab coats, engineering tools, textbooks, and laptops to minimize semester overhead costs.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 font-bold text-sm text-[#0a0a0a]">
                <CheckCircle2 className="w-4 h-4 text-[#0a0a0a] shrink-0" />
                <span>Safe Meetup Zone Locator</span>
              </div>
              <p className="text-xs text-[#62605b] leading-relaxed pl-6">
                Highlights verified, high-visibility campus meetup spots for secure physical exchanges.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
