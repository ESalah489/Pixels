"use client";

import { useEffect, useRef, type JSX, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { acquireOverlayLenisLock } from "@/lib/lenis";
import { cn } from "@/utils/cn";

export interface DrawerProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly title: string;
  readonly subtitle?: string;
  readonly side?: "right" | "left";
  readonly theme?: "light" | "charcoal";
  readonly children: ReactNode;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function Drawer({
  isOpen,
  onClose,
  title,
  subtitle,
  side = "right",
  theme = "light",
  children,
}: DrawerProps): JSX.Element {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const releaseLenis = acquireOverlayLenisLock();
    previousFocusRef.current = document.activeElement as HTMLElement | null;

    const focusTimer = window.setTimeout(() => {
      const panel = panelRef.current;
      if (!panel) return;
      const focusable = panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
      focusable[0]?.focus();
    }, 30);

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "Tab" && panelRef.current) {
        const focusable = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      releaseLenis();
      previousFocusRef.current?.focus();
    };
  }, [isOpen, onClose]);

  const isCharcoal = theme === "charcoal";

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          key="drawer-overlay"
          className="fixed inset-0 z-50 flex"
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <motion.div
            key="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1C1C1C]/75 backdrop-blur-[3px]"
            aria-hidden="true"
          />

          <motion.div
            key="drawer-panel"
            ref={panelRef}
            data-lenis-prevent
            initial={{ x: side === "right" ? "100%" : "-100%" }}
            animate={{ x: 0 }}
            exit={{
              x: side === "right" ? "100%" : "-100%",
              transition: { duration: 0.28, ease: [0.32, 0, 0.67, 0] },
            }}
            transition={{ type: "tween", duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              "relative z-10 flex h-full w-full max-w-xl flex-col overflow-y-auto border-[#1C1C1C] 2xl:max-w-2xl",
              side === "right" ? "ml-auto border-l" : "mr-auto border-r",
              isCharcoal
                ? "bg-[#1C1C1C] text-[#FFFFFF]"
                : "bg-[#F4F4F2] text-[#1C1C1C]"
            )}
          >
            <div
              className={cn(
                "flex items-center justify-between border-b px-4 py-4 sm:px-8 sm:py-5",
                isCharcoal ? "border-[#FFFFFF]/20" : "border-[#1C1C1C]"
              )}
            >
              <div>
                {subtitle ? (
                  <p className="font-mono text-[11px] tracking-[0.18em] text-terracotta uppercase">
                    {subtitle}
                  </p>
                ) : null}
                <h2 className="font-display text-xl font-bold tracking-tight uppercase sm:text-2xl">
                  {title}
                </h2>
              </div>

              <Button
                type="button"
                variant="terracotta"
                size="sm"
                chamfer
                onClick={onClose}
                aria-label="Close drawer"
                className="h-10 w-10 p-0"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </Button>
            </div>

            <div className="flex-1 px-4 py-5 sm:px-8 sm:py-8">{children}</div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
