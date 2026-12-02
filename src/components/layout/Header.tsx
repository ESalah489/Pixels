"use client";

import { useEffect, useRef, useState, type JSX } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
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
          "relative mx-auto flex max-w-[1920px] items-center justify-between px-4 transition-all duration-250 sm:px-8 md:px-8 lg:px-10 xl:px-12 2xl:px-16",
          isScrolled
            ? "h-16 sm:h-[70px] xl:h-[74px] 2xl:h-20"
            : "h-20 items-start pt-4 sm:h-24 sm:pt-5 md:h-36 md:pt-6 lg:h-48 lg:pt-8 xl:h-52 xl:pt-9 2xl:h-56 2xl:pt-10"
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
                ? "h-9 w-8 sm:h-10 sm:w-9 2xl:h-11 2xl:w-10"
                : "h-11 w-9 sm:h-14 sm:w-12 md:h-20 md:w-[70px] lg:h-28 lg:w-24 xl:h-36 xl:w-[122px] 2xl:h-40 2xl:w-[136px]"
            )}
          />
        </Link>

        {/* Actions: Compact on mobile, anchored to 60% (md) / 62.5% (lg+) vertical grid line */}
        <nav
          aria-label="Primary actions"
          className={cn(
            "pointer-events-auto flex items-center gap-2 sm:gap-2.5 md:absolute md:right-8 md:left-[60%] md:justify-between md:pl-3 lg:right-10 lg:left-[62.5%] lg:pl-4 xl:right-12 2xl:right-16 2xl:pl-6",
            isScrolled
              ? "md:top-1/2 md:-translate-y-1/2"
              : "md:top-6 lg:top-8 xl:top-9 2xl:top-10"
          )}
        >
          {/* GSAP Dual-Chamfer #69984b button MENU */}
          <Button
            type="button"
            variant="terracotta"
            size="sm"
            chamfer
            technicalCorners
            onClick={openMenu}
            aria-label="Open studio navigation menu"
            className="sm:min-w-[116px] lg:min-w-[128px] xl:min-w-[144px] 2xl:min-w-[164px]"
            icon={
              <span className="flex flex-col gap-[4px]" aria-hidden="true">
                <span className="block h-[2px] w-3.5 bg-current" />
                <span className="block h-[2px] w-3.5 bg-current" />
              </span>
            }
            iconPosition="right"
          >
            MENU
          </Button>

          {/* GSAP Dual-Chamfer Off-white #F4F4F2 button CONTACT */}
          <Button
            type="button"
            variant="canvas"
            size="sm"
            chamfer
            technicalCorners
            onClick={() => openContact()}
            aria-label="Open project inquiry drawer"
            className="sm:min-w-[122px] lg:min-w-[134px] xl:min-w-[156px] 2xl:min-w-[176px]"
            icon={<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />}
            iconPosition="right"
          >
            CONTACT
          </Button>
        </nav>
      </div>
    </motion.header>
  );
}
