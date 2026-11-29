import type { JSX } from "react";
import { cn } from "@/utils/cn";

export interface SectionHeaderProps {
  readonly index: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly description?: string;
  readonly theme?: "light" | "dark";
  readonly className?: string;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  theme = "light",
  className,
}: SectionHeaderProps): JSX.Element {
  const isDark = theme === "dark";

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <div className="flex items-center gap-3 font-mono text-xs tracking-[0.18em] uppercase">
        <span className="inline-flex items-center justify-center bg-terracotta px-2 py-0.5 font-bold text-[#1C1C1C]">
          {index}
        </span>
        <span className={isDark ? "text-[#C8C8C8]" : "text-[#1C1C1C]/75"}>
          {eyebrow}
        </span>
      </div>
      <h2
        className={cn(
          "font-display text-3xl leading-[0.98] font-bold tracking-tight uppercase sm:text-4xl lg:text-5xl",
          isDark ? "text-[#FFFFFF]" : "text-[#1C1C1C]"
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "max-w-xl font-mono text-xs leading-relaxed sm:text-sm",
            isDark ? "text-[#C8C8C8]" : "text-[#1C1C1C]/80"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
