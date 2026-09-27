import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollMorphHeroSection from "@/components/ScrollMorphHeroSection";
import ProjectNavigator from "@/components/portfolio/ProjectNavigator";

export const metadata = {
  title: "Studio",
  description: "Research, spatial interfaces, and browser experiments from Gar AI Labs.",
};

export default function StudioPage() {
  return (
    <main className="studio-page">
      <Navbar />
      <section className="studio-masthead">
        <div className="gar-container">
          <Link href="/" className="gar-back-link"><ArrowLeft width={16} height={16} /> Home</Link>
          <p className="gar-overline">Gar AI Studio / Kumasi</p>
          <h1>Research you can move, inspect, and question.</h1>
          <div className="studio-masthead-foot">
            <p>The studio is where product work meets unfinished questions: spatial interfaces, generative form, and the systems underneath both.</p>
            <span>Scroll to explore ↓</span>
          </div>
        </div>
      </section>
      <ProjectNavigator />
      <section className="studio-statement">
        <div className="gar-container">
          <p className="gar-overline">Working principle</p>
          <blockquote>“A prototype is useful when it makes one hard thing easier to see.”</blockquote>
          <p>Every study starts with a constraint, not a visual effect. The result may be an interface, a model, a motion system, or a small tool that makes the next decision clearer.</p>
        </div>
      </section>
      <ScrollMorphHeroSection />
      <section className="studio-invitation">
        <div className="gar-container">
          <div><p className="gar-overline">Open invitation</p><h2>Bring the difficult question.</h2></div>
          <Link href="/#contact">Start a conversation <ArrowUpRight width={18} height={18} /></Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}
