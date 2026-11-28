"use client";

import type { JSX, ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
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
  return (
    <div className="divide-y divide-[#1C1C1C] border-y border-[#1C1C1C]">
      {items.map((item) => {
        const isOpen = item.id === activeId;
        const triggerId = `accordion-trigger-${item.id}`;
        const panelId = `accordion-panel-${item.id}`;

        return (
          <div key={item.id} className="bg-[#F4F4F2] ">
            <h3>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => onSelect(isOpen ? "" : item.id)}
                className={cn(
                  "group flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-5 text-left transition-colors sm:px-7 sm:py-6",
                  isOpen
                    ? "bg-[#1C1C1C] text-[#FFFFFF]"
                    : "bg-[#F4F4F2] text-[#1C1C1C] hover:bg-[#C8C8C8]/35"
                )}
              >
                <div className="flex items-center gap-4 sm:gap-6">
                  <span
                    className={cn(
                      "inline-flex h-8 min-w-8 items-center justify-center px-2 font-mono text-xs font-bold",
                      isOpen
                        ? "bg-terracotta text-[#FFFFFF]"
                        : "border border-[#1C1C1C] text-[#1C1C1C]"
                    )}
                  >
                    {item.index}
                  </span>
                  <div>
                    <span
                      className={cn(
                        "block font-mono text-[10px] tracking-[0.18em] uppercase",
                        isOpen ? "text-[#C8C8C8]" : "text-[#1C1C1C]/60"
                      )}
                    >
                      {item.code}
                    </span>
                    <span className="font-display text-lg font-bold tracking-tight uppercase sm:text-xl">
                      {item.title}
                    </span>
                  </div>
                </div>

                <span
                  className={cn(
                    "inline-flex h-9 w-9 shrink-0 items-center justify-center transition-colors",
                    isOpen
                      ? "bg-terracotta text-[#FFFFFF]"
                      : "border border-[#1C1C1C] text-[#1C1C1C] group-hover:bg-[#1C1C1C] group-hover:text-[#FFFFFF]"
                  )}
                  aria-hidden="true"
                >
                  {isOpen ? (
                    <Minus className="h-4 w-4" />
                  ) : (
                    <Plus className="h-4 w-4" />
                  )}
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-[#1C1C1C]/20 bg-[#F4F4F2] px-5 py-6 sm:px-7">
                    {item.content}
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
