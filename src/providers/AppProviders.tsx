"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, type JSX, type ReactNode } from "react";
import { Toaster } from "sonner";
import { QueryProvider } from "@/providers/QueryProvider";
import { SmoothScrollProvider } from "@/providers/SmoothScrollProvider";
import { useUiStore } from "@/store/useUiStore";

// Dynamically import heavy off-screen overlays with ssr: false to keep initial JS minimal (< 50ms INP)
const LazyMenuDrawer = dynamic(
  () => import("@/components/layout/MenuDrawer"),
  { ssr: false }
);

const LazyContactDrawer = dynamic(
  () => import("@/features/contact/components/ContactDrawer"),
  { ssr: false }
);

function DeferredOverlays(): JSX.Element {
  const isMenuOpen = useUiStore((s) => s.isMenuOpen);
  const isContactOpen = useUiStore((s) => s.isContactOpen);

  const [hasMountedMenu, setHasMountedMenu] = useState(false);
  const [hasMountedContact, setHasMountedContact] = useState(false);

  useEffect(() => {
    if (isMenuOpen) {
      setHasMountedMenu(true);
    }
  }, [isMenuOpen]);

  useEffect(() => {
    if (isContactOpen) {
      setHasMountedContact(true);
    }
  }, [isContactOpen]);

  return (
    <>
      {hasMountedMenu ? <LazyMenuDrawer /> : null}
      {hasMountedContact ? <LazyContactDrawer /> : null}
    </>
  );
}

export interface AppProvidersProps {
  readonly children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps): JSX.Element {
  return (
    <QueryProvider>
      <SmoothScrollProvider>
        {children}
        <DeferredOverlays />
        <Toaster
          position="bottom-right"
          toastOptions={{
            className:
              "!rounded-none !border !border-[#1C1C1C] !bg-[#1C1C1C] !text-[#FFFFFF] !font-mono !text-xs !tracking-wider",
          }}
        />
      </SmoothScrollProvider>
    </QueryProvider>
  );
}
