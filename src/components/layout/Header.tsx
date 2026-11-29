"use client";

import { useEffect, useRef, useState, type JSX } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PixelsMonogram } from "@/assets/PixelsMonogram";
import { smoothScrollToHash } from "@/lib/lenis";
import { useUiStore } from "@/store/useUiStore";
import { cn } from "@/utils/cn";

const TOP_HERO_THRESHOLD = 72;
const SCROLL_DIRECTION_DELTA = 6;

export function Header(): JSX.Element {
  const pathname = usePathname();
  const openMenu = useUiStore((s) => s.openMenu);
  const openContact = useUiStore((s) => s.openContact);
  const prefersReducedMotion = useReducedMotion();

  const [isVisible, setIsVisible] = useState<boolean>(true);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const lastScrollYRef = useRef<number>(0);

  useEffect(() => {
    let ticking = false;
    lastScrollYRef.current = window.scrollY;

    const updateNavbarState = (): void => {
      const currentY = Math.max(0, window.scrollY);
      const prevY = lastScrollYRef.current;
      const diff = currentY - prevY;

      const pastHeroTop = currentY > TOP_HERO_THRESHOLD;
      setIsScrolled(pastHeroTop);

      if (!pastHeroTop) {
        setIsVisible(true);
        lastScrollYRef.current = currentY;
      } else if (diff > SCROLL_DIRECTION_DELTA) {
        setIsVisible(false);
        lastScrollYRef.current = currentY;
      } else if (diff < -SCROLL_DIRECTION_DELTA) {
        setIsVisible(true);
        lastScrollYRef.current = currentY;
      }

      ticking = false;
    };

    const handleScroll = (): void => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateNavbarState);
      }
    };

    updateNavbarState();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <motion.header
      initial={false}
      animate={{ y: isVisible ? "0%" : "-115%" }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { duration: 0.3, ease: [0.22, 1, 0.36, 1] }
      }
      className={cn(
        "fixed top-0 right-0 left-0 z-40 w-full transition-[background-color,border-color,backdrop-filter] duration-250",
        isScrolled
          ? "pointer-events-auto border-b border-[#1C1C1C]/15 bg-[#F4F4F2]/92 shadow-xs backdrop-blur-md"
          : "pointer-events-none border-b border-transparent bg-transparent"
      )}
    >
      <div
        className={cn(
          "relative mx-auto flex max-w-[1920px] items-center justify-between px-4 transition-all duration-250 sm:px-8 md:px-8 lg:px-10 xl:px-12",
          isScrolled
            ? "h-16 sm:h-[70px]"
            : "h-20 items-start pt-4 sm:h-24 sm:pt-5 md:h-36 md:pt-6 lg:h-48 lg:pt-8"
        )}
      >
        {/* Top-left: Bold orange (#69984b) geometric chamfered P monogram SVG */}
        <Link
          href="/"
          aria-label="PIXELS Studio Home"
          onClick={(event) => {
            if (pathname === "/") {
              event.preventDefault();
              smoothScrollToHash("#top");
            }
          }}
          className="pointer-events-auto inline-flex shrink-0 items-center justify-center"
        >
          <PixelsMonogram
            variant="terracotta"
            className={cn(
              "transition-all duration-250",
              isScrolled
                ? "h-9 w-8 sm:h-10 sm:w-9"
                : "h-11 w-9 sm:h-14 sm:w-12 md:h-20 md:w-[70px] lg:h-28 lg:w-24 xl:h-36 xl:w-[122px]"
            )}
          />
        </Link>

        {/* Actions: Compact on mobile, anchored to 60% (md) / 62.5% (lg+) vertical grid line */}
        <nav
          aria-label="Primary actions"
          className={cn(
            "pointer-events-auto flex items-center gap-2 sm:gap-2.5 md:absolute md:right-8 md:left-[60%] md:justify-between md:pl-3 lg:right-10 lg:left-[62.5%] lg:pl-4 xl:right-12",
            isScrolled
              ? "md:top-1/2 md:-translate-y-1/2"
              : "md:top-6 lg:top-8"
          )}
        >
          {/* Rectangular #69984b button MENU = (strictly #FFFFFF text & double lines) */}
          <motion.button
            type="button"
            onClick={openMenu}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
            aria-label="Open studio navigation menu"
            style={{ backgroundColor: "#69984b" }}
            className="focus-white group inline-flex h-9 cursor-pointer items-center justify-between gap-2.5 px-3.5 font-mono text-[11px] font-bold tracking-[0.14em] text-[#FFFFFF] uppercase transition-colors duration-200 hover:bg-[#4b6b36] sm:h-10 sm:min-w-[116px] sm:px-4 lg:min-w-[128px] lg:px-5 lg:text-xs xl:min-w-[144px]"
          >
            <span className="text-[#FFFFFF]">MENU</span>
            <span className="flex flex-col gap-[5px]" aria-hidden="true">
              <span className="block h-[2px] w-4 bg-[#FFFFFF] transition-transform duration-200 group-hover:translate-x-[2px] lg:w-[20px]" />
              <span className="block h-[2px] w-4 bg-[#FFFFFF] transition-transform duration-200 group-hover:-translate-x-[2px] lg:w-[20px]" />
            </span>
          </motion.button>

          {/* Off-white #F4F4F2 button CONTACT -> (dark #1C1C1C text) */}
          <motion.button
            type="button"
            onClick={() => openContact()}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
            aria-label="Open project inquiry drawer"
            className={cn(
              "group inline-flex h-9 cursor-pointer items-center justify-between gap-2 bg-[#F4F4F2] px-3.5 font-mono text-[11px] font-bold tracking-[0.14em] text-[#1C1C1C] uppercase shadow-xs transition-colors duration-200 hover:bg-[#1C1C1C] hover:text-[#FFFFFF] sm:h-10 sm:min-w-[122px] sm:px-4 lg:min-w-[134px] lg:px-5 lg:text-xs xl:min-w-[156px]",
              isScrolled && "border border-[#1C1C1C]/25"
            )}
          >
            <span>CONTACT</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </motion.button>
        </nav>
      </div>
    </motion.header>
  );
}
