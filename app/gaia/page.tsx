import type { Metadata } from "next";
import { ProjectRoute } from "@/components/portfolio/CaseStudyPage";

export const metadata: Metadata = {
  title: "GAIA Organism",
  description: "An evidence-gated quantitative machine-learning system for market microstructure research.",
};

export default function GaiaPage() {
  return <ProjectRoute slug="gaia" />;
}
