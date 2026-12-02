import { Suspense, type JSX } from "react";
import { BlueprintGrid } from "@/components/shared/BlueprintGrid";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { SectionErrorBoundary } from "@/components/shared/ErrorBoundary";
import { ProjectsExplorer } from "@/features/projects/components/ProjectsExplorer";
import { FEATURED_PROJECTS } from "@/features/projects/data/projectsData";

function ProjectsFallbackSkeleton(): JSX.Element {
  return (
    <div className="space-y-8" aria-busy="true">
      <div className="h-16 w-full border-y border-[#1C1C1C] bg-[#C8C8C8]/25" />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {FEATURED_PROJECTS.slice(0, 3).map((item) => (
          <div
            key={item.id}
            className="aspect-[4/4.2] w-full border border-[#1C1C1C] bg-[#FFFFFF] p-6"
          >
            <div className="aspect-[4/3] w-full bg-[#C8C8C8]/40" />
            <div className="mt-4 h-6 w-2/3 bg-[#C8C8C8]/50" />
            <div className="mt-2 h-4 w-full bg-[#C8C8C8]/35" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProjectsSection(): JSX.Element {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative border-b border-[#1C1C1C] bg-[#F4F4F2] py-14 sm:py-20 lg:py-28 2xl:py-32"
    >
      <BlueprintGrid tone="light" />
      <div className="relative z-10 mx-auto max-w-[1920px] px-4 sm:px-8 lg:px-12 2xl:px-16">
        <div
          id="projects-heading"
          className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <SectionHeader
            index="04"
            eyebrow="DEPLOYED PROJECTS"
            title="GOOD IDEAS. GREAT EXECUTION."
            description="A collection of websites, applications, brand identities, and creative work built through thoughtful design, technology, and attention to detail."
          />

          <p className="font-mono text-xs tracking-[0.16em] text-[#1C1C1C]/70 uppercase">
            OUR WORK // SELECTED PROJECTS
          </p>
        </div>

        <SectionErrorBoundary sectionName="PROJECTS ARCHIVE">
          <Suspense fallback={<ProjectsFallbackSkeleton />}>
            <ProjectsExplorer />
          </Suspense>
        </SectionErrorBoundary>
      </div>
    </section>
  );
}
