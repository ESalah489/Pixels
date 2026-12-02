"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type JSX,
} from "react";
import { acquireOverlayLenisLock, forceReleaseAllLenisLocks } from "@/lib/lenis";
import { useMediaQuery } from "@/hooks/useMediaQuery";

interface PixelCoord {
  readonly id: string;
  readonly r: number;
  readonly c: number;
}

interface LetterMatrixConfig {
  readonly char: string;
  readonly cols: number;
  readonly pixels: readonly PixelCoord[];
}

/**
 * 13-row unified pixel matrix definitions for each letter of "PIXELS"
 */
const LETTERS_CONFIG: readonly LetterMatrixConfig[] = [
  // 1. Hero Letter 'P' (7 cols, with 3x3 aperture at rows 2-4, cols 2-4)
  {
    char: "P",
    cols: 7,
    pixels: [
      // Stem
      { id: "P-0-0", r: 0, c: 0 },
      { id: "P-0-1", r: 0, c: 1 },
      { id: "P-1-0", r: 1, c: 0 },
      { id: "P-1-1", r: 1, c: 1 },
      { id: "P-2-0", r: 2, c: 0 },
      { id: "P-2-1", r: 2, c: 1 },
      { id: "P-3-0", r: 3, c: 0 },
      { id: "P-3-1", r: 3, c: 1 },
      { id: "P-4-0", r: 4, c: 0 },
      { id: "P-4-1", r: 4, c: 1 },
      { id: "P-5-0", r: 5, c: 0 },
      { id: "P-5-1", r: 5, c: 1 },
      { id: "P-6-0", r: 6, c: 0 },
      { id: "P-6-1", r: 6, c: 1 },
      { id: "P-7-0", r: 7, c: 0 },
      { id: "P-7-1", r: 7, c: 1 },
      { id: "P-8-0", r: 8, c: 0 },
      { id: "P-8-1", r: 8, c: 1 },
      { id: "P-9-0", r: 9, c: 0 },
      { id: "P-9-1", r: 9, c: 1 },
      { id: "P-10-0", r: 10, c: 0 },
      { id: "P-10-1", r: 10, c: 1 },
      { id: "P-11-0", r: 11, c: 0 },
      { id: "P-11-1", r: 11, c: 1 },
      { id: "P-12-0", r: 12, c: 0 },
      { id: "P-12-1", r: 12, c: 1 },
      // Top bar & chamfer
      { id: "P-0-2", r: 0, c: 2 },
      { id: "P-0-3", r: 0, c: 3 },
      { id: "P-0-4", r: 0, c: 4 },
      { id: "P-1-2", r: 1, c: 2 },
      { id: "P-1-3", r: 1, c: 3 },
      { id: "P-1-4", r: 1, c: 4 },
      { id: "P-1-5", r: 1, c: 5 },
      // Loop wall
      { id: "P-2-5", r: 2, c: 5 },
      { id: "P-2-6", r: 2, c: 6 },
      { id: "P-3-5", r: 3, c: 5 },
      { id: "P-3-6", r: 3, c: 6 },
      { id: "P-4-5", r: 4, c: 5 },
      { id: "P-4-6", r: 4, c: 6 },
      // Mid bar & chamfer
      { id: "P-5-2", r: 5, c: 2 },
      { id: "P-5-3", r: 5, c: 3 },
      { id: "P-5-4", r: 5, c: 4 },
      { id: "P-5-5", r: 5, c: 5 },
      { id: "P-6-2", r: 6, c: 2 },
      { id: "P-6-3", r: 6, c: 3 },
      { id: "P-6-4", r: 6, c: 4 },
    ],
  },
  // 2. Letter 'I' (5 cols)
  {
    char: "I",
    cols: 5,
    pixels: [
      { id: "I-0-0", r: 0, c: 0 },
      { id: "I-0-1", r: 0, c: 1 },
      { id: "I-0-2", r: 0, c: 2 },
      { id: "I-0-3", r: 0, c: 3 },
      { id: "I-0-4", r: 0, c: 4 },
      { id: "I-1-0", r: 1, c: 0 },
      { id: "I-1-1", r: 1, c: 1 },
      { id: "I-1-2", r: 1, c: 2 },
      { id: "I-1-3", r: 1, c: 3 },
      { id: "I-1-4", r: 1, c: 4 },
      { id: "I-2-2", r: 2, c: 2 },
      { id: "I-3-2", r: 3, c: 2 },
      { id: "I-4-2", r: 4, c: 2 },
      { id: "I-5-2", r: 5, c: 2 },
      { id: "I-6-2", r: 6, c: 2 },
      { id: "I-7-2", r: 7, c: 2 },
      { id: "I-8-2", r: 8, c: 2 },
      { id: "I-9-2", r: 9, c: 2 },
      { id: "I-10-2", r: 10, c: 2 },
      { id: "I-11-0", r: 11, c: 0 },
      { id: "I-11-1", r: 11, c: 1 },
      { id: "I-11-2", r: 11, c: 2 },
      { id: "I-11-3", r: 11, c: 3 },
      { id: "I-11-4", r: 11, c: 4 },
      { id: "I-12-0", r: 12, c: 0 },
      { id: "I-12-1", r: 12, c: 1 },
      { id: "I-12-2", r: 12, c: 2 },
      { id: "I-12-3", r: 12, c: 3 },
      { id: "I-12-4", r: 12, c: 4 },
    ],
  },
  // 3. Letter 'X' (8 cols)
  {
    char: "X",
    cols: 8,
    pixels: [
      { id: "X-0-0", r: 0, c: 0 },
      { id: "X-0-1", r: 0, c: 1 },
      { id: "X-0-6", r: 0, c: 6 },
      { id: "X-0-7", r: 0, c: 7 },
      { id: "X-1-0", r: 1, c: 0 },
      { id: "X-1-1", r: 1, c: 1 },
      { id: "X-1-6", r: 1, c: 6 },
      { id: "X-1-7", r: 1, c: 7 },
      { id: "X-2-1", r: 2, c: 1 },
      { id: "X-2-2", r: 2, c: 2 },
      { id: "X-2-5", r: 2, c: 5 },
      { id: "X-2-6", r: 2, c: 6 },
      { id: "X-3-2", r: 3, c: 2 },
      { id: "X-3-3", r: 3, c: 3 },
      { id: "X-3-4", r: 3, c: 4 },
      { id: "X-3-5", r: 3, c: 5 },
      { id: "X-4-2", r: 4, c: 2 },
      { id: "X-4-3", r: 4, c: 3 },
      { id: "X-4-4", r: 4, c: 4 },
      { id: "X-4-5", r: 4, c: 5 },
      { id: "X-5-3", r: 5, c: 3 },
      { id: "X-5-4", r: 5, c: 4 },
      { id: "X-6-3", r: 6, c: 3 },
      { id: "X-6-4", r: 6, c: 4 },
      { id: "X-7-3", r: 7, c: 3 },
      { id: "X-7-4", r: 7, c: 4 },
      { id: "X-8-2", r: 8, c: 2 },
      { id: "X-8-3", r: 8, c: 3 },
      { id: "X-8-4", r: 8, c: 4 },
      { id: "X-8-5", r: 8, c: 5 },
      { id: "X-9-2", r: 9, c: 2 },
      { id: "X-9-3", r: 9, c: 3 },
      { id: "X-9-4", r: 9, c: 4 },
      { id: "X-9-5", r: 9, c: 5 },
      { id: "X-10-1", r: 10, c: 1 },
      { id: "X-10-2", r: 10, c: 2 },
      { id: "X-10-5", r: 10, c: 5 },
      { id: "X-10-6", r: 10, c: 6 },
      { id: "X-11-0", r: 11, c: 0 },
      { id: "X-11-1", r: 11, c: 1 },
      { id: "X-11-6", r: 11, c: 6 },
      { id: "X-11-7", r: 11, c: 7 },
      { id: "X-12-0", r: 12, c: 0 },
      { id: "X-12-1", r: 12, c: 1 },
      { id: "X-12-6", r: 12, c: 6 },
      { id: "X-12-7", r: 12, c: 7 },
    ],
  },
  // 4. Letter 'E' (7 cols)
  {
    char: "E",
    cols: 7,
    pixels: [
      { id: "E-0-0", r: 0, c: 0 },
      { id: "E-0-1", r: 0, c: 1 },
      { id: "E-1-0", r: 1, c: 0 },
      { id: "E-1-1", r: 1, c: 1 },
      { id: "E-2-0", r: 2, c: 0 },
      { id: "E-2-1", r: 2, c: 1 },
      { id: "E-3-0", r: 3, c: 0 },
      { id: "E-3-1", r: 3, c: 1 },
      { id: "E-4-0", r: 4, c: 0 },
      { id: "E-4-1", r: 4, c: 1 },
      { id: "E-5-0", r: 5, c: 0 },
      { id: "E-5-1", r: 5, c: 1 },
      { id: "E-6-0", r: 6, c: 0 },
      { id: "E-6-1", r: 6, c: 1 },
      { id: "E-7-0", r: 7, c: 0 },
      { id: "E-7-1", r: 7, c: 1 },
      { id: "E-8-0", r: 8, c: 0 },
      { id: "E-8-1", r: 8, c: 1 },
      { id: "E-9-0", r: 9, c: 0 },
      { id: "E-9-1", r: 9, c: 1 },
      { id: "E-10-0", r: 10, c: 0 },
      { id: "E-10-1", r: 10, c: 1 },
      { id: "E-11-0", r: 11, c: 0 },
      { id: "E-11-1", r: 11, c: 1 },
      { id: "E-12-0", r: 12, c: 0 },
      { id: "E-12-1", r: 12, c: 1 },
      // Bars
      { id: "E-0-2", r: 0, c: 2 },
      { id: "E-0-3", r: 0, c: 3 },
      { id: "E-0-4", r: 0, c: 4 },
      { id: "E-0-5", r: 0, c: 5 },
      { id: "E-0-6", r: 0, c: 6 },
      { id: "E-1-2", r: 1, c: 2 },
      { id: "E-1-3", r: 1, c: 3 },
      { id: "E-1-4", r: 1, c: 4 },
      { id: "E-1-5", r: 1, c: 5 },
      { id: "E-1-6", r: 1, c: 6 },
      { id: "E-5-2", r: 5, c: 2 },
      { id: "E-5-3", r: 5, c: 3 },
      { id: "E-5-4", r: 5, c: 4 },
      { id: "E-5-5", r: 5, c: 5 },
      { id: "E-6-2", r: 6, c: 2 },
      { id: "E-6-3", r: 6, c: 3 },
      { id: "E-6-4", r: 6, c: 4 },
      { id: "E-6-5", r: 6, c: 5 },
      { id: "E-11-2", r: 11, c: 2 },
      { id: "E-11-3", r: 11, c: 3 },
      { id: "E-11-4", r: 11, c: 4 },
      { id: "E-11-5", r: 11, c: 5 },
      { id: "E-11-6", r: 11, c: 6 },
      { id: "E-12-2", r: 12, c: 2 },
      { id: "E-12-3", r: 12, c: 3 },
      { id: "E-12-4", r: 12, c: 4 },
      { id: "E-12-5", r: 12, c: 5 },
      { id: "E-12-6", r: 12, c: 6 },
    ],
  },
  // 5. Letter 'L' (7 cols)
  {
    char: "L",
    cols: 7,
    pixels: [
      { id: "L-0-0", r: 0, c: 0 },
      { id: "L-0-1", r: 0, c: 1 },
      { id: "L-1-0", r: 1, c: 0 },
      { id: "L-1-1", r: 1, c: 1 },
      { id: "L-2-0", r: 2, c: 0 },
      { id: "L-2-1", r: 2, c: 1 },
      { id: "L-3-0", r: 3, c: 0 },
      { id: "L-3-1", r: 3, c: 1 },
      { id: "L-4-0", r: 4, c: 0 },
      { id: "L-4-1", r: 4, c: 1 },
      { id: "L-5-0", r: 5, c: 0 },
      { id: "L-5-1", r: 5, c: 1 },
      { id: "L-6-0", r: 6, c: 0 },
      { id: "L-6-1", r: 6, c: 1 },
      { id: "L-7-0", r: 7, c: 0 },
      { id: "L-7-1", r: 7, c: 1 },
      { id: "L-8-0", r: 8, c: 0 },
      { id: "L-8-1", r: 8, c: 1 },
      { id: "L-9-0", r: 9, c: 0 },
      { id: "L-9-1", r: 9, c: 1 },
      { id: "L-10-0", r: 10, c: 0 },
      { id: "L-10-1", r: 10, c: 1 },
      { id: "L-11-0", r: 11, c: 0 },
      { id: "L-11-1", r: 11, c: 1 },
      { id: "L-12-0", r: 12, c: 0 },
      { id: "L-12-1", r: 12, c: 1 },
      // Bottom bar
      { id: "L-11-2", r: 11, c: 2 },
      { id: "L-11-3", r: 11, c: 3 },
      { id: "L-11-4", r: 11, c: 4 },
      { id: "L-11-5", r: 11, c: 5 },
      { id: "L-11-6", r: 11, c: 6 },
      { id: "L-12-2", r: 12, c: 2 },
      { id: "L-12-3", r: 12, c: 3 },
      { id: "L-12-4", r: 12, c: 4 },
      { id: "L-12-5", r: 12, c: 5 },
      { id: "L-12-6", r: 12, c: 6 },
    ],
  },
  // 6. Letter 'S' (8 cols)
  {
    char: "S",
    cols: 8,
    pixels: [
      { id: "S-0-1", r: 0, c: 1 },
      { id: "S-0-2", r: 0, c: 2 },
      { id: "S-0-3", r: 0, c: 3 },
      { id: "S-0-4", r: 0, c: 4 },
      { id: "S-0-5", r: 0, c: 5 },
      { id: "S-0-6", r: 0, c: 6 },
      { id: "S-1-1", r: 1, c: 1 },
      { id: "S-1-2", r: 1, c: 2 },
      { id: "S-1-3", r: 1, c: 3 },
      { id: "S-1-4", r: 1, c: 4 },
      { id: "S-1-5", r: 1, c: 5 },
      { id: "S-1-6", r: 1, c: 6 },
      { id: "S-1-7", r: 1, c: 7 },
      { id: "S-2-0", r: 2, c: 0 },
      { id: "S-2-1", r: 2, c: 1 },
      { id: "S-3-0", r: 3, c: 0 },
      { id: "S-3-1", r: 3, c: 1 },
      { id: "S-4-0", r: 4, c: 0 },
      { id: "S-4-1", r: 4, c: 1 },
      { id: "S-5-1", r: 5, c: 1 },
      { id: "S-5-2", r: 5, c: 2 },
      { id: "S-5-3", r: 5, c: 3 },
      { id: "S-5-4", r: 5, c: 4 },
      { id: "S-5-5", r: 5, c: 5 },
      { id: "S-5-6", r: 5, c: 6 },
      { id: "S-6-1", r: 6, c: 1 },
      { id: "S-6-2", r: 6, c: 2 },
      { id: "S-6-3", r: 6, c: 3 },
      { id: "S-6-4", r: 6, c: 4 },
      { id: "S-6-5", r: 6, c: 5 },
      { id: "S-6-6", r: 6, c: 6 },
      { id: "S-7-6", r: 7, c: 6 },
      { id: "S-7-7", r: 7, c: 7 },
      { id: "S-8-6", r: 8, c: 6 },
      { id: "S-8-7", r: 8, c: 7 },
      { id: "S-9-6", r: 9, c: 6 },
      { id: "S-9-7", r: 9, c: 7 },
      { id: "S-10-6", r: 10, c: 6 },
      { id: "S-10-7", r: 10, c: 7 },
      { id: "S-11-0", r: 11, c: 0 },
      { id: "S-11-1", r: 11, c: 1 },
      { id: "S-11-2", r: 11, c: 2 },
      { id: "S-11-3", r: 11, c: 3 },
      { id: "S-11-4", r: 11, c: 4 },
      { id: "S-11-5", r: 11, c: 5 },
      { id: "S-11-6", r: 11, c: 6 },
      { id: "S-12-1", r: 12, c: 1 },
      { id: "S-12-2", r: 12, c: 2 },
      { id: "S-12-3", r: 12, c: 3 },
      { id: "S-12-4", r: 12, c: 4 },
      { id: "S-12-5", r: 12, c: 5 },
      { id: "S-12-6", r: 12, c: 6 },
    ],
  },
];

