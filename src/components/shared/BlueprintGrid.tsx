import type { JSX } from "react";
import { cn } from "@/utils/cn";
import { BlueprintCornerMark } from "@/assets/ServiceWireframes";

export interface BlueprintGridProps {
  readonly tone?: "light" | "dark" | "white";
  readonly showCorners?: boolean;
  readonly className?: string;
}

const TONE_CLASS: Readonly<
  Record<NonNullable<BlueprintGridProps["tone"]>, string>
> = {
  light: "blueprint-grid-light text-[#1C1C1C]/35",
  dark: "blueprint-grid-dark text-[#FFFFFF]/35",
  white: "blueprint-grid-white text-[#FFFFFF]",
};

export function BlueprintGrid({
  tone = "light",
  showCorners = false,
  className,
}: BlueprintGridProps): JSX.Element {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 select-none",
        TONE_CLASS[tone],
        className,
      )}
      aria-hidden="true"
    >
      {showCorners ? (
        <>
          <BlueprintCornerMark className="absolute top-3 left-3 h-3.5 w-3.5" />
          <BlueprintCornerMark className="absolute top-3 right-3 h-3.5 w-3.5" />
          <BlueprintCornerMark className="absolute bottom-3 left-3 h-3.5 w-3.5" />
          <BlueprintCornerMark className="absolute right-3 bottom-3 h-3.5 w-3.5" />
        </>
      ) : null}
    </div>
  );
}
