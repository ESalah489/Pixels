"use client";

import { useEffect, useRef, type JSX } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { PixelsMonogram } from "@/assets/PixelsMonogram";
import { acquireOverlayLenisLock } from "@/lib/lenis";
import { useSmoothSectionNav } from "@/hooks/useSmoothSectionNav";
import { useUiStore } from "@/store/useUiStore";
import { SITE_CONFIG } from "@/utils/seo";
import { formatPhoneHref } from "@/utils/formatters";

interface MenuGridItem {
  readonly number: string;
  readonly label: string;
  readonly href?: string;
  readonly action?: "contact";
}

const MENU_GRID_ITEMS: readonly MenuGridItem[] = [
  { number: "01", label: "EXPERIENCE", href: "#stats" },
  { number: "02", label: "SERVICES", href: "#services" },
  { number: "03", label: "PRINCIPLES", href: "#principles" },
  { number: "04", label: "PROJECTS", href: "#projects" },
  { number: "05", label: "SYSTEM", href: "#system" },
  { number: "06", label: "CONTACT", action: "contact" },
];

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function MenuDrawer(): JSX.Element {
  const isMenuOpen = useUiStore((s) => s.isMenuOpen);
  const closeMenu = useUiStore((s) => s.closeMenu);
  const openContact = useUiStore((s) => s.openContact);
  const prefersReducedMotion = useReducedMotion();
  const { navigateToSection } = useSmoothSectionNav();

  const overlayRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isMenuOpen) return;

    const releaseLenis = acquireOverlayLenisLock();
    previousFocusRef.current = document.activeElement as HTMLElement | null;

    const focusTimer = window.setTimeout(() => {
      const container = overlayRef.current;
      if (!container) return;
      const focusable =
        container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
      focusable[0]?.focus();
    }, 30);

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        return;
      }

      if (event.key === "Tab" && overlayRef.current) {
        const focusable = Array.from(
          overlayRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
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
  }, [isMenuOpen, closeMenu]);

  return (
    <AnimatePresence>
      {isMenuOpen ? (
        <motion.div
          key="menu-drawer-overlay"
          ref={overlayRef}
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-label="PIXELS Studio Navigation"
          initial={{ opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{
            opacity: 0,
            y: -20,
            transition: { duration: 0.22, ease: [0.32, 0, 0.67, 0] },
          }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[#171717] px-5 py-6 text-[#FFFFFF] sm:px-10 sm:py-8 lg:px-16 lg:py-9"
        >
          {/* Top Navigation Header Strip */}
          <div className="mx-auto flex w-full max-w-[1760px] items-center justify-between gap-3 border-b border-[#FFFFFF]/10 pb-5 sm:pb-6">
            <div className="flex items-center gap-2.5 sm:gap-3.5">
              <PixelsMonogram
                variant="terracotta"
                className="h-7 w-6 sm:h-8 sm:w-7"
              />
              <span className="font-display text-base font-bold tracking-[0.2em] text-[#FFFFFF] uppercase sm:text-xl sm:tracking-[0.22em]">
                PIXELS
              </span>
              <span className="hidden font-mono text-xs tracking-[0.18em] text-[#9A9A9A] uppercase sm:inline">
                {"// NAVIGATION"}
              </span>
            </div>

            <motion.button
              type="button"
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              onClick={closeMenu}
              aria-label="Close navigation menu"
              className="focus-white inline-flex h-9 cursor-pointer items-center justify-center bg-terracotta px-4 font-mono text-[11px] font-bold tracking-[0.15em] text-[#FFFFFF] uppercase transition-colors duration-200 hover:bg-bhover sm:h-10 sm:px-5 sm:text-xs"
            >
              <span className="text-[#FFFFFF]">CLOSE [×]</span>
            </motion.button>
          </div>

          {/* Center 2-Column x 3-Row Numbered Directory */}
          <nav
            aria-label="Studio directory"
            className="mx-auto my-auto w-full max-w-[1760px] py-8 sm:py-12"
          >
            <ul className="grid grid-cols-1 gap-x-12 md:grid-cols-2">
              {MENU_GRID_ITEMS.map((item, idx) => (
                <motion.li
                  key={item.number}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.28,
                    delay: prefersReducedMotion ? 0 : idx * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="border-b border-[#FFFFFF]/10"
                >
                  {item.action === "contact" ? (
                    <button
                      type="button"
                      onClick={() => openContact()}
                      className="focus-white group flex w-full cursor-pointer items-baseline gap-2.5 py-5 text-left font-display text-2xl font-bold tracking-tight text-[#FFFFFF] uppercase transition-all duration-200 hover:translate-x-2 hover:text-terracotta sm:gap-3 sm:py-7 sm:text-4xl lg:py-8 lg:text-[46px]"
                    >
                      <span>{item.number}</span>
                      <span>/</span>
                      <span>{item.label}</span>
                    </button>
                  ) : (
                    <a
                      href={item.href ? `/${item.href}` : "/"}
                      onClick={(event) => {
                        event.preventDefault();
                        if (item.href) {
                          navigateToSection(item.href, closeMenu);
                        }
                      }}
                      className="focus-white group flex w-full items-baseline gap-2.5 py-5 font-display text-2xl font-bold tracking-tight text-[#FFFFFF] uppercase transition-all duration-200 hover:translate-x-2 hover:text-terracotta sm:gap-3 sm:py-7 sm:text-4xl lg:py-8 lg:text-[46px]"
                    >
                      <span>{item.number}</span>
                      <span>/</span>
                      <span>{item.label}</span>
                    </a>
                  )}
                </motion.li>
              ))}
            </ul>
          </nav>

          {/* Bottom Contact Metadata Strip */}
          <div className="mx-auto flex w-full max-w-[1760px] flex-col justify-between gap-2.5 border-t border-[#FFFFFF]/10 pt-4 font-mono text-[11px] tracking-[0.12em] text-[#B8B8B8] uppercase sm:flex-row sm:items-center sm:pt-5 sm:text-xs">
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="focus-white transition-colors hover:text-[#FFFFFF]"
            >
              {SITE_CONFIG.email}
            </a>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={formatPhoneHref(SITE_CONFIG.phones[0])}
                className="focus-white transition-colors hover:text-[#FFFFFF]"
              >
                {SITE_CONFIG.phones[0]}
              </a>
              <span className="text-[#FFFFFF]/35" aria-hidden="true">
                |
              </span>
              <a
                href={formatPhoneHref(SITE_CONFIG.phones[1])}
                className="focus-white transition-colors hover:text-[#FFFFFF]"
              >
                {SITE_CONFIG.phones[1]}
              </a>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
