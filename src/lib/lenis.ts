"use client";

import Lenis from "lenis";

export interface CreateLenisOptions {
  readonly prefersReducedMotion: boolean;
}

let activeLenisInstance: Lenis | null = null;
let activeOverlayLocks = 0;

export function createStudioLenis({
  prefersReducedMotion,
}: CreateLenisOptions): Lenis | null {
  if (typeof window === "undefined" || prefersReducedMotion) {
    activeLenisInstance = null;
    return null;
  }

  const instance = new Lenis({
    duration: 1.08,
    easing: (t: number): number => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.95,
    touchMultiplier: 1.2,
    autoRaf: false,
  });

  activeLenisInstance = instance;

  if (activeOverlayLocks > 0) {
    instance.stop();
  }

  return instance;
}

export function clearStudioLenisInstance(instance: Lenis | null): void {
  if (activeLenisInstance === instance) {
    activeLenisInstance = null;
  }
}

function applyScrollLockDomState(locked: boolean): void {
  if (typeof document === "undefined") return;

  if (locked) {
    activeLenisInstance?.stop();
    document.documentElement.classList.add("lenis-stopped");
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
  } else {
    document.documentElement.classList.remove("lenis-stopped");
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
    activeLenisInstance?.start();
  }
}

/**
 * Acquires a global overlay lock that immediately stops Lenis smooth scrolling
 * and prevents background document scrolling until the returned release callback runs.
 */
export function acquireOverlayLenisLock(): () => void {
  activeOverlayLocks += 1;
  applyScrollLockDomState(true);

  let released = false;
  return (): void => {
    if (released) return;
    released = true;
    activeOverlayLocks = Math.max(0, activeOverlayLocks - 1);
    if (activeOverlayLocks === 0) {
      applyScrollLockDomState(false);
    }
  };
}
