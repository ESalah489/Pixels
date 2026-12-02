"use client";

import { useEffect, useRef, type CSSProperties, type JSX, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { acquireOverlayLenisLock } from "@/lib/lenis";

export interface ModalProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly title: string;
  readonly badge?: string;
  readonly children: ReactNode;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function Modal({
  isOpen,
  onClose,
  title,
  badge,
  children,
}: ModalProps): JSX.Element {
  const modalRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const releaseLenis = acquireOverlayLenisLock();
    previousFocusRef.current = document.activeElement as HTMLElement | null;

    const focusTimer = window.setTimeout(() => {
      const container = modalRef.current;
      if (!container) return;
      const focusable =
        container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
      focusable[0]?.focus();
    }, 30);

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "Tab" && modalRef.current) {
        const focusable = Array.from(
          modalRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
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

  const chamferStyle: CSSProperties = {
    ["--chamfer-size" as string]: "28px",
  };

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          key="modal-overlay"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <motion.div
            key="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1C1C1C]/80 backdrop-blur-[3px]"
            aria-hidden="true"
          />

          <motion.div
            key="modal-content"
            ref={modalRef}
            data-lenis-prevent
            style={chamferStyle}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{
              opacity: 0,
              y: 18,
              scale: 0.96,
              transition: { duration: 0.2, ease: [0.32, 0, 0.67, 0] },
            }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="chamfer-tr-bl relative z-10 max-h-[90vh] w-full max-w-5xl overflow-y-auto border border-[#1C1C1C] bg-[#F4F4F2] text-[#1C1C1C] shadow-2xl 2xl:max-w-6xl"
          >
            <div className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-[#1C1C1C] bg-[#F4F4F2] px-4 py-3.5 sm:px-8 sm:py-4">
              <div className="flex flex-wrap items-center gap-3">
                {badge ? (
                  <span className="bg-terracotta px-2.5 py-1 font-mono text-[11px] font-bold tracking-[0.16em] text-[#FFFFFF] uppercase">
                    {badge}
                  </span>
                ) : null}
                <h2 className="font-display text-lg font-bold tracking-tight uppercase sm:text-2xl">
                  {title}
                </h2>
              </div>

              <Button
                type="button"
                variant="charcoal"
                size="sm"
                chamfer
                onClick={onClose}
                aria-label="Close project details"
                className="h-10 w-10 p-0"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </Button>
            </div>

            <div className="p-4 sm:p-8">{children}</div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
