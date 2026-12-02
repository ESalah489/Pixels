"use client";

import type { JSX } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChamferedBox } from "@/components/shared/ChamferedBox";
import { BlueprintGrid } from "@/components/shared/BlueprintGrid";
import { ServiceWireframe } from "@/assets/ServiceWireframes";
import { cn } from "@/utils/cn";
import type { ServiceItem } from "@/types";

export interface ServiceCardItemProps {
  readonly service: ServiceItem;
  readonly indexOrder: number;
}

export function ServiceCardItem({
  service,
  indexOrder,
}: ServiceCardItemProps): JSX.Element {
  const prefersReducedMotion = useReducedMotion();
  const isFeatured = Boolean(service.featured);

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: 0.38,
        delay: prefersReducedMotion ? 0 : indexOrder * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex flex-col gap-2.5"
    >
      {/* Main Chamfered Card */}
      <ChamferedBox
        as="article"
        chamfer="tr-bl"
        chamferSize="24px"
        className={cn(
          "relative flex flex-1 flex-col justify-between p-5 transition-all duration-200 group-hover:shadow-lg sm:p-7 xl:p-8 2xl:p-10",
          isFeatured
            ? "on-terracotta bg-terracotta text-[#FFFFFF] hover:bg-[#1C1C1C] hover:text-[#FFFFFF]"
            : "bg-[#1C1C1C] text-[#FFFFFF] hover:bg-terracotta hover:text-[#FFFFFF]",
        )}
      >
        {/* + icon in the card */}
        <BlueprintGrid
          tone={isFeatured ? "white" : "dark"}
          showCorners
          className={isFeatured ? "opacity-40" : "opacity-75"}
        />

        <div className="relative z-10 flex items-center justify-between border-b border-[#FFFFFF]/30 pb-3.5 font-mono text-[11px] font-bold tracking-[0.16em] text-[#FFFFFF] sm:text-xs">
          <span>MODULE // {service.index}</span>
          <span>ACTIVE</span>
        </div>

        {/* SVGs or Images */}
        <div className="relative z-10 my-5 flex items-center justify-center border border-[#FFFFFF]/15 py-2 transition-transform duration-300 group-hover:scale-[1.04] sm:my-6 2xl:my-8">
          <ServiceWireframe
            kind={service.wireframe}
            strokeColor="#FFFFFF"
            className="h-24 w-36 text-[#FFFFFF] sm:h-28 sm:w-40 xl:h-32 xl:w-44 2xl:h-36 2xl:w-48"
          />
        </div>

        <div className="relative z-10 space-y-3">
          <h3 className="font-display text-xl font-bold tracking-tight text-[#FFFFFF] uppercase sm:text-2xl 2xl:text-3xl">
            {service.title}
          </h3>
          <p
            className={cn(
              "font-sans text-[13px] leading-relaxed sm:text-sm 2xl:text-[15px]",
              isFeatured ? "text-[#FFFFFF]" : "text-[#C8C8C8]",
            )}
          >
            {service.description}
          </p>

          <ul className="flex flex-wrap gap-1.5 pt-2">
            {service.specs.map((spec) => (
              <li
                key={spec}
                className={cn(
                  "px-2 py-1 font-mono text-[10px] font-semibold tracking-[0.11em] uppercase",
                  isFeatured
                    ? "border border-[#FFFFFF] text-[#FFFFFF]"
                    : "border border-[#FFFFFF]/25 text-[#C8C8C8]",
                )}
              >
                {spec}
              </li>
            ))}
          </ul>
        </div>
      </ChamferedBox>

      {/* Paired Chamfered Bottom Caption Tag */}
      <ChamferedBox
        chamfer="br"
        chamferSize="14px"
        className={cn(
          "flex items-center justify-between gap-2 px-3.5 py-2.5 font-mono text-[10px] font-bold tracking-[0.14em] uppercase transition-colors duration-200 sm:px-4 sm:text-[11px]",
          isFeatured
            ? "bg-terracotta text-[#FFFFFF] group-hover:bg-[#1C1C1C] group-hover:text-[#FFFFFF]"
            : "border border-[#1C1C1C] bg-[#C8C8C8]/55 text-[#1C1C1C] group-hover:bg-terracotta group-hover:text-[#FFFFFF]",
        )}
      >
        <span className="truncate">{service.tag}</span>
        <span className="shrink-0">[{service.index}]</span>
      </ChamferedBox>
    </motion.div>
  );
}
