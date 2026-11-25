import type { JSX } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PixelsMonogram } from "@/assets/PixelsMonogram";
import { ChamferedBox } from "@/components/shared/ChamferedBox";
import { BlueprintGrid } from "@/components/shared/BlueprintGrid";
import { SITE_CONFIG } from "@/utils/seo";

export default function NotFound(): JSX.Element {
  return (
    <main className="relative flex min-h-screen flex-col justify-between bg-[#F4F4F2] text-[#1C1C1C]">
      <BlueprintGrid tone="light" />

      {/* Top Structural Header Strip */}
      <div className="relative z-10 border-b border-[#1C1C1C] bg-[#F4F4F2]">
        <div className="mx-auto flex h-20 max-w-[1600px] items-center justify-between px-4 sm:px-8 lg:px-12">
          <Link href="/" aria-label="PIXELS Studio Home">
            <PixelsMonogram variant="terracotta" className="h-11 w-11" />
          </Link>
          <span className="font-mono text-xs font-bold tracking-[0.18em] text-[#1C1C1C] uppercase">
            HTTP STATUS // 404 NOT_FOUND
          </span>
        </div>
      </div>

      {/* Central Brutalist 404 Diagnostic Panel */}
      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 items-center px-4 py-16 sm:px-8">
        <ChamferedBox
          chamfer="tr-bl"
          chamferSize="36px"
          className="w-full border border-[#1C1C1C] bg-[#FFFFFF] p-8 shadow-xl sm:p-12"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1C1C1C] pb-4 font-mono text-xs">
            <span className="bg-[#1C1C1C] px-3 py-1 font-bold tracking-[0.16em] text-[#FFFFFF] uppercase">
              NAVIGATION FAULT // SECTOR MISSING
            </span>
            <span className="text-[#1C1C1C]/70">GRID REF: NULL_VECTOR</span>
          </div>

          <h1 className="mt-8 font-display text-4xl leading-[0.96] font-bold tracking-tight text-[#1C1C1C] uppercase sm:text-6xl">
            404 // COORDINATES NOT FOUND
          </h1>

          <p className="mt-4 max-w-2xl font-mono text-xs leading-relaxed text-[#1C1C1C]/80 sm:text-sm">
            The requested architectural route does not exist in the PIXELS index
            or has been relocated to a new structural endpoint.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-3 border-y border-[#C8C8C8] py-5 font-mono text-xs sm:grid-cols-3">
            <div>
              <span className="block text-[10px] text-[#1C1C1C]/55 uppercase">
                DIAGNOSTIC CODE
              </span>
              <span className="font-bold">ERR_ROUTE_UNRESOLVED</span>
            </div>
            <div>
              <span className="block text-[10px] text-[#1C1C1C]/55 uppercase">
                SYSTEM INTEGRITY
              </span>
              <span className="font-bold">NOMINAL // 100%</span>
            </div>
            <div>
              <span className="block text-[10px] text-[#1C1C1C]/55 uppercase">
                SUPPORT CHANNEL
              </span>
              <span className="font-bold">{SITE_CONFIG.email}</span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/"
              style={{ ["--chamfer-size" as string]: "14px" }}
              className="on-terracotta chamfer-tr-bl focus-white inline-flex h-13 items-center gap-3 bg-[#E65132] px-7 font-mono text-xs font-bold tracking-[0.16em] text-[#FFFFFF] uppercase transition-colors hover:bg-[#d14325]"
            >
              <span className="text-[#FFFFFF]">RETURN TO BASE -&gt;</span>
              <ArrowRight
                className="h-4 w-4 text-[#FFFFFF]"
                aria-hidden="true"
              />
            </Link>
          </div>
        </ChamferedBox>
      </div>

      {/* Bottom Technical Bar */}
      <div className="relative z-10 border-t border-[#1C1C1C] bg-[#1C1C1C] px-4 py-4 font-mono text-[11px] tracking-[0.16em] text-[#C8C8C8] uppercase sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-2">
          <span>PIXELS DIGITAL STUDIO</span>
          <span>
            {SITE_CONFIG.email} | {SITE_CONFIG.phones[0]}
          </span>
        </div>
      </div>
    </main>
  );
}
