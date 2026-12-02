"use client";

import { useEffect, useRef, type JSX, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import type Lenis from "lenis";
import {
  acquireOverlayLenisLock,
  clearStudioLenisInstance,
  createStudioLenis,
  smoothScrollToHash,
} from "@/lib/lenis";
import { ensureGsapRegistered, ScrollTrigger } from "@/lib/gsap-registry";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useSectionHashSync } from "@/hooks/useSectionHashSync";
import { useUiStore } from "@/store/useUiStore";

export interface SmoothScrollProviderProps {
  readonly children: ReactNode;
}

export function SmoothScrollProvider({
  children,
}: SmoothScrollProviderProps): JSX.Element {
  const pathname = usePathname();
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const isMenuOpen = useUiStore((s) => s.isMenuOpen);
  const isContactOpen = useUiStore((s) => s.isContactOpen);
  const selectedProjectId = useUiStore((s) => s.selectedProjectId);
  const lenisRef = useRef<Lenis | null>(null);

  const isAnyStoreOverlayOpen =
    isMenuOpen || isContactOpen || Boolean(selectedProjectId);

  useSectionHashSync(pathname);

  useEffect(() => {
    // Keep native 120Hz touch scrolling on mobile/coarse-pointer devices; run Lenis on desktop
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(max-width: 767px), (pointer: coarse)").matches
    ) {
      return;
    }

    const gsapInstance = ensureGsapRegistered();
    const lenis = createStudioLenis({ prefersReducedMotion });
    lenisRef.current = lenis;

    if (!lenis) {
      return;
    }

    lenis.on("scroll", ScrollTrigger.update);

    const updateTicker = (timeSeconds: number): void => {
      lenis.raf(timeSeconds * 1000);
    };

    gsapInstance.ticker.add(updateTicker);
    gsapInstance.ticker.lagSmoothing(500, 33);

    // Smoothly scroll to initial URL hash if navigated from a subpage (e.g. /privacy-policy -> /#services)
    if (window.location.hash) {
      const targetHash = window.location.hash;
      window.setTimeout(() => {
        smoothScrollToHash(targetHash);
      }, 80);
    }

    return () => {
      gsapInstance.ticker.remove(updateTicker);
      lenis.destroy();
      clearStudioLenisInstance(lenis);
      lenisRef.current = null;
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (pathname === "/" && window.location.hash) {
      const targetHash = window.location.hash;
      const timer = window.setTimeout(() => {
        smoothScrollToHash(targetHash);
      }, 90);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [pathname]);

  useEffect(() => {
    if (!isAnyStoreOverlayOpen) {
      return;
    }
    return acquireOverlayLenisLock();
  }, [isAnyStoreOverlayOpen]);

  // Next.js Dev Error Overlay Scroll & Selection Guard:
  // Stops wheel/touch events from propagating to the underlying page when interacting with the dev error dialog
  useEffect(() => {
    const handleCaptureScroll = (e: Event): void => {
      const path = typeof e.composedPath === "function" ? e.composedPath() : [];
      const isOverErrorOverlay = path.some((node) => {
        const el = node as Element;
        return (
          el.nodeName === "NEXTJS-PORTAL" ||
          el.id === "nextjs__container_errors__" ||
          (typeof el.hasAttribute === "function" &&
            (el.hasAttribute("data-nextjs-dialog") ||
              el.hasAttribute("data-nextjs-dialog-overlay") ||
              el.hasAttribute("data-lenis-prevent")))
        );
      });

      if (isOverErrorOverlay) {
        e.stopPropagation();
      }
    };

    window.addEventListener("wheel", handleCaptureScroll, {
      capture: true,
      passive: true,
    });
    window.addEventListener("touchmove", handleCaptureScroll, {
      capture: true,
      passive: true,
    });

    return () => {
      window.removeEventListener("wheel", handleCaptureScroll, {
        capture: true,
      });
      window.removeEventListener("touchmove", handleCaptureScroll, {
        capture: true,
      });
    };
  }, []);

  return <>{children}</>;
}
