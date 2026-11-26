"use client";

import { useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";
import { smoothScrollToHash } from "@/lib/lenis";

export interface UseSmoothSectionNavResult {
  readonly navigateToSection: (
    hashHref: string,
    beforeNavigate?: () => void
  ) => void;
}

export function useSmoothSectionNav(): UseSmoothSectionNavResult {
  const pathname = usePathname();
  const router = useRouter();

  const navigateToSection = useCallback(
    (hashHref: string, beforeNavigate?: () => void): void => {
      const normalizedHash = hashHref.startsWith("#")
        ? hashHref
        : `#${hashHref}`;

      beforeNavigate?.();

      if (pathname === "/") {
        smoothScrollToHash(normalizedHash);
      } else {
        router.push(`/${normalizedHash}`);
      }
    },
    [pathname, router]
  );

  return { navigateToSection };
}
