"use client";

import { useCallback, useEffect, useRef, useState, type JSX } from "react";
import { Calendar, MessageSquare, Plus, ShieldCheck } from "lucide-react";
import { BlueprintGrid } from "@/components/shared/BlueprintGrid";
import { ChamferedBox } from "@/components/shared/ChamferedBox";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Button } from "@/components/ui/Button";
import {
  FAQ_LIST,
  STUDIO_DIRECT_CHANNELS,
} from "@/features/home/data/studioData";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { ensureGsapRegistered } from "@/lib/gsap-registry";
import { useUiStore } from "@/store/useUiStore";
import { cn } from "@/utils/cn";

export function FaqAccordionSection(): JSX.Element {
  const [activeId, setActiveId] = useState<string>(FAQ_LIST[0]?.id ?? "faq-01");
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const openContact = useUiStore((s) => s.openContact);

  const sectionRef = useRef<HTMLElement | null>(null);
  const leftCardContentRef = useRef<HTMLDivElement | null>(null);
  const panelRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const innerRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const iconRefs = useRef<Record<string, HTMLSpanElement | null>>({});
  const badgeRefs = useRef<Record<string, HTMLSpanElement | null>>({});
  const isInitialMountRef = useRef<boolean>(true);

  const activeFaq =
    FAQ_LIST.find((item) => item.id === activeId) ?? FAQ_LIST[0];

  // Animate accordion panels, icons, and left telemetry card via GSAP whenever activeId changes
  useEffect(() => {
    const gsap = ensureGsapRegistered();
    const immediate = prefersReducedMotion || isInitialMountRef.current;

    if (!immediate && leftCardContentRef.current) {
      gsap.killTweensOf(leftCardContentRef.current);
      gsap.fromTo(
        leftCardContentRef.current,
        { y: 12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.34, ease: "power3.out" }
      );
    }

    FAQ_LIST.forEach((item) => {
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
  }, [activeId, prefersReducedMotion]);

  const handleToggle = useCallback((id: string) => {
    setActiveId((prev) => (prev === id ? "" : id));
  }, []);

  return (
    <section
      id="faq"
      ref={sectionRef}
      aria-labelledby="faq-heading"
      className="relative border-b border-[#1C1C1C] bg-[#F4F4F2] py-14 sm:py-20 lg:py-28"
    >
      <BlueprintGrid tone="light" />

      <div className="relative z-10 mx-auto max-w-[1920px] px-4 sm:px-8 lg:px-12">
        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-[#1C1C1C] pb-7 sm:mb-12 sm:pb-8 lg:flex-row lg:items-end">
          <div id="faq-heading">
            <SectionHeader
              index="06"
              eyebrow="FAQ // EXECUTION PROTOCOL"
              title="COMMERCIAL & TECHNICAL CLARITY."
              description="Everything you need to know about our delivery timelines, milestone payments, 100% IP ownership transfer, and post-launch engineering warranties."
            />
          </div>

          <div className="flex items-center gap-3 font-mono text-xs">
            <span className="border border-[#1C1C1C] bg-[#FFFFFF] px-3 py-1.5 font-bold tracking-[0.14em] text-[#1C1C1C] uppercase">
              ACTIVE PROTOCOL:{" "}
              <span className="font-bold text-terracotta">
                [{activeFaq ? activeFaq.index : "00"} / 0{FAQ_LIST.length}]
              </span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left 5-Column Architectural SLA & Direct Comms Card */}
          <div className="lg:col-span-5">
            <ChamferedBox
              chamfer="tr-bl"
              chamferSize="28px"
              className="relative flex h-full flex-col justify-between bg-[#1C1C1C] p-6 text-[#FFFFFF] sm:p-8"
            >
              <BlueprintGrid tone="dark" showCorners className="opacity-70" />

              <div
                ref={leftCardContentRef}
                className="relative z-10 space-y-6 will-change-transform"
              >
                <div className="flex items-center justify-between border-b border-[#FFFFFF]/20 pb-3.5 font-mono text-[11px] font-bold tracking-[0.16em] uppercase">
                  <span className="text-[#C8C8C8]">
                    {activeFaq
                      ? activeFaq.code
                      : "PROTOCOL // STANDARD SLA"}
                  </span>
                  <span className="bg-terracotta px-2 py-0.5 text-[10px] font-bold text-[#1C1C1C]">
                    [{activeFaq ? activeFaq.index : "01"} / 0{FAQ_LIST.length}]
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 border border-[#69984b]/60 bg-[#69984b]/15 px-3 py-1 font-mono text-[10px] font-bold tracking-[0.16em] text-[#FFFFFF] uppercase">
                    <ShieldCheck
                      className="h-3.5 w-3.5 text-[#69984b]"
                      aria-hidden="true"
                    />
                    {activeFaq
                      ? activeFaq.slaHighlight
                      : "100% PRINCIPAL GUARANTEE"}
                  </div>

                  <h3 className="font-display text-2xl leading-[1.06] font-bold tracking-tight text-[#FFFFFF] uppercase sm:text-3xl">
                    {activeFaq
                      ? activeFaq.leftHeadline
                      : "TRANSPARENT CONTRACTS. PREDICTABLE ENGINEERING."}
                  </h3>

                  <p className="font-mono text-xs leading-relaxed text-[#C8C8C8] sm:text-sm">
                    {activeFaq
                      ? activeFaq.leftSummary
                      : "We eliminate agency ambiguity with fixed milestone deliverables, direct founder communication, and full source-code ownership from day one."}
                  </p>
                </div>

                {/* Live Protocol Telemetry Readout (Dynamically synced to active FAQ) */}
                <div className="grid grid-cols-2 gap-2.5 border-y border-[#FFFFFF]/15 py-4 font-mono text-xs">
                  {(activeFaq?.leftMetrics ?? [
                    { label: "RESPONSE SLA", value: "< 2 HOURS" },
                    { label: "WARRANTY WINDOW", value: "30 DAYS FREE" },
                  ]).map((metric) => (
                    <div key={metric.label} className="bg-[#FFFFFF]/5 p-3">
                      <span className="block text-[9px] tracking-[0.14em] text-[#C8C8C8] uppercase">
                        {metric.label}
                      </span>
                      <span className="font-display text-sm font-bold text-[#FFFFFF] sm:text-base">
                        {metric.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Direct Action Buttons */}
              <div className="relative z-10 mt-8 space-y-3 pt-4">
                <p className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#C8C8C8] uppercase">
                  HAVE A CUSTOM REQUIREMENT? TALK TO US NOW:
                </p>
                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <Button
                    variant="terracotta"
                    size="md"
                    chamfer
                    technicalCorners
                    href={STUDIO_DIRECT_CHANNELS.whatsappPrimaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Ask a question directly on WhatsApp"
                    className="flex-1"
                    icon={
                      <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    }
                    iconPosition="right"
                  >
                    WHATSAPP US
                  </Button>

                  <Button
                    variant="canvas"
                    size="md"
                    chamfer
                    technicalCorners
                    href={STUDIO_DIRECT_CHANNELS.discoveryCallUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Book a 15-minute discovery call"
                    className="flex-1"
                    icon={<Calendar className="h-4 w-4" aria-hidden="true" />}
                    iconPosition="right"
                  >
                    BOOK 15-MIN CALL
                  </Button>
                </div>
              </div>
            </ChamferedBox>
          </div>

          {/* Right 7-Column GSAP-Powered Brutalist Accordion */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#1C1C1C] border-y border-[#1C1C1C]">
              {FAQ_LIST.map((item) => {
                const isOpen = item.id === activeId;
                const triggerId = `faq-trigger-${item.id}`;
                const panelId = `faq-panel-${item.id}`;

                return (
                  <div key={item.id} className="bg-[#F4F4F2]">
                    <h3>
                      <button
                        id={triggerId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => handleToggle(item.id)}
                        className={cn(
                          "group relative flex w-full cursor-pointer items-center justify-between gap-4 overflow-hidden px-5 py-5 text-left transition-colors duration-200 sm:px-7 sm:py-6",
                          isOpen
                            ? "bg-[#1C1C1C] text-[#FFFFFF]"
                            : "bg-[#F4F4F2] text-[#1C1C1C] hover:bg-[#C8C8C8]/35"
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
                              {item.question}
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
                        <p className="font-mono text-xs leading-relaxed text-[#1C1C1C] sm:text-sm">
                          {item.answer}
                        </p>

                        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#C8C8C8] pt-4 font-mono text-[10px] font-bold tracking-[0.14em] uppercase">
                          <span className="bg-terracotta px-2.5 py-1 text-[#1C1C1C]">
                            {item.deliverablesTag}
                          </span>
                          <button
                            type="button"
                            onClick={() => openContact()}
                            className="cursor-pointer text-terracotta underline underline-offset-4 hover:text-[#1C1C1C]"
                          >
                            REQUEST CUSTOM QUOTE -&gt;
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
