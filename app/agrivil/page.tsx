import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowLeft, ShoppingBag, Truck, Users, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "AgriVil Market -- Gar AI Labs",
  description:
    "AgriVil Market: Direct-to-consumer campus agricultural marketplace connecting local farms in Ghana directly with student communities.",
};

export default function AgriVilPage() {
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
              Live Marketplace
            </span>
            <span className="text-xs font-mono text-[#62605b] uppercase tracking-widest">
              Agri-Tech &amp; Campus Logistics
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-serif font-bold text-[#0a0a0a] tracking-tight leading-tight">
            AGRIVIL MARKET
          </h1>

          <p className="text-lg sm:text-xl text-[#3a3a34] max-w-3xl leading-relaxed font-medium">
            Connecting local smallholder farmers in Ghana directly with university campus communities -- eliminating unnecessary middlemen and delivering fresh, affordable farm produce in under 24 hours.
          </p>
        </div>

        {/* Metric Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-6 rounded-2xl bg-[#0a0a0a] text-[#efede3] shadow-md space-y-2">
            <div className="flex items-center gap-2 text-xs text-[#efede3]/80 font-mono uppercase tracking-wider">
              <Users className="w-4 h-4 text-[#efede3]" /> Farm Partners
            </div>
            <div className="text-3xl font-bold text-[#efede3]">45+ Farms</div>
            <p className="text-xs text-[#efede3]/70">Direct producer relationships across regions</p>
          </div>

          <div className="p-6 rounded-2xl bg-[#0a0a0a] text-[#efede3] shadow-md space-y-2">
            <div className="flex items-center gap-2 text-xs text-[#efede3]/80 font-mono uppercase tracking-wider">
              <Truck className="w-4 h-4 text-[#efede3]" /> Delivery Target
            </div>
            <div className="text-3xl font-bold text-[#efede3]">&lt; 24 Hours</div>
            <p className="text-xs text-[#efede3]/70">Harvested to student doorsteps</p>
          </div>

          <div className="p-6 rounded-2xl bg-[#0a0a0a] text-[#efede3] shadow-md space-y-2">
            <div className="flex items-center gap-2 text-xs text-[#efede3]/80 font-mono uppercase tracking-wider">
              <ShoppingBag className="w-4 h-4 text-[#efede3]" /> Middleman Savings
            </div>
            <div className="text-3xl font-bold text-[#efede3]">25% - 35%</div>
            <p className="text-xs text-[#efede3]/70">Reduced food costs for campus buyers</p>
          </div>
        </div>

        {/* Features Specs */}
        <div className="p-8 sm:p-10 rounded-3xl bg-white border border-[#0a0a0a]/10 shadow-sm space-y-6">
          <h2 className="text-2xl font-bold text-[#0a0a0a]">Platform Highlights</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-bold text-sm text-[#0a0a0a]">
                <CheckCircle2 className="w-4 h-4 text-[#0a0a0a] shrink-0" />
                <span>Zero-Middleman Supply Chain</span>
              </div>
              <p className="text-xs text-[#62605b] leading-relaxed pl-6">
                Direct transactions ensure local smallholders retain maximum value for their harvests while lowering food prices for students.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 font-bold text-sm text-[#0a0a0a]">
                <CheckCircle2 className="w-4 h-4 text-[#0a0a0a] shrink-0" />
                <span>Low-Bandwidth Mobile Interface</span>
              </div>
              <p className="text-xs text-[#62605b] leading-relaxed pl-6">
                Designed specifically for mobile responsiveness and minimal bandwidth usage across varying network conditions.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 font-bold text-sm text-[#0a0a0a]">
                <CheckCircle2 className="w-4 h-4 text-[#0a0a0a] shrink-0" />
                <span>Real-Time Group Ordering</span>
              </div>
              <p className="text-xs text-[#62605b] leading-relaxed pl-6">
                Students can pool orders by residence hall to optimize batch deliveries and reduce individual transit costs.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 font-bold text-sm text-[#0a0a0a]">
                <CheckCircle2 className="w-4 h-4 text-[#0a0a0a] shrink-0" />
                <span>Transparent Quality Ratings</span>
              </div>
              <p className="text-xs text-[#62605b] leading-relaxed pl-6">
                Community feedback systems build long-term trust between agricultural suppliers and buyers.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
