import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import OnyxOracleIntegration from "@/components/OnyxOracleIntegration";
import ScrollMorphHeroSection from "@/components/ScrollMorphHeroSection";
import CoverFlowSection from "@/components/portfolio/CoverFlowSection";
import ProjectNavigator from "@/components/portfolio/ProjectNavigator";
import FounderAndStudio from "@/components/portfolio/FounderAndStudio";
import ContactSection from "@/components/portfolio/ContactSection";
import PortfolioFooter from "@/components/portfolio/PortfolioFooter";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <OnyxOracleIntegration />
      <ScrollMorphHeroSection />
      <ProjectNavigator />
      <CoverFlowSection />
      <FounderAndStudio />
      <ContactSection />
      <PortfolioFooter />
    </main>
  );
}
