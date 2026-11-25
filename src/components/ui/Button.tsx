import type { ButtonHTMLAttributes, CSSProperties, JSX, ReactNode } from "react";
import { cn } from "@/utils/cn";

export type ButtonVariant =
  | "terracotta"
  | "charcoal"
  | "canvas"
  | "outline-white";

export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  readonly variant?: ButtonVariant;
  readonly size?: ButtonSize;
  readonly chamfer?: boolean;
  readonly children: ReactNode;
}

const VARIANT_CLASSES: Readonly<Record<ButtonVariant, string>> = {
  // Strict Contrast Rule: #E65132 strictly paired with #FFFFFF text/icons
  terracotta:
    "bg-[#E65132] text-[#FFFFFF] hover:bg-[#d14325] active:bg-[#bf3b1f] focus-white",
  charcoal:
    "bg-[#1C1C1C] text-[#FFFFFF] hover:bg-[#2d2d2d] active:bg-[#111111] focus-white",
  canvas:
    "bg-[#F4F4F2] text-[#1C1C1C] border border-[#1C1C1C] hover:bg-[#1C1C1C] hover:text-[#FFFFFF]",
  "outline-white":
    "bg-transparent text-[#FFFFFF] border border-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#1C1C1C] focus-white",
};

const SIZE_CLASSES: Readonly<Record<ButtonSize, string>> = {
  sm: "h-10 px-4 text-xs gap-2",
  md: "h-12 px-6 text-xs sm:text-sm gap-2.5",
  lg: "h-14 px-8 text-sm gap-3",
};

export function Button({
  variant = "terracotta",
  size = "md",
  chamfer = false,
  className,
  style,
  type = "button",
  children,
  ...props
}: ButtonProps): JSX.Element {
  const mergedStyle: CSSProperties | undefined = chamfer
    ? { ...style, ["--chamfer-size" as string]: "12px" }
    : style;

  return (
    <button
      type={type}
      style={mergedStyle}
      className={cn(
        "inline-flex cursor-pointer items-center justify-center font-mono font-semibold tracking-[0.14em] uppercase transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-55",
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        chamfer && "chamfer-tr-bl",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
