import type { JSX } from "react";
import { Header } from "@/components/layout/Header";
import { SplitFooter } from "@/components/layout/SplitFooter";
import { HeroSection } from "@/features/home/components/HeroSection";
import { StatsPhilosophySection } from "@/features/home/components/StatsPhilosophySection";
import { ServicesGridSection } from "@/features/home/components/ServicesGridSection";
import { PrinciplesAccordionSection } from "@/features/home/components/PrinciplesAccordionSection";
import { ProjectsSection } from "@/features/home/components/ProjectsSection";
import { CtaBannerSection } from "@/features/home/components/CtaBannerSection";

export function HomeView(): JSX.Element {
  return (
    <div className="relative flex min-h-screen flex-col bg-[#F4F4F2] text-[#1C1C1C]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#E65132] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-bold focus:text-[#FFFFFF]"
      >
        SKIP TO MAIN CONTENT
      </a>

      <Header />

      <main id="main-content" className="flex-1">
        <HeroSection />
        <StatsPhilosophySection />
        <ServicesGridSection />
        <PrinciplesAccordionSection />
        <ProjectsSection />
        <CtaBannerSection />
      </main>

      <SplitFooter />
    </div>
  );
}
