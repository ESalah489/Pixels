"use client";

import { useEffect, useRef, type JSX } from "react";
import { ArrowUpRight, Calendar, MessageSquare, Phone } from "lucide-react";
import { BlueprintGrid } from "@/components/shared/BlueprintGrid";
import { ChamferedBox } from "@/components/shared/ChamferedBox";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Button } from "@/components/ui/Button";
import {
  FOUNDERS_LIST,
  STUDIO_DIRECT_CHANNELS,
} from "@/features/home/data/studioData";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { ensureGsapRegistered } from "@/lib/gsap-registry";
import { useUiStore } from "@/store/useUiStore";
import { cn } from "@/utils/cn";
import { formatPhoneHref } from "@/utils/formatters";

export function FoundersSection(): JSX.Element {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const openContact = useUiStore((s) => s.openContact);

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    let ctx: gsap.Context | null = null;
    const rafId = window.requestAnimationFrame(() => {
      const gsap = ensureGsapRegistered();
      ctx = gsap.context(() => {
        gsap.fromTo(
          "[data-founder-card]",
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              once: true,
            },
          }
        );
      }, sectionRef);
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      ctx?.revert();
    };
  }, [prefersReducedMotion]);

  return (
    <section
      id="team"
      ref={sectionRef}
      aria-labelledby="founders-heading"
      className="relative border-b border-[#1C1C1C] bg-[#F4F4F2] py-14 sm:py-20 lg:py-28 2xl:py-32"
    >
      <BlueprintGrid tone="light" />

      <div className="relative z-10 mx-auto max-w-[1920px] px-4 sm:px-8 lg:px-12 2xl:px-16">
        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-[#1C1C1C] pb-7 sm:mb-12 sm:pb-8 lg:flex-row lg:items-end 2xl:mb-14">
          <div id="founders-heading">
            <SectionHeader
              index="05"
              eyebrow="WHO WE ARE // FOUNDERS & LEADERSHIP"
              title="ENGINEERED BY FOUNDERS. ZERO MIDDLEMEN."
              description="PIXELS is co-founded and operated directly by two principal engineers. Every system architecture, UI/UX interface, and production release is built hands-on by the founders."
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
            <span className="border border-[#1C1C1C] bg-[#FFFFFF] px-3 py-1.5 font-bold tracking-[0.14em] text-[#1C1C1C] uppercase">
              2 CO-FOUNDERS // PRINCIPAL ENGINEERS
            </span>
            <span className="bg-terracotta px-3 py-1.5 font-bold tracking-[0.14em] text-[#FFFFFF] uppercase">
              100% HANDS-ON EXECUTION
            </span>
          </div>
        </div>

        {/* 2-Column Brutalist Co-Founders Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8 2xl:gap-10">
          {FOUNDERS_LIST.map((founder) => {
            const isFeatured = Boolean(founder.featured);

            return (
              <div
                key={founder.id}
                data-founder-card
                className="group flex flex-col gap-2.5"
              >
                <ChamferedBox
                  as="article"
                  chamfer="tr-bl"
                  chamferSize="28px"
                  className={cn(
                    "relative flex flex-1 flex-col justify-between p-5 transition-all duration-200 group-hover:shadow-xl sm:p-8 xl:p-10 2xl:p-12",
                    "bg-[#1C1C1C] text-[#FFFFFF]"
                  )}
                >
                  <BlueprintGrid
                    tone="dark"
                    showCorners
                    className="opacity-70"
                  />

                  {/* Top Telemetry Header */}
                  <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-[#FFFFFF]/20 pb-4 font-mono text-[11px] font-bold tracking-[0.16em] uppercase sm:text-xs">
                    <span className="text-[#C8C8C8]">{founder.code}</span>
                    <span className="inline-flex items-center gap-1.5 bg-terracotta px-2.5 py-0.5 text-[10px] font-bold text-[#FFFFFF]">
                      <span className="h-1.5 w-1.5 bg-[#1C1C1C]" />
                      ACTIVE PRINCIPAL
                    </span>
                  </div>

                  {/* Architectural Founder Identity Block */}
                  <div className="relative z-10 my-6 flex flex-col justify-between gap-5 border border-[#FFFFFF]/20 bg-[#141414]/85 p-5 sm:my-7 sm:flex-row sm:items-center sm:p-6">
                    <div className="space-y-1.5">
                      <span className="block font-mono text-[10px] font-bold tracking-[0.2em] text-[#69984b] uppercase">
                        {founder.focusTag}
                      </span>
                      <h3 className="font-display text-2xl font-bold tracking-tight text-[#FFFFFF] uppercase sm:text-3xl xl:text-4xl">
                        {founder.name}
                      </h3>
                      <p className="font-mono text-xs font-semibold tracking-[0.12em] text-[#C8C8C8] uppercase">
                        {founder.role}
                      </p>
                    </div>

                    {/* Geometric Monogram / Index Plate */}
                    <div
                      className={cn(
                        "chamfer-tr-bl flex h-16 w-16 shrink-0 flex-col items-center justify-center border font-mono",
                        isFeatured
                          ? "border-[#69984b] bg-terracotta text-[#FFFFFF]"
                          : "border-[#FFFFFF]/40 bg-[#1C1C1C] text-[#FFFFFF]"
                      )}
                      style={{ ["--chamfer-size" as string]: "12px" }}
                      aria-hidden="true"
                    >
                      <span className="text-[9px] font-bold tracking-[0.14em] uppercase opacity-80">
                        ENG
                      </span>
                      <span className="font-display text-xl leading-none font-bold">
                        {founder.index}
                      </span>
                    </div>
                  </div>

                  {/* Bio & Technical Specs */}
                  <div className="relative z-10 space-y-5">
                    <p className="font-sans text-[13px] leading-relaxed text-[#C8C8C8] sm:text-sm 2xl:text-[15px]">
                      {founder.bio}
                    </p>

                    {/* 3-Column Metrics Strip */}
                    <div className="grid grid-cols-3 gap-1.5 border-y border-[#FFFFFF]/15 py-3.5 sm:gap-2.5">
                      {founder.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="bg-[#FFFFFF]/5 px-2 py-2 sm:px-3"
                        >
                          <span className="block truncate font-mono text-[8px] tracking-[0.1em] text-[#C8C8C8] uppercase sm:text-[9px] sm:tracking-[0.12em]">
                            {metric.label}
                          </span>
                          <span className="font-display text-[11px] font-bold text-[#FFFFFF] sm:text-sm 2xl:text-base">
                            {metric.value}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Spec Tags */}
                    <ul className="flex flex-wrap gap-1.5">
                      {founder.specs.map((spec) => (
                        <li
                          key={spec}
                          className="border border-[#FFFFFF]/25 bg-[#FFFFFF]/5 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.11em] text-[#FFFFFF] uppercase"
                        >
                          {spec}
                        </li>
                      ))}
                    </ul>

                    {/* Direct Founder Communication Actions */}
                    <div className="grid grid-cols-1 gap-2.5 pt-2 sm:grid-cols-2 xl:flex xl:flex-wrap xl:items-center">
                      <Button
                        variant="terracotta"
                        size="sm"
                        chamfer
                        technicalCorners
                        href={founder.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Chat directly on WhatsApp with ${founder.name}`}
                        className="w-full xl:flex-1"
                        icon={
                          <MessageSquare
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        }
                        iconPosition="right"
                      >
                        WHATSAPP DIRECT
                      </Button>

                      <Button
                        variant="canvas"
                        size="sm"
                        chamfer
                        technicalCorners
                        href={formatPhoneHref(founder.phone)}
                        target="_self"
                        aria-label={`Call ${founder.name} directly at ${founder.phone}`}
                        className="w-full xl:flex-1"
                        icon={
                          <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                        }
                        iconPosition="right"
                      >
                        {founder.phone}
                      </Button>

                      {founder.githubUrl ? (
                        <Button
                          variant="charcoal"
                          size="sm"
                          chamfer
                          technicalCorners
                          href={founder.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View GitHub profile of ${founder.name}`}
                          className="w-full sm:col-span-2 xl:w-auto xl:shrink-0"
                          icon={
                            <ArrowUpRight
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          }
                          iconPosition="right"
                        >
                          GITHUB
                        </Button>
                      ) : null}
                    </div>
                  </div>
                </ChamferedBox>

                {/* Paired Chamfered Bottom Caption Tag */}
                <ChamferedBox
                  chamfer="br"
                  chamferSize="14px"
                  className={cn(
                    "flex items-center justify-between gap-2 px-4 py-2.5 font-mono text-[10px] font-bold tracking-[0.14em] uppercase transition-colors duration-200 sm:text-[11px]",
                    isFeatured
                      ? "bg-terracotta text-[#FFFFFF]"
                      : "border border-[#1C1C1C] bg-[#C8C8C8]/55 text-[#1C1C1C]"
                  )}
                >
                  <span className="truncate">{founder.focusTag}</span>
                  <span className="shrink-0">[FOUNDER // {founder.index}]</span>
                </ChamferedBox>
              </div>
            );
          })}
        </div>

        {/* Bottom Direct Discovery & Fast Communication Banner */}
        <div className="mt-8 sm:mt-10" data-founder-card>
          <ChamferedBox
            chamfer="tr-bl"
            chamferSize="24px"
            className="relative overflow-hidden border border-[#1C1C1C] bg-[#FFFFFF] p-6 sm:p-8"
          >
            <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.16em] text-terracotta uppercase">
                  <span className="h-2 w-2 bg-terracotta" />
                  FAST-TRACK COMMUNICATION // DIRECT FOUNDER DESK
                </div>
                <h3 className="font-display text-xl font-bold tracking-tight text-[#1C1C1C] uppercase sm:text-2xl">
                  SKIP THE WAIT — SPEAK DIRECTLY WITH THE CO-FOUNDERS.
                </h3>
                <p className="max-w-2xl font-mono text-xs leading-relaxed text-[#1C1C1C]/80">
                  Whether you have a complete technical specification or an early
                  product concept, jump on a 15-minute discovery call or message
                  us directly on WhatsApp for immediate architectural feedback.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button
                  variant="terracotta"
                  size="md"
                  chamfer
                  technicalCorners
                  href={STUDIO_DIRECT_CHANNELS.discoveryCallUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Schedule a 15-minute discovery call with PIXELS founders"
                  icon={<Calendar className="h-4 w-4" aria-hidden="true" />}
                  iconPosition="right"
                >
                  BOOK 15-MIN CALL
                </Button>

                <Button
                  variant="charcoal"
                  size="md"
                  chamfer
                  technicalCorners
                  onClick={() => openContact()}
                  aria-label="Open full project specification brief drawer"
                  icon={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
                  iconPosition="right"
                >
                  SEND PROJECT BRIEF
                </Button>
              </div>
            </div>
          </ChamferedBox>
        </div>
      </div>
    </section>
  );
}
