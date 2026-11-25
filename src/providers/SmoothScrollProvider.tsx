"use client";

import { useEffect, useRef, type JSX, type ReactNode } from "react";
import type Lenis from "lenis";
import {
  acquireOverlayLenisLock,
  clearStudioLenisInstance,
  createStudioLenis,
} from "@/lib/lenis";
import { ensureGsapRegistered, ScrollTrigger } from "@/lib/gsap-registry";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useUiStore } from "@/store/useUiStore";

export interface SmoothScrollProviderProps {
  readonly children: ReactNode;
}

export function SmoothScrollProvider({
  children,
}: SmoothScrollProviderProps): JSX.Element {
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const isMenuOpen = useUiStore((s) => s.isMenuOpen);
  const isContactOpen = useUiStore((s) => s.isContactOpen);
  const selectedProjectId = useUiStore((s) => s.selectedProjectId);
  const lenisRef = useRef<Lenis | null>(null);

  const isAnyStoreOverlayOpen =
    isMenuOpen || isContactOpen || Boolean(selectedProjectId);

  useEffect(() => {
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
    gsapInstance.ticker.lagSmoothing(0);

    return () => {
      gsapInstance.ticker.remove(updateTicker);
      lenis.destroy();
      clearStudioLenisInstance(lenis);
      lenisRef.current = null;
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!isAnyStoreOverlayOpen) {
      return;
    }
    return acquireOverlayLenisLock();
  }, [isAnyStoreOverlayOpen]);

  return <>{children}</>;
}
