"use client";

import { useEffect, useRef, type CSSProperties, type JSX } from "react";
import Image from "next/image";
import { MONOCHROME_BLUR_DATA_URL } from "@/features/home/data/studioData";
import { ensureGsapRegistered } from "@/lib/gsap-registry";
import { useMediaQuery } from "@/hooks/useMediaQuery";

/**
 * Split architectural polygon for md+ (768px -> 1920px):
 * - md: photo = 440px, polygon top = 165px -> upper orange segment = 275px
 * - lg: photo = 560px, polygon top = 215px -> upper orange segment = 345px
 * - xl: photo = 650px, polygon top = 250px -> upper orange segment = 400px
 */
const HERO_SPLIT_POLYGON_STYLE: CSSProperties = {
  ["--hero-tl" as string]: "clamp(88px, 13.5vw, 240px)",
  ["--hero-br" as string]: "clamp(48px, 5.8vw, 92px)",
  clipPath:
    "polygon(var(--hero-tl) 0, 100% 0, 100% calc(100% - var(--hero-br)), calc(32% + var(--hero-br)) calc(100% - var(--hero-br)), 32% 100%, 0 100%, 0 var(--hero-tl))",
};

/**
 * Mobile (< 768px) stacked orange block:
 * Flush top edge meeting #F4F4F2 cleanly (no dark top-left gap) + crisp 45° bottom-right step into #1C1C1C.
 */
const HERO_MOBILE_STEP_STYLE: CSSProperties = {
  clipPath:
    "polygon(0 0, 100% 0, 100% calc(100% - 40px), calc(48% + 40px) calc(100% - 40px), 48% 100%, 0 100%)",
};

