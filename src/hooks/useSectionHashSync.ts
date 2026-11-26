"use client";

import { useEffect } from "react";
import { isProgrammaticScrollActive } from "@/lib/lenis";

export function useSectionHashSync(pathname: string): void {
  useEffect(() => {
    let rafId = 0;
    let ticking = false;

    const syncActiveSectionHash = (): void => {
      ticking = false;

      if (isProgrammaticScrollActive()) {
        return;
      }

      const main = document.getElementById("main-content");
      if (!main) return;

      const candidates = Array.from(
        main.querySelectorAll<HTMLElement>("section[id], article[id]")
      ).filter((el) => el.id && el.id !== "top");

      let nextHash = "";

      if (window.scrollY > 100 && candidates.length > 0) {
        const probeLineY = window.innerHeight * 0.38;

        for (const section of candidates) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= probeLineY) {
            nextHash = `#${section.id}`;
          } else {
            break;
          }
        }
      }

      if (window.location.hash !== nextHash) {
        const baseUrl = `${window.location.pathname}${window.location.search}`;
        const nextUrl = nextHash ? `${baseUrl}${nextHash}` : baseUrl;
        window.history.replaceState(window.history.state, "", nextUrl);
      }
    };

    const handleScroll = (): void => {
      if (!ticking) {
        ticking = true;
        rafId = window.requestAnimationFrame(syncActiveSectionHash);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [pathname]);
}
