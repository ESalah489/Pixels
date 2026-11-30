"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, type JSX, type ReactNode } from "react";
import { Toaster } from "sonner";
import { SmoothScrollProvider } from "@/providers/SmoothScrollProvider";
import { QueryProvider } from "@/providers/QueryProvider";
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
          theme="dark"
          toastOptions={{
            style: {
              background: "#1C1C1C",
              color: "#FFFFFF",
              border: "1px solid #444444",
              borderRadius: "0px",
              fontFamily: "var(--font-jetbrains-mono), monospace",
              padding: "14px 18px",
            },
            classNames: {
              toast: "!rounded-none !border !border-[#444444] !bg-[#1C1C1C] !text-[#FFFFFF] !font-mono !shadow-2xl",
              title: "!text-[#FFFFFF] !font-bold !text-xs !tracking-wider !uppercase",
              description: "!text-[#F4F4F2] !font-medium !text-[12px] !leading-relaxed !mt-1",
              error: "!border-[#E53E3E] !bg-[#1C1C1C] !text-[#FFFFFF]",
              success: "!border-[#52773b] !bg-[#1C1C1C] !text-[#FFFFFF]",
            },
          }}
        />
      </SmoothScrollProvider>
    </QueryProvider>
  );
}
