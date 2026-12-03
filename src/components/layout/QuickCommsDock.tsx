"use client";

import { useEffect, useRef, useState, type JSX } from "react";
import { Calendar, FileText, MessageSquare, Phone, X } from "lucide-react";
import { ChamferedBox } from "@/components/shared/ChamferedBox";
import { Button } from "@/components/ui/Button";
import { STUDIO_DIRECT_CHANNELS } from "@/features/home/data/studioData";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { ensureGsapRegistered } from "@/lib/gsap-registry";
import { useUiStore } from "@/store/useUiStore";
import { formatPhoneHref } from "@/utils/formatters";
import { SITE_CONFIG } from "@/utils/seo";

export function QuickCommsDock(): JSX.Element | null {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  const isMenuOpen = useUiStore((s) => s.isMenuOpen);
  const isContactOpen = useUiStore((s) => s.isContactOpen);
  const selectedProjectId = useUiStore((s) => s.selectedProjectId);
  const openContact = useUiStore((s) => s.openContact);

  const isAnyOverlayOpen =
    isMenuOpen || isContactOpen || Boolean(selectedProjectId);

  useEffect(() => {
    if (!isExpanded || prefersReducedMotion || !panelRef.current) return;

    const gsap = ensureGsapRegistered();
    gsap.fromTo(
      panelRef.current,
      { y: 14, opacity: 0, scale: 0.96 },
      { y: 0, opacity: 1, scale: 1, duration: 0.28, ease: "power3.out" }
    );
  }, [isExpanded, prefersReducedMotion]);

  if (isAnyOverlayOpen) {
    return null;
  }

  return (
    <aside
      aria-label="Direct WhatsApp and discovery call quick actions"
      className="fixed right-4 bottom-4 z-30 flex flex-col items-end gap-2.5 sm:right-6 sm:bottom-6"
    >
      {isExpanded ? (
        <div ref={panelRef} className="w-[calc(100vw-2rem)] max-w-[320px] sm:w-[340px] 2xl:w-[360px]">
          <ChamferedBox
            chamfer="tr-bl"
            chamferSize="20px"
            className="border border-[#69984b] bg-[#1C1C1C] p-4 text-[#FFFFFF] shadow-2xl sm:p-5"
          >
            <div className="flex items-center justify-between border-b border-[#FFFFFF]/15 pb-3 font-mono text-[10px] font-bold tracking-[0.16em] uppercase">
              <span className="inline-flex items-center gap-2 text-[#FFFFFF]">
                <span className="h-2 w-2 animate-pulse bg-terracotta" />
                DIRECT FOUNDER LINE
              </span>
              <button
                type="button"
                onClick={() => setIsExpanded(false)}
                aria-label="Close quick communication menu"
                className="inline-flex h-6 w-6 cursor-pointer items-center justify-center bg-[#FFFFFF]/10 text-[#FFFFFF] hover:bg-terracotta hover:text-[#FFFFFF]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-3 font-mono text-[11px] leading-relaxed text-[#C8C8C8]">
              Connect directly with PIXELS co-founders on WhatsApp or schedule a
              15-minute discovery call.
            </p>

            <div className="mt-4 flex flex-col gap-2">
              <Button
                variant="terracotta"
                size="sm"
                chamfer
                technicalCorners
                href={STUDIO_DIRECT_CHANNELS.whatsappPrimaryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full"
                icon={<MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />}
                iconPosition="right"
              >
                WHATSAPP INSTANT CHAT
              </Button>

              <Button
                variant="canvas"
                size="sm"
                chamfer
                technicalCorners
                href={STUDIO_DIRECT_CHANNELS.discoveryCallUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full"
                icon={<Calendar className="h-3.5 w-3.5" aria-hidden="true" />}
                iconPosition="right"
              >
                BOOK 15-MIN DISCOVERY CALL
              </Button>

              <Button
                variant="charcoal"
                size="sm"
                chamfer
                technicalCorners
                onClick={() => {
                  setIsExpanded(false);
                  openContact();
                }}
                className="w-full"
                icon={<FileText className="h-3.5 w-3.5" aria-hidden="true" />}
                iconPosition="right"
              >
                SUBMIT PROJECT BRIEF
              </Button>
            </div>

            <div className="mt-3.5 flex items-center justify-between border-t border-[#FFFFFF]/15 pt-2.5 font-mono text-[10px] text-[#C8C8C8]">
              <span>VOICE DESK:</span>
              <a
                href={formatPhoneHref(SITE_CONFIG.phones[0])}
                className="inline-flex items-center gap-1 font-bold text-[#FFFFFF] hover:text-[#69984b]"
              >
                <Phone className="h-3 w-3" aria-hidden="true" />
                {SITE_CONFIG.phones[0]}
              </a>
            </div>
          </ChamferedBox>
        </div>
      ) : null}

      {/* Floating Dual-Chamfer Trigger Button */}
      <Button
        type="button"
        variant={"charcoal"}
        size="sm"
        chamfer
        technicalCorners
        onClick={() => setIsExpanded((prev) => !prev)}
        aria-expanded={isExpanded}
        aria-label="Toggle instant WhatsApp and discovery call menu"
        className="shadow-xl"
        icon={
          isExpanded ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
          )
        }
        iconPosition="right"
      >
        {isExpanded ? "CLOSE COMMS" : "WHATSAPP // CALL"}
      </Button>
    </aside>
  );
}
