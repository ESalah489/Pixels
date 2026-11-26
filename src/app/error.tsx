"use client";

import { useEffect, type JSX } from "react";
import Link from "next/link";
import { ChamferedBox } from "@/components/shared/ChamferedBox";
import { BlueprintGrid } from "@/components/shared/BlueprintGrid";
import { SITE_CONFIG } from "@/utils/seo";
import { formatPhoneHref } from "@/utils/formatters";

export interface RouteErrorProps {
  readonly error: unknown;
  readonly reset: () => void;
  readonly retry?: () => void;
}

function extractDigest(err: unknown): string {
  if (
    typeof err === "object" &&
    err !== null &&
    "digest" in err &&
    typeof (err as { digest?: unknown }).digest === "string"
  ) {
    return (err as { digest: string }).digest;
  }
  return "DIGEST_UNASSIGNED";
}

function extractMessage(err: unknown): string {
  if (err instanceof Error && err.message) {
    return err.message;
  }
  return "An unexpected runtime exception interrupted segment rendering.";
}

export default function ErrorBoundaryPage({
  error,
  reset,
}: RouteErrorProps): JSX.Element {
  useEffect(() => {
    console.error("[PIXELS Runtime Boundary]", error);
  }, [error]);

  const digest = extractDigest(error);
  const message = extractMessage(error);

  return (
    <main
      id="main-content"
      className="relative flex flex-1 items-center justify-center bg-[#F4F4F2] px-4 pt-28 pb-16 text-[#1C1C1C] sm:px-8 sm:pt-36 lg:pt-48"
    >
      <BlueprintGrid tone="light" />

      <ChamferedBox
        chamfer="tr-bl"
        chamferSize="32px"
        className="relative z-10 w-full max-w-3xl border border-[#1C1C1C] bg-[#FFFFFF] p-8 shadow-xl sm:p-12"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1C1C1C] pb-4 font-mono text-xs">
          <span className="on-terracotta bg-terracotta px-3 py-1 font-bold tracking-[0.16em] text-[#FFFFFF] uppercase">
            SYSTEM EXCEPTION // RUNTIME BOUNDARY
          </span>
          <span className="font-semibold text-[#1C1C1C]">
            DIGEST: {digest}
          </span>
        </div>

        <h1 className="mt-6 font-display text-3xl leading-tight font-bold tracking-tight text-[#1C1C1C] uppercase sm:text-5xl">
          STRUCTURAL SEGMENT FAULT DETECTED.
        </h1>

        <p className="mt-4 font-mono text-xs leading-relaxed text-[#1C1C1C]/80 sm:text-sm">
          {message}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => reset()}
            className="on-terracotta focus-white inline-flex h-12 cursor-pointer items-center justify-center bg-terracotta px-6 font-mono text-xs font-bold tracking-[0.16em] text-[#FFFFFF] uppercase transition-colors hover:bg-bhover"
          >
            <span className="text-[#FFFFFF]">REINITIALIZE SYSTEM</span>
          </button>

          <Link
            href="/"
            className="inline-flex h-12 items-center justify-center border border-[#1C1C1C] bg-[#F4F4F2] px-6 font-mono text-xs font-bold tracking-[0.16em] text-[#1C1C1C] uppercase transition-colors hover:bg-[#1C1C1C] hover:text-[#FFFFFF]"
          >
            RETURN TO BASE
          </Link>
        </div>

        <div className="mt-8 border-t border-[#C8C8C8] pt-5 font-mono text-xs text-[#1C1C1C]/80">
          <p className="font-bold uppercase">DIRECT FALLBACK DISPATCH:</p>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1">
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="font-semibold text-terracotta underline"
            >
              {SITE_CONFIG.email}
            </a>
            <span>|</span>
            <a href={formatPhoneHref(SITE_CONFIG.phones[0])}>
              {SITE_CONFIG.phones[0]}
            </a>
            <span>|</span>
            <a href={formatPhoneHref(SITE_CONFIG.phones[1])}>
              {SITE_CONFIG.phones[1]}
            </a>
          </div>
        </div>
      </ChamferedBox>
    </main>
  );
}
