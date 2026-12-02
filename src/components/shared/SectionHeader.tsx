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
      <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] uppercase sm:text-xs 2xl:text-[13px]">
        <span className="inline-flex items-center justify-center bg-terracotta px-2 py-0.5 font-bold text-[#FFFFFF]">
          {index}
        </span>
        <span className={isDark ? "text-[#C8C8C8]" : "text-[#1C1C1C]/75"}>
          {eyebrow}
        </span>
      </div>
      <h2
        className={cn(
          "font-display text-2xl leading-[0.98] font-bold tracking-tight uppercase sm:text-4xl lg:text-5xl 2xl:text-6xl",
          isDark ? "text-[#FFFFFF]" : "text-[#1C1C1C]"
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "max-w-xl font-sans text-[13px] leading-relaxed sm:text-sm 2xl:max-w-2xl 2xl:text-[15px]",
            isDark ? "text-[#C8C8C8]" : "text-[#1C1C1C]/80"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
