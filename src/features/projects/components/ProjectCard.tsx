"use client";

import type { JSX } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ChamferedBox } from "@/components/shared/ChamferedBox";
import type { ProjectItem } from "@/types";

export interface ProjectCardProps {
  readonly project: ProjectItem;
  readonly onInspect: (project: ProjectItem) => void;
}

export function ProjectCard({
  project,
  onInspect,
}: ProjectCardProps): JSX.Element {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      layout={!prefersReducedMotion}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.98 }}
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <ChamferedBox
        as="article"
        chamfer="tr-bl"
        chamferSize="24px"
        className="group flex h-full flex-col border border-[#1C1C1C] bg-[#FFFFFF] transition-all duration-200 hover:border-[#E65132] hover:shadow-lg"
      >
        {/* Explicit 4/3 aspect ratio prevents Cumulative Layout Shift (CLS = 0.00) */}
        <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#1C1C1C] bg-[#1C1C1C]">
          <Image
            src={project.imageSrc}
            alt={project.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            placeholder="blur"
            blurDataURL={project.blurDataURL}
            className="object-cover grayscale contrast-125 transition-transform duration-500 group-hover:scale-105"
          />

          <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5 sm:gap-2">
            <span className="bg-[#1C1C1C] px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.15em] text-[#FFFFFF] uppercase">
              {project.code}
            </span>
            <span className="bg-[#E65132] px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.15em] text-[#FFFFFF] uppercase">
              {project.category}
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
          <div>
            <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.13em] text-[#1C1C1C]/65 uppercase sm:text-[11px]">
              <span className="truncate">{project.location}</span>
              <span className="shrink-0">{project.year}</span>
            </div>

            <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-[#1C1C1C] uppercase transition-colors duration-200 group-hover:text-[#E65132] sm:text-2xl">
              {project.title}
            </h3>

            <p className="mt-2.5 font-mono text-xs leading-relaxed text-[#1C1C1C]/80">
              {project.summary}
            </p>
          </div>

          <div className="mt-5 border-t border-[#C8C8C8] pt-4 sm:mt-6">
            <div className="mb-4 grid grid-cols-3 gap-1.5 sm:gap-2">
              {project.metrics.map((metric) => (
                <div key={metric.label} className="bg-[#F4F4F2] p-2">
                  <span className="block truncate font-mono text-[9px] tracking-[0.1em] text-[#1C1C1C]/60 uppercase">
                    {metric.label}
                  </span>
                  <span className="font-display text-xs font-bold text-[#1C1C1C] sm:text-sm">
                    {metric.value}
                  </span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onInspect(project)}
              aria-label={`Inspect technical dossier for ${project.title}`}
              className="focus-white inline-flex h-11 w-full cursor-pointer items-center justify-between bg-[#1C1C1C] px-4 font-mono text-xs font-bold tracking-[0.15em] text-[#FFFFFF] uppercase transition-colors duration-200 group-hover:bg-[#E65132]"
            >
              <span className="text-[#FFFFFF]">INSPECT DOSSIER</span>
              <ArrowUpRight
                className="h-4 w-4 text-[#FFFFFF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </ChamferedBox>
    </motion.div>
  );
}