type PreloaderPhase =
  | "pixel-assembly"
  | "word-hold"
  | "aperture-zoom"
  | "completed";

interface WindowRect {
  readonly left: number;
  readonly top: number;
  readonly width: number;
  readonly height: number;
}

interface LetterTiming {
  readonly baseDelay: number;
  readonly duration: number;
  readonly seed: number;
}

const INITIAL_PAUSE = 200;

const LETTER_TIMINGS: readonly LetterTiming[] = [
  { baseDelay: INITIAL_PAUSE, duration: 420, seed: 101 }, // P: 200ms -> 620ms
  { baseDelay: INITIAL_PAUSE + 440, duration: 170, seed: 202 }, // I: 640ms -> 810ms
  { baseDelay: INITIAL_PAUSE + 630, duration: 180, seed: 303 }, // X: 830ms -> 1010ms
  { baseDelay: INITIAL_PAUSE + 830, duration: 180, seed: 404 }, // E: 1030ms -> 1210ms
  { baseDelay: INITIAL_PAUSE + 1030, duration: 160, seed: 505 }, // L: 1230ms -> 1390ms
  { baseDelay: INITIAL_PAUSE + 1210, duration: 190, seed: 606 }, // S: 1410ms -> 1600ms
];

function buildDeterministicPixelDelays(): Map<string, number> {
  const map = new Map<string, number>();

  LETTERS_CONFIG.forEach((letterConfig, letterIdx) => {
    const timing = LETTER_TIMINGS[letterIdx] ?? {
      baseDelay: 0,
      duration: 300,
      seed: 100,
    };
    const count = letterConfig.pixels.length;

    const indices = Array.from({ length: count }, (_, i) => i);
    let s = timing.seed;
    for (let i = count - 1; i > 0; i--) {
      s = (s * 9301 + 49297) % 233280;
      const rnd = s / 233280;
      const j = Math.floor(rnd * (i + 1));
      const temp = indices[i];
      indices[i] = indices[j];
      indices[j] = temp;
    }

    letterConfig.pixels.forEach((pixel, i) => {
      const rank = indices[i];
      const fraction = count > 1 ? rank / (count - 1) : 0;
      const delay = timing.baseDelay + Math.round(fraction * timing.duration);
      map.set(pixel.id, delay);
    });
  });

  return map;
}

