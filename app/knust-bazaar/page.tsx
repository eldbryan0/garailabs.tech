import type { Metadata } from "next";
import { ProjectRoute } from "@/components/portfolio/CaseStudyPage";

export const metadata: Metadata = {
  title: "KNUST Bazaar",
  description: "A verified student marketplace for goods, services, and academic equipment.",
};

export default function KnustBazaarPage() {
  return <ProjectRoute slug="knust-bazaar" />;
}
