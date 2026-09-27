import type { Metadata } from "next";
import { ProjectRoute } from "@/components/portfolio/CaseStudyPage";

export const metadata: Metadata = {
  title: "AgriVil Market",
  description: "A direct agricultural marketplace connecting smallholder farms with campus communities.",
};

export default function AgriVilPage() {
  return <ProjectRoute slug="agrivil" />;
}