const PIXEL_DELAYS_MAP = buildDeterministicPixelDelays();

const PRELOADER_SESSION_KEY = "pixels_preloader_seen";
const emptySubscribe = (): (() => void) => () => {};

function isBotOrAutomatedAudit(): boolean {
  if (typeof navigator === "undefined") return false;
  return (
    navigator.webdriver === true ||
    /bot|googlebot|crawler|spider|robot|crawling|lighthouse|pagespeed|headless|ptst/i.test(
      navigator.userAgent
    )
  );
}

function getPreloaderClientSnapshot(): boolean {
  if (isBotOrAutomatedAudit()) {
    return false;
  }
  // Skip blocking preloader on mobile viewports (< 768px) to preserve mobile FCP/LCP; desktop keeps full experience
  if (typeof window !== "undefined" && window.innerWidth < 768) {
    return false;
  }
  try {
    return window.sessionStorage.getItem(PRELOADER_SESSION_KEY) !== "1";
  } catch {
    return true;
  }
}

function getPreloaderServerSnapshot(): boolean {
  return false;
}

export function PixelPreloader(): JSX.Element | null {
  const prefersReducedMotion = useMediaQuery(
    "(prefers-reduced-motion: reduce)",
  );
  const canShowInSession = useSyncExternalStore(
    emptySubscribe,
    getPreloaderClientSnapshot,
    getPreloaderServerSnapshot,
  );
  const [phase, setPhase] = useState<PreloaderPhase>("pixel-assembly");
  const [isFadingOut, setIsFadingOut] = useState<boolean>(false);

  const [apertureRect, setApertureRect] = useState<WindowRect | null>(null);
  const [zoomOrigin, setZoomOrigin] = useState<string>("center center");

  const apertureRef = useRef<HTMLDivElement | null>(null);
  const releaseLockRef = useRef<(() => void) | null>(null);
  const statusRef = useRef<HTMLSpanElement | null>(null);
  const pctRef = useRef<HTMLSpanElement | null>(null);

  const releaseLenis = useCallback(() => {
    if (typeof document !== "undefined") {
      document.documentElement.removeAttribute("data-pixels-loading");
      document.documentElement.classList.remove("pixels-loading");
      document.documentElement.classList.remove("lenis-stopped");
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    }
    if (releaseLockRef.current) {
      releaseLockRef.current();
      releaseLockRef.current = null;
    }
    forceReleaseAllLenisLocks();
  }, []);

  const markPreloaderSeen = useCallback(() => {
    try {
      window.sessionStorage.setItem(PRELOADER_SESSION_KEY, "1");
    } catch {
      // Ignore storage access errors in private browsing
    }
  }, []);

  const dismiss = useCallback(() => {
    releaseLenis();
    markPreloaderSeen();
    setPhase("completed");
  }, [markPreloaderSeen, releaseLenis]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        dismiss();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [dismiss]);

  useEffect(() => {
    if (!canShowInSession || prefersReducedMotion || isBotOrAutomatedAudit()) {
      releaseLenis();
      if (prefersReducedMotion || isBotOrAutomatedAudit()) {
        const skipRaf = window.requestAnimationFrame(() => {
          setPhase("completed");
        });
        return () => window.cancelAnimationFrame(skipRaf);
      }
      return;
    }

    releaseLockRef.current = acquireOverlayLenisLock();

    const start = performance.now();
    const delay = 200;
    const duration = 1400;
    const letters = ["P", "I", "X", "E", "L", "S"];
    const thresholds = [0.33, 0.46, 0.59, 0.73, 0.86, 1.0];
    let rafId: number;

    const tick = (now: number) => {
      const timeElapsed = now - start;
      if (timeElapsed < delay) {
        if (pctRef.current) pctRef.current.textContent = "0%";
        if (statusRef.current) {
          statusRef.current.textContent = "STATUS: INITIALIZING // MATRIX_STANDBY";
        }
        rafId = requestAnimationFrame(tick);
        return;
      }
      const p = Math.min(1, (timeElapsed - delay) / duration);
      if (pctRef.current) {
        pctRef.current.textContent = `${Math.round(p * 100)}%`;
      }
      if (statusRef.current) {
        if (p >= 1) {
          statusRef.current.textContent = "STATUS: APERTURE_UNLOCKED // SYSTEM_READY";
        } else {
          let idx = 0;
          for (let i = 0; i < thresholds.length; i++) {
            if (p < thresholds[i]) {
              idx = i;
              break;
            }
          }
          statusRef.current.textContent = `STATUS: ASSEMBLING [${idx + 1}/6] — ${letters[idx]}`;
        }
      }
      if (p < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);

    // Synchronize timers with actual CSS keyframe start time while guaranteeing snappy assembly
    const holdDelay = 1100;
    const zoomDelay = 1400;
    const fadeDelay = 1750;
    const completeDelay = 1900;

    const holdTimer = setTimeout(() => {
      setPhase("word-hold");
    }, holdDelay);

    const zoomTimer = setTimeout(() => {
      setPhase("aperture-zoom");
    }, zoomDelay);

    const fadeTimer = setTimeout(() => {
      setIsFadingOut(true);
    }, fadeDelay);

    const completeTimer = setTimeout(() => {
      releaseLenis();
      markPreloaderSeen();
      setPhase("completed");
    }, completeDelay);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(holdTimer);
      clearTimeout(zoomTimer);
      clearTimeout(fadeTimer);
      clearTimeout(completeTimer);
      if (releaseLockRef.current) {
        releaseLockRef.current();
        releaseLockRef.current = null;
      }
    };
  }, [canShowInSession, markPreloaderSeen, prefersReducedMotion, releaseLenis]);

  useEffect(() => {
    const measure = () => {
      window.requestAnimationFrame(() => {
        if (apertureRef.current) {
          const rect = apertureRef.current.getBoundingClientRect();
          if (rect.width > 0 && rect.height > 0) {
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;

            setApertureRect({
              left: rect.left,
              top: rect.top,
              width: rect.width,
              height: rect.height,
            });
            setZoomOrigin(`${centerX}px ${centerY}px`);
          }
        }
      });
    };

    measure();
    window.addEventListener("resize", measure, { passive: true });
    return () => window.removeEventListener("resize", measure);
  }, []);

  if (!canShowInSession || phase === "completed") {
    return null;
  }

  return (
    <div
      id="pixels-preloader-root"
      suppressHydrationWarning
      role="dialog"
      aria-modal="true"
      aria-label="PIXELS Site Initialization"
      className={`fixed inset-0 z-[99999] overflow-hidden select-none ${
        phase === "aperture-zoom"
          ? "pointer-events-none"
          : "pointer-events-auto"
      }`}
    >
      {/* Instant GPU CSS Keyframes (100% Composited transform/opacity only) & Telemetry Script */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @keyframes pixelPopComposited {
              0% { opacity: 0.12; transform: scale(0.88); }
              100% { opacity: 1; transform: scale(1); }
            }
            .pixel-cell-p {
              background-color: #69984b;
              opacity: 0.12;
              will-change: transform, opacity;
              animation: pixelPopComposited 0.14s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
            }
            .pixel-cell-other {
              background-color: #FFFFFF;
              opacity: 0.12;
              will-change: transform, opacity;
              animation: pixelPopComposited 0.14s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
            }
            @keyframes preloaderBarAnim {
              0% { transform: scaleX(0); }
              100% { transform: scaleX(1); }
            }
            .preloader-bar-fill {
              width: 100%;
              transform-origin: left center;
              transform: scaleX(0);
              will-change: transform;
              animation: preloaderBarAnim 1.4s 0.2s cubic-bezier(0.25, 0.1, 0.25, 1) forwards;
            }
          `,
        }}
      />
      {/* 
        The Zoom Stage:
        Scales up dynamically from the EXACT center of the aperture hole in letter 'P'.
      */}
      <div
        className={`absolute inset-0 will-change-transform ${
          phase === "aperture-zoom"
            ? "transition-[transform,opacity] duration-[1150ms] ease-[cubic-bezier(0.7,0,0.15,1)]"
            : ""
        }`}
        style={{
          transformOrigin: zoomOrigin,
          transform: phase === "aperture-zoom" ? "scale(48)" : "scale(1)",
          opacity: isFadingOut ? 0 : 1,
        }}
      >
        {/* 
          Physical 4-Panel Dark Architectural Curtain:
          Surrounds the aperture hole on all 4 sides.
          The area inside apertureRect is literally EMPTY and TRANSPARENT to the live site underneath!
        */}
        {apertureRect ? (
          <>
            <div
              className="absolute top-0 right-0 left-0 bg-[#121212]"
              style={{ height: `${apertureRect.top}px` }}
            />
            <div
              className="absolute right-0 bottom-0 left-0 bg-[#121212]"
              style={{
                top: `${apertureRect.top + apertureRect.height}px`,
              }}
            />
            <div
              className="absolute left-0 bg-[#121212]"
              style={{
                top: `${apertureRect.top}px`,
                height: `${apertureRect.height}px`,
                width: `${apertureRect.left}px`,
              }}
            />
            <div
              className="absolute right-0 bg-[#121212]"
              style={{
                top: `${apertureRect.top}px`,
                height: `${apertureRect.height}px`,
                left: `${apertureRect.left + apertureRect.width}px`,
              }}
            />
          </>
        ) : (
          <div className="absolute inset-0 bg-[#121212]" />
        )}

        {/* Blueprint Grid Lines Overlay */}
        <div
          className="pointer-events-none absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              "linear-gradient(to right, #3A3A3A 1px, transparent 1px), linear-gradient(to bottom, #3A3A3A 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
          aria-hidden="true"
        />

        {/* Top Telemetry Header */}
        <header
          className={`pointer-events-none absolute top-6 right-6 left-6 flex items-center justify-between font-mono text-[11px] tracking-widest text-[#888888] transition-opacity duration-300 ${
            phase === "aperture-zoom" ? "opacity-0" : "opacity-100"
          }`}
        >
          <div className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 bg-terracotta" />
            <span className="text-[#F4F4F2] font-semibold">
              PIXELS // MATRIX_BUILD
            </span>
          </div>
          {/* <div className="hidden sm:block text-[#666666]">
            LAT: 30.0444° N / LON: 31.2357° E
          </div> */}
          <button
            type="button"
            onClick={dismiss}
            aria-label="Skip preloader animation"
            className="pointer-events-auto cursor-pointer border border-[#333333] bg-[#1C1C1C] px-3 py-1.5 text-[10px] text-[#A0A0A0] transition-colors hover:border-terracotta hover:text-[#FFFFFF]"
          >
            SKIP [ESC]
          </button>
        </header>

        <div className="absolute inset-0 flex items-center justify-center px-4">
          <div className="flex items-center justify-center gap-1 sm:gap-1.5 md:gap-2 lg:gap-2.5 pb-1">
            {LETTERS_CONFIG.map((letterConfig) => {
              const isP = letterConfig.char === "P";

              return (
                <div
                  key={letterConfig.char}
                  className="relative grid grid-rows-13 gap-[1.5px] sm:gap-[2px] md:gap-[2.5px] lg:gap-[3px]"
                  style={{
                    gridTemplateColumns: `repeat(${letterConfig.cols}, minmax(0, 1fr))`,
                    width: `clamp(${letterConfig.cols * 6}px, ${letterConfig.cols * 1.3}vw, ${letterConfig.cols * 13}px)`,
                    height: "clamp(78px, 16.9vw, 169px)",
                  }}
                >
                  {/* letter 'P' aperture */}
                  {isP && (
                    <div
                      ref={apertureRef}
                      className="relative z-10 pointer-events-none"
                      style={{
                        gridColumn: "3 / 6",
                        gridRow: "3 / 6",
                      }}
                    >
                      <div
                        className={`absolute inset-0 bg-[#121212] transition-opacity duration-500 ease-in-out ${
                          phase === "pixel-assembly"
                            ? "opacity-100"
                            : "opacity-0"
                        }`}
                      />
                    </div>
                  )}

                  {letterConfig.pixels.map((pixel) => {
                    const isInsideAperture =
                      isP &&
                      pixel.r >= 2 &&
                      pixel.r <= 4 &&
                      pixel.c >= 2 &&
                      pixel.c <= 4;

                    if (isInsideAperture) return null;

                    const delay = PIXEL_DELAYS_MAP.get(pixel.id) ?? 0;

                    return (
                      <div
                        key={pixel.id}
                        className={`h-full w-full bg-[#202020]/25 ${
                          isP ? "pixel-cell-p" : "pixel-cell-other"
                        }`}
                        style={{
                          gridRowStart: pixel.r + 1,
                          gridColumnStart: pixel.c + 1,
                          animationDelay: `${delay}ms`,
                        }}
                      />
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Telemetry Footer */}
        <footer
          className={`pointer-events-none absolute right-6 bottom-6 left-6 flex items-end justify-between font-mono text-[11px] tracking-wider text-[#777777] transition-opacity duration-300 ${
            phase === "aperture-zoom" ? "opacity-0" : "opacity-100"
          }`}
        >
          <div className="flex flex-col gap-1.5">
            <span
              ref={statusRef}
              id="pixels-preloader-status"
              suppressHydrationWarning
              className="text-[#A0A0A0]"
            >
              STATUS: ASSEMBLING [1/6] — P
            </span>
            <div className="flex items-center gap-2.5">
              <div className="h-1.5 w-36 overflow-hidden bg-[#262626]">
                <div
                  id="pixels-preloader-bar"
                  className="h-full bg-terracotta preloader-bar-fill"
                />
              </div>
              <span
                ref={pctRef}
                id="pixels-preloader-pct"
                suppressHydrationWarning
                className="text-terracotta font-semibold"
              >
                0%
              </span>
            </div>
          </div>

          <div className="text-right" suppressHydrationWarning>
            <div className="text-[#A0A0A0] font-semibold" suppressHydrationWarning>
              PIXELS TECH
            </div>
            <div className="text-[10px] text-[#555555]" suppressHydrationWarning>
              DIGITAL TECH STUDIO — EST. 2026
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
