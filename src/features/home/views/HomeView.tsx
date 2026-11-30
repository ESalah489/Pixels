import type { JSX } from "react";
import { HeroSection } from "@/features/home/components/HeroSection";
import { StatsPhilosophySection } from "@/features/home/components/StatsPhilosophySection";
import { ServicesGridSection } from "@/features/home/components/ServicesGridSection";
import { PrinciplesAccordionSection } from "@/features/home/components/PrinciplesAccordionSection";
import { ProjectsSection } from "@/features/home/components/ProjectsSection";
import { FoundersSection } from "@/features/home/components/FoundersSection";
import { FaqAccordionSection } from "@/features/home/components/FaqAccordionSection";
import { CtaBannerSection } from "@/features/home/components/CtaBannerSection";

export function HomeView(): JSX.Element {
  return (
    <main id="main-content" className="flex-1 bg-[#F4F4F2] text-[#1C1C1C]">
      <HeroSection />
      <StatsPhilosophySection />
      <ServicesGridSection />
      <PrinciplesAccordionSection />
      <ProjectsSection />
      <FoundersSection />
      <FaqAccordionSection />
      <CtaBannerSection />
    </main>
  );
}
