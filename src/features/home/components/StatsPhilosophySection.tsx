"use client";

import { useEffect, useRef, type JSX } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ChamferedBox } from "@/components/shared/ChamferedBox";
import { BlueprintGrid } from "@/components/shared/BlueprintGrid";
import { STATS_METRICS } from "@/features/home/data/studioData";
import { ensureGsapRegistered } from "@/lib/gsap-registry";
import { useUiStore } from "@/store/useUiStore";

export function StatsPhilosophySection(): JSX.Element {
  const sectionRef = useRef<HTMLElement | null>(null);
  const counterRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const prefersReducedMotion = useReducedMotion();
  const openContact = useUiStore((s) => s.openContact);
  const chamferCorners = ["br", "bl", "tr", "tl"] as const;
  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    let ctx: gsap.Context | null = null;
    const rafId = window.requestAnimationFrame(() => {
      const gsap = ensureGsapRegistered();
      ctx = gsap.context(() => {
        STATS_METRICS.forEach((stat, idx) => {
          const node = counterRefs.current[idx];
          if (!node) return;

          const state = { val: 0 };
          gsap.fromTo(
            state,
            { val: 0 },
            {
              val: stat.numericTarget,
              duration: 1.45,
              ease: "power2.out",
              scrollTrigger: {
                trigger: node,
                start: "top 88%",
                once: true,
              },
              onUpdate: () => {
                node.textContent = `${Math.round(state.val)}${stat.suffix}`;
              },
            }
          );
        });
      }, sectionRef);
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      ctx?.revert();
    };
  }, [prefersReducedMotion]);

  return (
    <section
      id="stats"
      ref={sectionRef}
      aria-labelledby="stats-heading"
      className="relative border-b border-[#1C1C1C] bg-[#1C1C1C] py-14 text-[#FFFFFF] sm:py-20 lg:py-24 2xl:py-32"
    >
      <BlueprintGrid tone="dark" />

      <div className="relative z-10 mx-auto max-w-[1920px] px-4 sm:px-8 lg:px-12 2xl:px-16">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[#FFFFFF]/15 pb-4 font-mono text-[11px] tracking-[0.16em] text-[#C8C8C8] uppercase sm:mb-10 sm:text-xs 2xl:mb-12 2xl:text-[13px]">
          <span>01 // DIGITAL CREATIVE STUDIO</span>
          <span className="hidden sm:inline">DESIGNING · DEVELOPING · DELIVERING</span>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8 2xl:gap-10">
          {/* Left 2x2 Grid of #69984b Chamfered Cards with Pure #FFFFFF Numbers & Labels */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6 2xl:gap-5">
            {STATS_METRICS.map((stat, idx) => (
              <motion.div
                key={stat.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.38,
                  delay: prefersReducedMotion ? 0 : idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <ChamferedBox
                  as="article"
                  chamfer={chamferCorners[idx]}
                  chamferSize="22px"
                  className="on-terracotta relative flex min-h-[185px] flex-col justify-between bg-terracotta p-5 text-[#FFFFFF] transition-shadow duration-200 hover:shadow-lg sm:min-h-full sm:p-7 xl:p-8 2xl:p-10"
                >
                  <div className="flex items-center justify-between border-b border-[#FFFFFF]/35 pb-2.5 font-mono text-[11px] font-bold text-[#FFFFFF] sm:text-xs">
                    <span>METRIC // {stat.index}</span>
                    <span>VERIFIED</span>
                  </div>

                  <div className="">
                    <span
                      ref={(el) => {
                        counterRefs.current[idx] = el;
                      }}
                      aria-label={`${stat.numericTarget}${stat.suffix}`}
                      className="block font-display text-4xl leading-none font-bold tracking-tight text-[#FFFFFF] sm:text-5xl xl:text-6xl 2xl:text-7xl"
                    >
                      {stat.numericTarget}
                      {stat.suffix}
                    </span>
                  </div>

                  <div className="">
                    <p className="font-display text-sm font-bold tracking-wider text-[#FFFFFF] uppercase sm:text-base 2xl:text-lg">
                      {stat.label}
                    </p>
                    <p className="mt-1 font-mono text-[10px] tracking-wider text-[#FFFFFF] uppercase sm:text-[11px] 2xl:text-xs">
                      {stat.sublabel}
                    </p>
                  </div>
                </ChamferedBox>
              </motion.div>
            ))}
          </div>

          {/* Right #C8C8C8 Concrete Gray Chamfered Philosophy Panel */}
          <motion.div
            className="lg:col-span-6"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
          >
            <ChamferedBox
              chamfer="tl-br"
              chamferSize="32px"
              className="relative flex h-full flex-col justify-between bg-[#C8C8C8] p-6 text-[#1C1C1C] sm:p-10 xl:p-12 2xl:p-14"
            >
              <BlueprintGrid tone="light" showCorners />

              <div className="relative z-10 space-y-5 sm:space-y-6">
                <span className="inline-block bg-[#1C1C1C] px-3 py-1 font-mono text-[10px] font-bold tracking-[0.18em] text-[#FFFFFF] uppercase sm:text-[11px]">
                  STUDIO DOCTRINE // 2025–2026

                </span>

                <h2
                  id="stats-heading"
                  className="font-display text-2xl leading-[0.98] font-bold tracking-tight text-[#1C1C1C] uppercase sm:text-4xl xl:text-5xl 2xl:text-6xl"
                >
                  CREATIVE THINKING. ENGINEERED DIGITAL EXPERIENCES.
                </h2>

                <p className="max-w-xl font-sans text-[13px] leading-relaxed text-[#1C1C1C]/90 sm:text-sm 2xl:max-w-2xl 2xl:text-[15px]">
                  PIXELS TECH bridges creative thinking with technology and software engineering.
                  We combine purposeful design, thoughtful user experiences,
                  and reliable development to transform ideas into digital
                  products. From websites and mobile applications to brand
                  identities and UI/UX, we build with clarity, precision,
                  and purpose — no unnecessary complexity, just meaningful
                  digital solutions.
                </p>
              </div>

              <div className="relative z-10 mt-8 flex flex-col justify-between gap-4 border-t border-[#1C1C1C]/30 pt-6 sm:mt-10 sm:flex-row sm:items-center">
                <div className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#1C1C1C] uppercase">
                  CLEAN CODE // BUILT TO SCALE
                </div>

                <Button
                  type="button"
                  variant="charcoal"
                  size="sm"
                  chamfer
                  technicalCorners
                  onClick={() => openContact()}
                  aria-label="Start a project with PIXELS studio"
                  icon={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
                  iconPosition="right"
                  className="w-full sm:w-auto"
                >
                  START A PROJECT
                </Button>
              </div>
            </ChamferedBox>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
