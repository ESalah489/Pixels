"use client";

import { useEffect, useRef, type JSX, type ReactNode } from "react";
import { Plus } from "lucide-react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { ensureGsapRegistered } from "@/lib/gsap-registry";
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
  const badgeRefs = useRef<Record<string, HTMLSpanElement | null>>({});
  const isInitialMountRef = useRef<boolean>(true);

  useEffect(() => {
    const gsap = ensureGsapRegistered();
    const immediate = prefersReducedMotion || isInitialMountRef.current;

    items.forEach((item) => {
      const isOpen = item.id === activeId;
      const panel = panelRefs.current[item.id];
      const inner = innerRefs.current[item.id];
      const icon = iconRefs.current[item.id];
      const badge = badgeRefs.current[item.id];

      if (!panel || !inner) return;

      gsap.killTweensOf([panel, inner]);
      if (icon) gsap.killTweensOf(icon);
      if (badge) gsap.killTweensOf(badge);

      if (immediate) {
        gsap.set(panel, {
          height: isOpen ? "auto" : 0,
          opacity: isOpen ? 1 : 0,
        });
        gsap.set(inner, {
          y: isOpen ? 0 : -10,
          opacity: isOpen ? 1 : 0,
        });
        if (icon) {
          gsap.set(icon, { rotate: isOpen ? 45 : 0 });
        }
        return;
      }

      if (isOpen) {
        gsap.to(panel, {
          height: "auto",
          opacity: 1,
          duration: 0.38,
          ease: "power3.out",
        });
        gsap.fromTo(
          inner,
          { y: -12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.34,
            delay: 0.04,
            ease: "power3.out",
          }
        );
        if (icon) {
          gsap.to(icon, {
            rotate: 45,
            scale: 1.08,
            duration: 0.32,
            ease: "back.out(2)",
          });
        }
        if (badge) {
          gsap.fromTo(
            badge,
            { scale: 0.9 },
            { scale: 1, duration: 0.28, ease: "back.out(2)" }
          );
        }
      } else {
        gsap.to(panel, {
          height: 0,
          opacity: 0,
          duration: 0.28,
          ease: "power2.inOut",
        });
        gsap.to(inner, {
          y: -8,
          opacity: 0,
          duration: 0.2,
          ease: "power2.in",
        });
        if (icon) {
          gsap.to(icon, {
            rotate: 0,
            scale: 1,
            duration: 0.26,
            ease: "power2.out",
          });
        }
      }
    });

    isInitialMountRef.current = false;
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
                  "group relative flex w-full cursor-pointer items-center justify-between gap-4 overflow-hidden px-5 py-5 text-left transition-colors duration-200 sm:px-7 sm:py-6",
                  isOpen
                    ? "bg-[#1C1C1C] text-[#FFFFFF]"
                    : "bg-[#F4F4F2]/85 text-[#1C1C1C] hover:bg-[#C8C8C8]/35"
                )}
              >
                {/* Active left accent bar */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-0 bottom-0 left-0 w-1.5 transition-transform duration-300",
                    isOpen
                      ? "translate-x-0 bg-terracotta"
                      : "-translate-x-full bg-terracotta"
                  )}
                />

                <div className="flex items-start gap-4 sm:items-center sm:gap-6">
                  <span
                    ref={(el) => {
                      badgeRefs.current[item.id] = el;
                    }}
                    className={cn(
                      "chamfer-tr-bl inline-flex h-9 min-w-9 shrink-0 items-center justify-center px-2 font-mono text-xs font-bold transition-colors",
                      isOpen
                        ? "bg-terracotta text-[#1C1C1C]"
                        : "border border-[#1C1C1C] bg-[#FFFFFF] text-[#1C1C1C]"
                    )}
                    style={{ ["--chamfer-size" as string]: "8px" }}
                  >
                    {item.index}
                  </span>

                  <div>
                    <span
                      className={cn(
                        "block font-mono text-[10px] font-bold tracking-[0.18em] uppercase",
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
                    "chamfer-tr-bl inline-flex h-9 w-9 shrink-0 items-center justify-center transition-colors will-change-transform",
                    isOpen
                      ? "bg-terracotta text-[#1C1C1C]"
                      : "border border-[#1C1C1C] text-[#1C1C1C] group-hover:bg-[#1C1C1C] group-hover:text-[#FFFFFF]"
                  )}
                  style={{ ["--chamfer-size" as string]: "8px" }}
                >
                  <Plus className="h-4 w-4" />
                </span>
              </button>
            </h3>

            {/* GSAP-Controlled Collapsible Panel */}
            <div
              id={panelId}
              ref={(el) => {
                panelRefs.current[item.id] = el;
              }}
              role="region"
              aria-labelledby={triggerId}
              className="overflow-hidden"
              style={{
                height: isOpen ? "auto" : 0,
                opacity: isOpen ? 1 : 0,
              }}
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
