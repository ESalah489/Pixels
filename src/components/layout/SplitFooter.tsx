"use client";

import { useState, type JSX } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PixelsMonogram } from "@/assets/PixelsMonogram";
import { useSmoothSectionNav } from "@/hooks/useSmoothSectionNav";
import { SITE_CONFIG } from "@/utils/seo";
import { formatPhoneHref } from "@/utils/formatters";
import { useUiStore } from "@/store/useUiStore";

interface FooterDirectoryItem {
  readonly label: string;
  readonly href?: string;
  readonly action?: "contact";
}

const FOOTER_DIRECTORY: readonly FooterDirectoryItem[] = [
  { label: "SERVICES", href: "#services" },
  { label: "PROJECTS", href: "#projects" },
  { label: "ABOUT", href: "#stats" },
  { label: "FOUNDERS // TEAM", href: "#team" },
  { label: "FAQ // PROTOCOL", href: "#faq" },
  // { label: "CAREERS", action: "contact" },
  { label: "CONTACT", action: "contact" },
];

export function SplitFooter(): JSX.Element {
  const openContact = useUiStore((s) => s.openContact);
  const prefersReducedMotion = useReducedMotion();
  const { navigateToSection } = useSmoothSectionNav();
  const [isMobileLinksOpen, setIsMobileLinksOpen] = useState<boolean>(false);

  return (
    <footer className="on-terracotta relative bg-terracotta text-[#FFFFFF]">
      <div className="mx-auto grid max-w-[1920px] grid-cols-1 px-4 pt-10 pb-9 sm:px-10 sm:pt-14 sm:pb-12 lg:grid-cols-12 lg:gap-12 lg:px-12 lg:pt-16 2xl:gap-16 2xl:px-16 2xl:pt-20 2xl:pb-16">
        {/* Left Column: Brand Spaced Label, Mission Text, Dark CONTACT US Button, Contacts, & Large P Monogram */}
        <div className="flex flex-col justify-between lg:col-span-5">
          <div className="space-y-5 sm:space-y-6">
            <p className="font-mono text-xs font-bold tracking-[0.34em] text-[#FFFFFF] uppercase">
              PIXELS
            </p>

            <p className="max-w-sm font-display text-sm leading-[1.45] font-bold tracking-[0.04em] text-[#FFFFFF] uppercase sm:text-[15px] 2xl:max-w-md 2xl:text-base">
              WE TURN CREATIVE IDEAS INTO DIGITAL EXPERIENCES, SMART SOLUTIONS,
              AND MEANINGFUL BUSINESS GROWTH.
            </p>

            <div>
              <Button
                type="button"
                variant="charcoal"
                size="sm"
                chamfer
                technicalCorners
                onClick={() => openContact()}
                aria-label="Open contact inquiry drawer"
              >
                CONTACT US
              </Button>
            </div>

            {/* Official Studio Contact Coordinates */}
            <div className="space-y-2 pt-2 font-mono text-[11px] font-bold tracking-[0.08em] text-[#FFFFFF] sm:text-xs">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="focus-white block text-[#FFFFFF] hover:underline w-fit"
              >
                {SITE_CONFIG.email}
              </a>
              <a
                href={formatPhoneHref(SITE_CONFIG.phones[0])}
                className="focus-white text-[#FFFFFF] hover:underline"
              >
                {SITE_CONFIG.phones[0]}
              </a>
            </div>
          </div>

          {/* Oversized Pure Geometric P Monogram Anchored at Bottom-Left */}
          <div className="mt-10 pt-4 sm:mt-16 lg:mt-24">
            <PixelsMonogram
              variant="white"
              className="h-28 w-24 sm:h-40 sm:w-34 lg:h-48 lg:w-40 2xl:h-56 2xl:w-48"
              aria-label="PIXELS Geometric Monogram"
            />
          </div>
        </div>

        {/* Right Column: Mobile QUICK LINKS Accordion + Desktop Full Stacked Links */}
        <div className="mt-8 flex flex-col justify-between lg:col-span-7 lg:mt-0">
          <div>
            {/* MOBILE ONLY (< md): Collapsible QUICK LINKS Accordion */}
            <div className="border-y border-[#FFFFFF]/30 md:hidden">
              <button
                id="mobile-quick-links-trigger"
                type="button"
                aria-expanded={isMobileLinksOpen}
                aria-controls="mobile-quick-links-panel"
                aria-label="Toggle navigation quick links menu"
                onClick={() => setIsMobileLinksOpen((prev) => !prev)}
                className="focus-white flex w-full cursor-pointer items-center justify-between py-4 text-left font-display text-sm font-bold tracking-[0.12em] text-[#FFFFFF] uppercase"
              >
                <span className="text-[#FFFFFF]">QUICK LINKS</span>
                <span
                  className="inline-flex h-6 w-6 items-center justify-center text-[#FFFFFF]"
                  aria-hidden="true"
                >
                  {isMobileLinksOpen ? (
                    <Minus className="h-4 w-4 text-[#FFFFFF]" />
                  ) : (
                    <Plus className="h-4 w-4 text-[#FFFFFF]" />
                  )}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isMobileLinksOpen ? (
                  <motion.nav
                    id="mobile-quick-links-panel"
                    role="region"
                    aria-labelledby="mobile-quick-links-trigger"
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { height: 0, opacity: 0 }
                    }
                    animate={{ height: "auto", opacity: 1 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { height: 0, opacity: 0 }
                    }
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden border-t border-[#FFFFFF]/30"
                  >
                    <ul className="divide-y divide-[#FFFFFF]/25">
                      {FOOTER_DIRECTORY.map((item) => (
                        <li key={item.label}>
                          {item.action === "contact" ? (
                            <button
                              type="button"
                              aria-label={item.label}
                              onClick={() => {
                                setIsMobileLinksOpen(false);
                                openContact();
                              }}
                              className="focus-white flex w-full cursor-pointer items-center py-3.5 pl-2 text-left font-display text-sm font-bold tracking-[0.1em] text-[#FFFFFF] uppercase transition-transform duration-200 hover:translate-x-1.5"
                            >
                              <span className="text-[#FFFFFF]">
                                {item.label}
                              </span>
                            </button>
                          ) : (
                            <a
                              href={item.href ? `/${item.href}` : "/"}
                              onClick={(event) => {
                                event.preventDefault();
                                setIsMobileLinksOpen(false);
                                if (item.href) {
                                  navigateToSection(item.href);
                                }
                              }}
                              className="focus-white flex w-full items-center py-3.5 pl-2 font-display text-sm font-bold tracking-[0.1em] text-[#FFFFFF] uppercase transition-transform duration-200 hover:translate-x-1.5"
                            >
                              <span className="text-[#FFFFFF]">
                                {item.label}
                              </span>
                            </a>
                          )}
                        </li>
                      ))}
                    </ul>
                  </motion.nav>
                ) : null}
              </AnimatePresence>
            </div>

            {/* TABLET & DESKTOP (md+): Full-Width Stacked Smooth-Scroll Links */}
            <nav
              aria-label="Footer directory"
              className="hidden w-full md:block"
            >
              <ul className="divide-y divide-[#FFFFFF]/30 border-y border-[#FFFFFF]/30">
                {FOOTER_DIRECTORY.map((item) => (
                  <li key={item.label}>
                    {item.action === "contact" ? (
                      <button
                        type="button"
                        aria-label={item.label}
                        onClick={() => openContact()}
                        className="focus-white flex w-full cursor-pointer items-center py-4 text-left font-display text-sm font-bold tracking-[0.1em] text-[#FFFFFF] uppercase transition-transform duration-200 hover:translate-x-1.5 sm:py-4.5 sm:text-base"
                      >
                        <span className="text-[#FFFFFF]">{item.label}</span>
                      </button>
                    ) : (
                      <a
                        href={item.href ? `/${item.href}` : "/"}
                        onClick={(event) => {
                          event.preventDefault();
                          if (item.href) {
                            navigateToSection(item.href);
                          }
                        }}
                        className="focus-white flex w-full items-center py-4 font-display text-sm font-bold tracking-[0.1em] text-[#FFFFFF] uppercase transition-transform duration-200 hover:translate-x-1.5 sm:py-4.5 sm:text-base"
                      >
                        <span className="text-[#FFFFFF]">{item.label}</span>
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-8 flex items-center gap-2.5 sm:mt-10">
              {/* <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="PIXELS on LinkedIn"
                className="focus-white inline-flex h-9 w-9 items-center justify-center border border-[rgba(255,255,255,0.65)] bg-transparent font-mono text-[11px] font-bold text-[#FFFFFF] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFFFFF]/15"
              >
                IN
              </a> */}
              {/* <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="PIXELS on X"
                className="focus-white inline-flex h-9 w-9 items-center justify-center border border-[rgba(255,255,255,0.65)] bg-transparent font-mono text-[11px] font-bold text-[#FFFFFF] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFFFFF]/15"
              >
                X
              </a> */}
              <a
                href="https://www.instagram.com/pixels.tech?cnvx=MWN4dXJheWwweGhoMg%3D%3D&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="PIXELS on Instagram"
                className="focus-white inline-flex h-9 w-9 items-center justify-center border border-[rgba(255,255,255,0.65)] bg-transparent font-mono text-[11px] font-bold text-[#FFFFFF] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFFFFF]/15"
              >
                IG
              </a>

              {/* Facebook */}
              {/* <a
                href="https://www.facebook.com/YOUR_USERNAME"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="PIXELS on Facebook"
                className="focus-white inline-flex h-9 w-9 items-center justify-center border border-[rgba(255,255,255,0.65)] bg-transparent font-mono text-[11px] font-bold text-[#FFFFFF] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFFFFF]/15"
              >
                FB
              </a> */}
            </div>

          </div>

          {/* Bottom Legal & Copyright Divider Row */}
          <div className="mt-8 flex flex-col justify-end gap-3 border-t border-[#FFFFFF]/30 pt-5 font-mono text-[10px] font-bold tracking-[0.12em] text-[#FFFFFF] uppercase  sm:flex-row sm:items-center sm:text-[11px]">
            <span>© 2026 PIXELS. ALL RIGHTS RESERVED.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
