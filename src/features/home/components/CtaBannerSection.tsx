"use client";

import type { JSX } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { MONOCHROME_BLUR_DATA_URL } from "@/features/home/data/studioData";
import { useUiStore } from "@/store/useUiStore";

export function CtaBannerSection(): JSX.Element {
  const openContact = useUiStore((s) => s.openContact);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="system"
      aria-labelledby="cta-heading"
      className="relative overflow-hidden bg-[#161616] text-[#FFFFFF]"
    >
      {/* Monochrome Upward Perspective Skyscraper Background */}
      <div className="absolute inset-0">
        <Image
          src="/images/cta-architecture.jpg"
          alt=""
          fill
          sizes="100vw"
          placeholder="blur"
          blurDataURL={MONOCHROME_BLUR_DATA_URL}
          className="object-cover object-center opacity-75 grayscale contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1C1C1C]/45 via-[#1C1C1C]/35 to-[#141414]/80" />
      </div>

      {/* Subtle 1px Architectural Crosslines */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute top-0 bottom-0 left-1/2 hidden w-px bg-[#FFFFFF]/12 lg:block" />
        <div className="absolute top-[52%] right-0 left-0 h-px bg-[#FFFFFF]/12" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto flex min-h-[460px] max-w-[1920px] flex-col justify-between px-5 pt-10 pb-16 sm:min-h-[560px] sm:px-10 sm:pt-14 sm:pb-22 lg:min-h-[620px] lg:px-12 lg:pb-24">
        {/* Top-Left Commitment Statement */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-sm"
        >
          <p className="font-mono text-[11px] leading-[1.7] tracking-[0.12em] text-[#FFFFFF]/90 uppercase sm:text-xs">
            COMMITTED TO DELIVERING QUALITY, SAFETY, AND LONG-TERM VALUE FROM
            GROUNDBREAKING TO COMPLETION.
          </p>
        </motion.div>

        {/* Right-Half Bold Headline & Rectangular #E65132 CTA Button */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 sm:mt-18 lg:mt-24 lg:ml-[50%]"
        >
          <h2
            id="cta-heading"
            className="max-w-3xl font-display text-3xl leading-[0.98] font-bold tracking-tight text-[#FFFFFF] uppercase sm:text-5xl xl:text-[60px]"
          >
            BUILD WITH AN
            <br />
            INDUSTRIALIZED AND DIGITAL
            <br />
            SYSTEM
          </h2>

          <div className="mt-6 sm:mt-7">
            <motion.button
              type="button"
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              onClick={() => openContact()}
              className="focus-white inline-flex h-12 w-full cursor-pointer items-center justify-center bg-[#E65132] px-8 font-mono text-xs font-bold tracking-[0.16em] text-[#FFFFFF] uppercase transition-colors duration-200 hover:bg-[#d14325] sm:w-auto"
            >
              <span className="text-[#FFFFFF]">START A PROJECT</span>
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Diagonal Stepped Bottom Transition Seam into SplitFooter */}
      <div className="relative z-20 flex h-5 w-full items-end sm:h-7">
        {/* Left Elevated #E65132 Terrace */}
        <div className="h-full w-[42%] bg-[#E65132] sm:w-[38.2%]" />
        {/* 45-Degree Diagonal Chamfer Step Down */}
        <div
          className="h-5 w-5 shrink-0 bg-[#E65132] sm:h-7 sm:w-7"
          style={{ clipPath: "polygon(0 0, 100% 100%, 0 100%)" }}
          aria-hidden="true"
        />
        {/* Crisp White Horizontal Top Rule Extending to Right Edge */}
        <div
          className="h-[4px] flex-1 bg-[#FFFFFF] sm:h-[5px]"
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
