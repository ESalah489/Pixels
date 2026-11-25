"use client";

import { useEffect, useRef, type CSSProperties, type JSX } from "react";
import Image from "next/image";
import { MONOCHROME_BLUR_DATA_URL } from "@/features/home/data/studioData";
import { ensureGsapRegistered } from "@/lib/gsap-registry";
import { useMediaQuery } from "@/hooks/useMediaQuery";

/**
 * Desktop geometry constants:
 * - Upper photo height: lg = 560px, xl = 650px
 * - Horizontal upper blueprint line & Orange Polygon top offset: lg = 215px, xl = 250px
 * - Orange Polygon upper segment (above the white panel horizon):
 *   lg: 560 - 215 = 345px | xl: 650 - 250 = 400px
 */
const HERO_DESKTOP_POLYGON_STYLE: CSSProperties = {
  ["--hero-tl" as string]: "clamp(140px, 14.5vw, 240px)",
  ["--hero-br" as string]: "clamp(60px, 6vw, 92px)",
  clipPath:
    "polygon(var(--hero-tl) 0, 100% 0, 100% calc(100% - var(--hero-br)), calc(32% + var(--hero-br)) calc(100% - var(--hero-br)), 32% 100%, 0 100%, 0 var(--hero-tl))",
};

const HERO_MOBILE_POLYGON_STYLE: CSSProperties = {
  clipPath:
    "polygon(36px 0, 100% 0, 100% calc(100% - 44px), calc(42% + 44px) calc(100% - 44px), 42% 100%, 0 100%, 0 36px)",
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
      <div className="relative mx-auto max-w-[1920px] lg:h-[940px] xl:h-[1050px]">
        {/* Vertical 1px structural grid line at 62.5% extending from top edge through the Hero */}
        <div
          className="pointer-events-none absolute top-0 bottom-0 left-[62.5%] z-20 hidden w-px bg-[#FFFFFF]/65 lg:block"
          aria-hidden="true"
        />

        {/* Upper Horizontal 1px structural grid line meeting the top edge of the #E65132 polygon */}
        <div
          className="pointer-events-none absolute right-0 left-0 z-20 hidden h-px bg-[#FFFFFF]/60 lg:top-[215px] lg:block xl:top-[250px]"
          aria-hidden="true"
        />

        {/* Taller Upper Full-Bleed Monochrome Brutalist Concrete Monument Photo */}
        <div className="relative h-[340px] w-full overflow-hidden bg-[#C8C8C8] sm:h-[450px] md:h-[520px] lg:h-[560px] xl:h-[650px]">
          <Image
            src="/images/hero-brutalist.jpg"
            alt="Monochrome brutalist board-formed concrete monument"
            fill
            priority
            fetchPriority="high"
            quality={85}
            sizes="100vw"
            placeholder="blur"
            blurDataURL={MONOCHROME_BLUR_DATA_URL}
            className="object-cover object-center grayscale contrast-115"
          />
        </div>

        {/* Lower Left Off-White (#F4F4F2) Canvas Panel (0% -> 62.5%) */}
        <div className="relative z-10 flex flex-col justify-between bg-[#F4F4F2] px-4 pt-7 pb-6 sm:px-8 sm:pt-9 sm:pb-7 lg:h-[380px] lg:w-[62.5%] lg:px-10 lg:pt-9 lg:pb-8 xl:h-[400px] xl:px-12">
          <h1
            data-hero-reveal
            className="font-display text-[26px] leading-[1.03] font-semibold tracking-[-0.02em] text-[#1C1C1C] uppercase sm:text-4xl md:text-5xl lg:text-[40px] xl:text-[52px] 2xl:text-[60px]"
          >
            BUILDING WITH PRECISION.
            <br />
            DELIVERING WITH CONFIDENCE.
          </h1>

          {/* Bottom-Left Studio Summary + Bottom-Right VOL. Index */}
          <div
            data-hero-reveal
            className="mt-8 flex flex-col justify-between gap-4 sm:mt-10 sm:flex-row sm:items-end lg:mt-0"
          >
            <p className="max-w-[430px] font-mono text-[11px] leading-[1.6] text-[#1C1C1C] sm:text-xs">
              From commercial developments to large-scale infrastructure, PIXELS
              brings expertise, accountability, and execution to every project.
            </p>

            <span className="self-end font-mono text-xs font-medium tracking-[0.12em] text-[#1C1C1C] uppercase">
              VOL.
            </span>
          </div>
        </div>

        {/* Mobile / Tablet Chamfered Polygon Block (< 1024px) */}
        <div className="bg-[#1C1C1C] lg:hidden">
          <div
            style={HERO_MOBILE_POLYGON_STYLE}
            className="on-terracotta relative z-20 flex flex-col justify-between bg-[#E65132] px-5 pt-6 pb-8 text-[#FFFFFF] sm:px-8 sm:pt-8 sm:pb-10"
          >
            <div className="flex items-center justify-between border-b border-[#FFFFFF]/40 pb-3.5 pl-7 font-mono text-[11px] tracking-[0.12em] text-[#FFFFFF] uppercase sm:text-xs">
              <span>ZÜRICH, CH</span>
              <span>EST.2026</span>
            </div>

            <p className="my-6 max-w-lg font-mono text-xs leading-[1.65] text-[#FFFFFF] sm:my-8 sm:text-[13px]">
              Every project runs on one operating system — shared schedules,
              shared accountability, shared standards — so commercial,
              industrial, and infrastructure work all ship at the same level of
              precision.
            </p>

            <div className="font-mono text-xs font-medium tracking-[0.12em] text-[#FFFFFF] uppercase">
              01-A
            </div>
          </div>
        </div>

        {/* Desktop Precision Polygon View (62.5% -> 100%, top aligned with horizontal blueprint line) */}
        <div
          data-hero-reveal
          style={HERO_DESKTOP_POLYGON_STYLE}
          className="on-terracotta hidden bg-[#E65132] text-[#FFFFFF] lg:absolute lg:top-[215px] lg:right-0 lg:bottom-0 lg:left-[62.5%] lg:z-20 lg:flex lg:flex-col xl:top-[250px]"
        >
          {/* Upper Portion of Orange Polygon (Ends Precisely at Photo/White-Panel Horizon Line: 345px on lg, 400px on xl) */}
          <div className="flex shrink-0 items-start justify-between border-b border-[#FFFFFF]/45 pt-6 pr-8 pl-[calc(var(--hero-tl)+14px)] font-mono text-[11px] font-medium tracking-[0.1em] text-[#FFFFFF] uppercase lg:h-[345px] xl:h-[400px] xl:pr-12 xl:text-xs">
            <span>ZÜRICH, CH</span>
            <span>EST.2026</span>
          </div>

          {/* Lower Portion of Orange Polygon (Below Horizon Line, Aligned with Left #F4F4F2 Panel) */}
          <div className="flex flex-1 flex-col justify-between px-7 pt-8 pb-8 xl:px-9 xl:pt-9">
            <p className="max-w-[440px] font-mono text-xs leading-[1.6] text-[#FFFFFF] xl:text-[13px]">
              Every project runs on one operating system — shared schedules,
              shared accountability, shared standards — so commercial,
              industrial, and infrastructure work all ship at the same level of
              precision.
            </p>

            <span className="font-mono text-xs font-medium tracking-[0.12em] text-[#FFFFFF] uppercase">
              01-A
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
