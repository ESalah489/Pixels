"use client";

import type { JSX } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ChamferedBox } from "@/components/shared/ChamferedBox";
import { BlueprintGrid } from "@/components/shared/BlueprintGrid";
import { smoothScrollToHash } from "@/lib/lenis";
import type { LegalDocumentData } from "@/features/legal/data/legalData";

export interface LegalDocumentViewProps {
  readonly document: LegalDocumentData;
}

export function LegalDocumentView({
  document: doc,
}: LegalDocumentViewProps): JSX.Element {
  return (
    <main id="main-content" className="flex-1 bg-[#F4F4F2] text-[#1C1C1C]">
      {/* Top Brutalist Legal Hero Header */}
      <section className="relative overflow-hidden border-b border-[#1C1C1C] bg-[#1C1C1C] pt-28 pb-14 text-[#FFFFFF] sm:pt-36 sm:pb-20 lg:pt-48 2xl:pt-56 2xl:pb-24">
        <BlueprintGrid tone="dark" />

        <div className="relative z-10 mx-auto max-w-[1600px] px-4 sm:px-8 lg:px-12 2xl:max-w-[1760px] 2xl:px-16">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-8">
              <Link
                href="/"
                className="focus-white inline-flex items-center gap-2 border border-[#FFFFFF]/30 bg-[#FFFFFF]/5 px-3.5 py-1.5 font-mono text-[11px] font-bold tracking-[0.16em] text-[#FFFFFF] uppercase transition-colors hover:border-terracotta hover:bg-terracotta"
              >
                <ArrowLeft
                  className="h-3.5 w-3.5 text-[#FFFFFF]"
                  aria-hidden="true"
                />
                <span>RETURN TO STUDIO</span>
              </Link>

              <h1 className="font-display text-4xl leading-[0.98] font-bold tracking-tight text-[#FFFFFF] uppercase sm:text-6xl">
                {doc.title}
              </h1>

              <p className="max-w-2xl font-mono text-xs leading-relaxed text-[#C8C8C8] sm:text-sm">
                {doc.subtitle}
              </p>
            </div>

            <div className="lg:col-span-4">
              <ChamferedBox
                chamfer="tl-br"
                chamferSize="24px"
                className="on-terracotta bg-terracotta  p-6 text-[#FFFFFF]"
              >
                <div className="flex items-center justify-between border-b border-[#FFFFFF]/35 pb-3 font-mono text-[11px] font-bold tracking-[0.16em] text-[#FFFFFF] uppercase">
                  <span>{doc.code}</span>
                  <span>VERIFIED</span>
                </div>
                <p className="mt-3 font-mono text-xs text-[#FFFFFF]">
                  EFFECTIVE &amp; LAST UPDATED:
                  <strong className="mt-1 block text-sm text-[#FFFFFF]">
                    {doc.lastUpdated}
                  </strong>
                </p>
                <Link
                  href={doc.alternateLink.href}
                  className="focus-white mt-4 inline-flex items-center gap-2 border border-[#FFFFFF] px-3.5 py-2 font-mono text-[11px] font-bold tracking-[0.14em] text-[#FFFFFF] uppercase transition-colors hover:bg-[#FFFFFF]/15"
                >
                  <span className="text-[#FFFFFF]">
                    {doc.alternateLink.label}
                  </span>
                </Link>
              </ChamferedBox>
            </div>
          </div>
        </div>
      </section>

      {/* Two-Column Architectural Document Body */}
      <section className="mx-auto grid max-w-[1600px] grid-cols-1 lg:grid-cols-12 2xl:max-w-[1760px]">
        {/* Left Sticky Table of Contents */}
        <aside
          aria-label="Document clauses index"
          className="border-b border-[#1C1C1C] p-4 py-10 sm:p-8 lg:col-span-4 lg:border-r lg:border-b-0 lg:p-10 xl:p-12 2xl:p-16"
        >
          <div className="lg:sticky lg:top-24">
            <p className="font-mono text-xs font-bold tracking-[0.18em] text-[#1C1C1C] uppercase">
              CLAUSE DIRECTORY
            </p>

            <ul className="mt-4 divide-y divide-[#1C1C1C]/20 border-y border-[#1C1C1C]">
              {doc.clauses.map((clause) => (
                <li key={clause.id}>
                  <a
                    href={`#${clause.id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      smoothScrollToHash(`#${clause.id}`, -92);
                    }}
                    className="group flex items-center justify-between gap-3 py-3.5 font-mono text-xs font-semibold text-[#1C1C1C] uppercase transition-colors hover:text-terracotta"
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="bg-[#1C1C1C] px-1.5 py-0.5 text-[10px] font-bold text-[#FFFFFF] transition-colors group-hover:bg-terracotta">
                        {clause.index}
                      </span>
                      <span>{clause.title}</span>
                    </span>
                    <ArrowRight
                      className="h-3.5 w-3.5 shrink-0 opacity-60 transition-transform group-hover:translate-x-1 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Right Clauses Stack */}
        <div className="divide-y divide-[#1C1C1C] lg:col-span-8">
          {doc.clauses.map((clause) => (
            <article
              key={clause.id}
              id={clause.id}
              className="p-6 py-10 sm:p-10 xl:p-12"
            >
              <div className="flex items-center gap-3 font-mono text-xs font-bold tracking-[0.16em] uppercase">
                <span className="on-terracotta bg-terracotta px-2.5 py-0.5 text-[#FFFFFF]">
                  CLAUSE {clause.index}
                </span>
              </div>

              <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#1C1C1C] uppercase sm:text-3xl">
                {clause.title}
              </h2>

              <div className="mt-4 space-y-4 font-mono text-xs leading-relaxed text-[#1C1C1C]/85 sm:text-sm">
                {clause.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              {clause.bullets ? (
                <ul className="mt-5 space-y-2.5 border-l-2 border-terracotta bg-[#FFFFFF] p-4 font-mono text-xs text-[#1C1C1C] sm:p-5">
                  {clause.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 bg-terracotta" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      {/* Stepped Transition Seam into Shared SplitFooter */}
      <div className="bg-canvas">
        <div className="relative z-20 flex h-5 w-full items-end sm:h-7">
          <div className="h-full w-[42%] bg-terracotta sm:w-[38.2%]" />
          <div
            className="h-5 w-5 shrink-0 bg-terracotta sm:h-7 sm:w-7"
            style={{ clipPath: "polygon(0 0, 100% 100%, 0 100%)" }}
            aria-hidden="true"
          />
          <div
            className="flex-1 bg-[#FFFFFF] h-[3px]"
            aria-hidden="true"
          />
        </div>
      </div>
    </main>
  );
}