export function HeroSection(): JSX.Element {
  const rootRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  useEffect(() => {
    if (prefersReducedMotion || !rootRef.current) return;

    const gsap = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-hero-reveal]",
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    }, rootRef);

    return () => {
      ctx.revert();
    };
  }, [prefersReducedMotion]);

  return (
    <section
      id="top"
      ref={rootRef}
      aria-label="PIXELS Studio Hero"
      className="relative overflow-hidden bg-[#1C1C1C]"
    >
      <div className="relative mx-auto max-w-[1920px] md:h-[780px] lg:h-[940px] xl:h-[1050px]">
        {/* Vertical 1px structural grid line at 60% (md) / 62.5% (lg+) */}
        <div
          className="pointer-events-none absolute top-0 bottom-0 z-20 hidden w-px bg-[#FFFFFF]/40 md:left-[60%] md:block lg:left-[62.5%]"
          aria-hidden="true"
        />

        {/* Upper Horizontal 1px structural grid line meeting the top edge of the #69984b polygon */}
        <div
          className="pointer-events-none absolute right-0 left-0 z-20 hidden h-px bg-[#FFFFFF]/40 md:top-[165px] md:block lg:top-[215px] xl:top-[250px]"
          aria-hidden="true"
        />

        {/* Upper Full-Bleed Monochrome Brutalist Concrete Monument Photo */}
        <div className="relative h-[260px] w-full overflow-hidden bg-charcoal sm:h-[340px] md:h-[440px] lg:h-[560px] xl:h-[650px]">
          <div
            aria-hidden="true"
            style={{
              backgroundImage: `url('/images/noise-transparent.png')`,
              backgroundRepeat: "repeat",
              backgroundSize: "auto",
            }}
            className="pointer-events-none absolute inset-0 h-full w-full grayscale contrast-115"
          />
          <div
            aria-hidden="true"
            style={{
              backgroundImage: `url('/images/e.svg')`,
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center",
            }}
            className="pointer-events-none absolute inset-0 h-full w-full  sm:bg-[length:220px_auto] md:bg-auto md:bg-repeat grayscale contrast-115"
          />
        </div>

        {/* Lower Left Off-White (#F4F4F2) Canvas Panel */}
        <div className="relative z-10 flex flex-col justify-between bg-[#F4F4F2] px-5 pt-7 pb-6 sm:px-8 sm:pt-8 sm:pb-7 md:h-[340px] md:w-[60%] md:px-8 md:pt-8 md:pb-7 lg:h-[380px] lg:w-[62.5%] lg:px-10 lg:pt-9 lg:pb-8 xl:h-[400px] xl:px-12">
          <h1
            data-hero-reveal
            className="font-display text-[24px] leading-[1.04] font-semibold tracking-[-0.02em] text-[#1C1C1C] uppercase sm:text-[34px] md:text-[30px] lg:text-[40px] xl:text-[52px] 2xl:text-[60px]"
          >
            BUILDING WITH PRECISION.
            <br />
            DELIVERING WITH CONFIDENCE.
          </h1>

          {/* Bottom-Left Studio Summary + Bottom-Right VOL. Index on Same Baseline */}
          <div
            data-hero-reveal
            className="mt-7 flex items-end justify-between gap-4 sm:mt-8 md:mt-0"
          >
            <p className="max-w-[420px] font-mono text-[11px] leading-[1.58] text-[#1C1C1C] sm:text-xs">
              From innovative ideas to powerful digital products, PIXELS transforms concepts into smart software solutions that drive growth.
            </p>

            <span className="shrink-0 font-mono text-[11px] font-medium tracking-[0.12em] text-[#1C1C1C] uppercase sm:text-xs">
              VOL.
            </span>
          </div>
        </div>

        {/* Mobile (< 768px) Clean Stacked Terracotta Block with Edge-to-Edge Divider & Bottom-Right Step */}
        <div className="bg-[#1C1C1C] md:hidden">
          <div
            style={HERO_MOBILE_STEP_STYLE}
            className="on-terracotta relative z-20 flex flex-col bg-terracotta text-[#FFFFFF]"
          >
            {/* Full-Width Edge-to-Edge Top Metadata Row */}
            <div className="flex items-center justify-between border-b border-[#FFFFFF]/40 px-5 py-3.5 font-mono text-[11px] font-medium tracking-[0.12em] text-[#FFFFFF] uppercase sm:px-8 sm:py-4 sm:text-xs">
              <span>CAIRO, EG</span>
              <span>EST.2026</span>
            </div>

            {/* Body Copy */}
            <div className="px-5 pt-5 pb-6 sm:px-8 sm:pt-6 sm:pb-7">
              <p className="max-w-lg font-mono text-xs leading-[1.65] text-[#FFFFFF] sm:text-[13px]">
                Every project is powered by smart technology, thoughtful design, and seamless execution — delivering scalable software solutions that turn complex ideas into meaningful digital experiences.
              </p>
            </div>

            {/* Bottom-Left Terrace Aligned Beside the 40px Bottom-Right #1C1C1C Step */}
            <div className="flex h-10 items-center px-5 pb-2 font-mono text-[11px] font-medium tracking-[0.12em] text-[#FFFFFF] uppercase sm:px-8 sm:text-xs">
              01-A
            </div>
          </div>
        </div>

        {/* Tablet & Desktop (md: 768px+) Precision Intersecting Polygon */}
        <div
          data-hero-reveal
          style={HERO_SPLIT_POLYGON_STYLE}
          className="on-terracotta hidden bg-terracotta text-[#FFFFFF] md:absolute md:top-[165px] md:right-0 md:bottom-0 md:left-[60%] md:z-20 md:flex md:flex-col lg:top-[215px] lg:left-[62.5%] xl:top-[250px]"
        >
          {/* Upper Portion of Orange Polygon (Ends Precisely at Photo/White-Panel Horizon Line) */}
          <div className="flex shrink-0 items-start justify-between border-b border-[#FFFFFF]/45 pt-4 pr-6 pl-[calc(var(--hero-tl)+12px)] font-mono text-[10px] font-medium tracking-[0.08em] text-[#FFFFFF] uppercase md:h-[275px] lg:h-[345px] lg:pt-6 lg:pr-8 lg:pl-[calc(var(--hero-tl)+14px)] lg:text-[11px] lg:tracking-[0.1em] xl:h-[400px] xl:pr-12 xl:text-xs">
            <span>CAIRO, EG</span>
            <span>EST.2026</span>
          </div>

          {/* Lower Portion of Orange Polygon (Below Horizon Line, Aligned with Left #F4F4F2 Panel) */}
          <div className="flex flex-1 flex-col justify-between px-6 pt-7 pb-7 lg:px-8 lg:pt-8 lg:pb-8 xl:px-9 xl:pt-9">
            <p className="max-w-[440px] font-mono text-[11px] leading-[1.6] text-[#FFFFFF] lg:text-xs xl:text-[13px]">
              Every project runs on one operating system — shared schedules,
              shared accountability, shared standards — so commercial,
              industrial, and infrastructure work all ship at the same level of
              precision.
            </p>

            <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-[#FFFFFF] uppercase lg:text-xs">
              01-A
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
