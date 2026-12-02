"use client";

import { useState, type JSX } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Accordion, type AccordionEntry } from "@/components/ui/Accordion";
import { BlueprintGrid } from "@/components/shared/BlueprintGrid";
import { ChamferedBox } from "@/components/shared/ChamferedBox";
import { PRINCIPLES_LIST } from "@/features/home/data/studioData";
import { useUiStore } from "@/store/useUiStore";

export function PrinciplesAccordionSection(): JSX.Element {
  const [activePrincipleId, setActivePrincipleId] = useState<string>(
    PRINCIPLES_LIST[0]?.id ?? "",
  );
  const prefersReducedMotion = useReducedMotion();
  const openContact = useUiStore((s) => s.openContact);

  const activePrinciple =
    PRINCIPLES_LIST.find((item) => item.id === activePrincipleId) ??
    PRINCIPLES_LIST[0];

  const accordionItems: AccordionEntry[] = PRINCIPLES_LIST.map((principle) => ({
    id: principle.id,
    index: principle.index,
    code: principle.code,
    title: principle.title,
    content: (
      <div className="space-y-4">
        <p className="font-sans text-[13px] leading-relaxed text-[#1C1C1C] sm:text-sm">
          {principle.summary}
        </p>

        <ul className="space-y-2 border-t border-[#1C1C1C]/15 pt-3.5 font-mono text-xs text-[#1C1C1C]">
          {principle.protocolSteps.map((step, idx) => (
            <li key={step} className="flex items-start gap-2.5">
              <span
                className="chamfer-tr-bl mt-0.5 inline-flex shrink-0 bg-terracotta px-1.5 py-0.5 text-[10px] font-bold text-[#FFFFFF]"
                style={{ ["--chamfer-size" as string]: "4px" }}
              >
                0{idx + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#C8C8C8] pt-4 font-mono text-[10px] font-bold tracking-[0.14em] uppercase">
          <span className="bg-terracotta px-2.5 py-1 text-[#FFFFFF]">
            {principle.technicalNote}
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
    ),
  }));

  return (
    <section
      id="principles"
      aria-labelledby="principles-heading"
      className="relative border-b border-[#1C1C1C] bg-[#F4F4F2]"
    >
      <BlueprintGrid tone="light" />
      <div className="relative z-10 mx-auto grid max-w-[1920px] grid-cols-1 lg:grid-cols-12">
        {/* Left Dynamic Column: Both Text (Title + Description + Badge) AND Image Update on Tab Click */}
        <div className="flex flex-col justify-between border-b border-[#1C1C1C] p-4 py-12 sm:p-10 lg:col-span-5 lg:border-r lg:border-b-0 lg:p-10 xl:p-12 2xl:p-16">
          <div>
            {/* Section Eyebrow Header */}
            <div className="flex items-center justify-between gap-3 font-mono text-xs tracking-[0.18em] uppercase">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center bg-terracotta px-2 py-0.5 font-bold text-[#FFFFFF]">
                  03
                </span>
                <span className="text-[#1C1C1C]/75">EXECUTION CODE</span>
              </div>
              <span className="font-bold text-terracotta">
                [{activePrinciple.index} / 0{PRINCIPLES_LIST.length}]
              </span>
            </div>

            {/* Dynamic Animated Text Block */}
            <div className="mt-5 min-h-[168px] sm:min-h-[184px] 2xl:min-h-[210px]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activePrinciple.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion ? undefined : { opacity: 0, y: -8 }
                  }
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-3.5"
                >
                  <p className="font-mono text-[11px] font-bold tracking-[0.16em] text-terracotta uppercase">
                    {activePrinciple.code}
                  </p>
                  <h2
                    id="principles-heading"
                    className="font-display text-2xl leading-[0.98] font-bold tracking-tight text-[#1C1C1C] uppercase sm:text-4xl xl:text-[42px] 2xl:text-5xl"
                  >
                    {activePrinciple.leftHeadline}
                  </h2>
                  <p className="max-w-xl font-sans text-[13px] leading-relaxed text-[#1C1C1C]/80 sm:text-sm 2xl:max-w-2xl 2xl:text-[15px]">
                    {activePrinciple.leftDescription}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Dynamic Animated Monochrome Architectural Plate (Visible Across All Breakpoints) */}
          <div className="mt-6 sm:mt-8">
            <ChamferedBox
              chamfer="tl-br"
              chamferSize="0px"
              className="relative aspect-[4/3] w-full overflow-hidden "
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activePrinciple.id}
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0.25, scale: 1.03 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0.25 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                  className="absolute inset-0"
                >
                  <Image
                    src={activePrinciple.imageSrc}
                    alt={activePrinciple.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 520px"
                    placeholder="blur"
                    blurDataURL={activePrinciple.blurDataURL}
                    className="object-cover grayscale contrast-125"
                  />
                </motion.div>
              </AnimatePresence>

              <div className="on-terracotta absolute right-3 bottom-3 left-3 z-10 flex items-center justify-between bg-terracotta px-3 py-1.5 font-mono text-[10px] font-bold tracking-[0.15em] text-[#FFFFFF] uppercase">
                <span>ACTIVE PLATE // {activePrinciple.index}</span>
                <span className="truncate pl-2">{activePrinciple.title}</span>
              </div>
            </ChamferedBox>
          </div>
        </div>

        {/* Right Interactive Accessible Accordion Tabs */}
        <div className="flex flex-col p-5 py-12 sm:p-10 lg:col-span-7 lg:p-10 xl:p-12">
          <Accordion
            items={accordionItems}
            activeId={activePrincipleId}
            onSelect={setActivePrincipleId}
          />
        </div>
      </div>
    </section>
  );
}
