import { IntroAnimation } from "@/components/ui/scroll-morph-hero";

export default function ScrollMorphHeroSection() {
  return (
    <section id="vision-morph" className="vision-morph-section" aria-label="Scroll morph motion study">
      <h2 className="sr-only">A visual study that changes shape as you move</h2>
      <IntroAnimation />
    </section>
  );
}
