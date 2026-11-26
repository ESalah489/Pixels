"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useState, type JSX } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  parseAsString,
  parseAsStringLiteral,
  useQueryState,
} from "paramsync/next";
import {
  FEATURED_PROJECTS,
  PROJECT_CATEGORIES,
} from "@/features/projects/data/projectsData";
import { ProjectCard } from "@/features/projects/components/ProjectCard";
import { useUiStore } from "@/store/useUiStore";
import { cn } from "@/utils/cn";
import type { ProjectItem } from "@/types";

const LazyProjectModal = dynamic(
  () => import("@/features/projects/components/ProjectModal"),
  { ssr: false },
);

const categoryParser =
  parseAsStringLiteral(PROJECT_CATEGORIES).withDefault("ALL");

export function ProjectsExplorer(): JSX.Element {
  const prefersReducedMotion = useReducedMotion();

  const [activeCategory, setActiveCategory] = useQueryState(
    "category",
    categoryParser,
    {
      history: "replace",
      scroll: false,
    },
  );

  const [activeProjectParam, setActiveProjectParam] = useQueryState(
    "project",
    parseAsString,
    {
      history: "replace",
      scroll: false,
    },
  );

  const setSelectedProjectId = useUiStore((s) => s.setSelectedProjectId);

  const selectedProject: ProjectItem | null = useMemo(() => {
    if (!activeProjectParam) return null;
    return (
      FEATURED_PROJECTS.find((item) => item.id === activeProjectParam) ?? null
    );
  }, [activeProjectParam]);

  const [hasOpenedModal, setHasOpenedModal] = useState(false);

  useEffect(() => {
    setSelectedProjectId(selectedProject ? selectedProject.id : null);
    if (selectedProject) {
      setHasOpenedModal(true);
    }
  }, [selectedProject, setSelectedProjectId]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "ALL") {
      return FEATURED_PROJECTS;
    }
    return FEATURED_PROJECTS.filter(
      (project) => project.category === activeCategory,
    );
  }, [activeCategory]);

  const handleInspect = (project: ProjectItem): void => {
    setActiveProjectParam(project.id);
  };

  const handleCloseModal = (): void => {
    setActiveProjectParam(null);
  };

  return (
    <div className="space-y-7 sm:space-y-8">
      {/* URL-Synchronized Category Filter Bar via paramsync */}
      <div className="flex flex-col justify-between gap-4 border-y border-[#1C1C1C] py-4 md:flex-row md:items-center">
        <div
          role="tablist"
          aria-label="Filter featured projects by sector"
          className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            const count =
              category === "ALL"
                ? FEATURED_PROJECTS.length
                : FEATURED_PROJECTS.filter((p) => p.category === category)
                    .length;

            return (
              <motion.button
                key={category}
                role="tab"
                type="button"
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "inline-flex h-10 cursor-pointer items-center justify-between gap-2 px-3 font-mono text-[11px] font-bold tracking-[0.14em] uppercase transition-colors duration-200 sm:h-11 sm:justify-center sm:gap-2.5 sm:px-4 sm:text-xs",
                  isSelected
                    ? "bg-terracotta text-[#FFFFFF] focus-white"
                    : "border border-[#1C1C1C] bg-[#F4F4F2] text-[#1C1C1C] hover:bg-[#1C1C1C] hover:text-[#FFFFFF]",
                )}
              >
                <span className={isSelected ? "text-[#FFFFFF]" : undefined}>
                  {category}
                </span>
                <span
                  className={cn(
                    "px-1.5 py-0.5 text-[10px]",
                    isSelected
                      ? "bg-[#FFFFFF]/20 text-[#FFFFFF]"
                      : "bg-[#C8C8C8]/60 text-[#1C1C1C]",
                  )}
                >
                  0{count}
                </span>
              </motion.button>
            );
          })}
        </div>

        <p className="font-mono text-[10px] tracking-[0.15em] text-[#1C1C1C]/70 uppercase sm:text-[11px]">
          URL SYNC // ?CATEGORY={activeCategory} ({filteredProjects.length}{" "}
          RECORDS)
        </p>
      </div>

      {/* Monochrome Chamfered Cards Grid with Light Framer Motion Filtering */}
      <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onInspect={handleInspect}
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Lazy-Loaded Off-Screen Project Detail Modal with Full Enter & Exit Animations */}
      {hasOpenedModal ? (
        <LazyProjectModal
          project={selectedProject}
          onClose={handleCloseModal}
        />
      ) : null}
    </div>
  );
}
