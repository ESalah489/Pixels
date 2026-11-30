"use client";

import { useEffect, useRef, useState, type JSX, type ReactNode } from "react";
import { Plus } from "lucide-react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import {
  animateAccordionItem,
  syncAccordionIcon,
} from "@/lib/accordion-motion";
import { cn } from "@/utils/cn";

export interface AccordionEntry {
  readonly id: string;
  readonly index: string;
  readonly code: string;
  readonly title: string;
  readonly content: ReactNode;
}

export interface AccordionProps {
  readonly items: readonly AccordionEntry[];
  readonly activeId: string;
  readonly onSelect: (id: string) => void;
}

export function Accordion({
  items,
  activeId,
  onSelect,
}: AccordionProps): JSX.Element {
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const panelRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const innerRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const iconRefs = useRef<Record<string, HTMLSpanElement | null>>({});
  const isInitialMountRef = useRef<boolean>(true);
  // Frozen on first render so React never touches panel height again (GSAP owns it).
  const [initialActiveId] = useState<string>(activeId);

  useEffect(() => {
    const isFirstRun = isInitialMountRef.current;
    isInitialMountRef.current = false;

    items.forEach((item) => {
      const isOpen = item.id === activeId;
      if (isFirstRun) {
        syncAccordionIcon(iconRefs.current[item.id] ?? null, isOpen);
        return;
      }
      animateAccordionItem(
        {
          panel: panelRefs.current[item.id] ?? null,
          inner: innerRefs.current[item.id] ?? null,
          icon: iconRefs.current[item.id] ?? null,
        },
        isOpen,
        prefersReducedMotion,
      );
    });
  }, [activeId, items, prefersReducedMotion]);

  return (
    <div className="divide-y divide-[#1C1C1C] border-y border-[#1C1C1C]">
      {items.map((item) => {
        const isOpen = item.id === activeId;
        const triggerId = `accordion-trigger-${item.id}`;
        const panelId = `accordion-panel-${item.id}`;

        return (
          <div key={item.id} className="bg-[#F4F4F2]/90">
            <h3>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => onSelect(isOpen ? "" : item.id)}
                className={cn(
                  "group relative flex w-full cursor-pointer items-center justify-between gap-4 overflow-hidden px-5 py-5 text-left transition-colors duration-300 sm:px-7 sm:py-6",
                  isOpen
                    ? "bg-[#1C1C1C] text-[#FFFFFF]"
                    : "bg-[#F4F4F2]/85 text-[#1C1C1C] hover:bg-[#C8C8C8]/35"
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-0 bottom-0 left-0 w-1.5 bg-terracotta transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]",
                    isOpen ? "translate-x-0" : "-translate-x-full"
                  )}
                />

                <div className="flex items-start gap-4 sm:items-center sm:gap-6">
                  <span
                    className={cn(
                      "chamfer-tr-bl inline-flex h-9 min-w-9 shrink-0 items-center justify-center px-2 font-mono text-xs font-bold transition-colors duration-300",
                      isOpen
                        ? "bg-terracotta text-[#FFFFFF]"
                        : "border border-[#1C1C1C] bg-[#FFFFFF] text-[#1C1C1C]"
                    )}
                    style={{ ["--chamfer-size" as string]: "8px" }}
                  >
                    {item.index}
                  </span>

                  <div>
                    <span
                      className={cn(
                        "block font-mono text-[10px] font-bold tracking-[0.18em] uppercase transition-colors duration-300",
                        isOpen ? "text-[#C8C8C8]" : "text-[#1C1C1C]/75"
                      )}
                    >
                      {item.code}
                    </span>
                    <span className="mt-0.5 block font-display text-base font-bold tracking-tight uppercase sm:text-xl">
                      {item.title}
                    </span>
                  </div>
                </div>

                <span
                  ref={(el) => {
                    iconRefs.current[item.id] = el;
                  }}
                  aria-hidden="true"
                  className={cn(
                    "chamfer-tr-bl inline-flex h-9 w-9 shrink-0 items-center justify-center transition-colors duration-300 will-change-transform",
                    isOpen
                      ? "bg-terracotta text-[#FFFFFF]"
                      : "border border-[#1C1C1C] text-[#1C1C1C] group-hover:bg-[#1C1C1C] group-hover:text-[#FFFFFF]"
                  )}
                  style={{ ["--chamfer-size" as string]: "8px" }}
                >
                  <Plus className="h-4 w-4" />
                </span>
              </button>
            </h3>

            {/* Height is owned by GSAP after mount: only the initially-open panel starts expanded */}
            <div
              id={panelId}
              ref={(el) => {
                panelRefs.current[item.id] = el;
              }}
              role="region"
              aria-labelledby={triggerId}
              inert={!isOpen}
              className="overflow-hidden will-change-[height]"
              style={{ height: item.id === initialActiveId ? undefined : 0 }}
            >
              <div
                ref={(el) => {
                  innerRefs.current[item.id] = el;
                }}
                className="border-t border-[#1C1C1C]/20 bg-[#FFFFFF] px-5 py-6 sm:px-7"
              >
                {item.content}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
