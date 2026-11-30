"use client";

import {
  forwardRef,
  useCallback,
  useEffect,
  useRef,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type JSX,
  type MouseEvent,
  type ReactNode,
} from "react";
import Link from "next/link";
import { ensureGsapRegistered } from "@/lib/gsap-registry";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { cn } from "@/utils/cn";

export type ButtonVariant =
  | "charcoal"      // Dark charcoal base -> Green #69984b dual-chamfer flood
  | "terracotta"    // Green #69984b base -> Dark charcoal dual-chamfer flood
  | "canvas"        // #F4F4F2 canvas base -> Charcoal/Green dual-chamfer flood
  | "outline";      // 1px architectural wireframe -> Green flood

export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual theme variant */
  readonly variant?: ButtonVariant;
  /** Button height, padding and typographic scale */
  readonly size?: ButtonSize;
  /** Whether to apply 45-degree dual chamfered corners (tr-bl) matching the studio boxes */
  readonly chamfer?: boolean;
  /** Size of the 45-degree chamfer cut (e.g. '12px', '16px') */
  readonly chamferSize?: string;
  /** Optional icon element (e.g. <ArrowRight />, <Plus />, etc.) */
  readonly icon?: ReactNode;
  /** Position of the icon relative to the label: defaults to 'right' */
  readonly iconPosition?: "left" | "right";
  /** Subtle architectural magnetic cursor attraction */
  readonly magnetic?: boolean;
  /** Blueprint technical corner crosshairs [+] at the uncut corners (top-left & bottom-right) */
  readonly technicalCorners?: boolean;
  /** Optional href: when provided, renders an accessible <a> tag */
  readonly href?: string;
  readonly target?: string;
  readonly rel?: string;
  readonly children: ReactNode;
}

const VARIANT_CONFIG: Readonly<
  Record<
    ButtonVariant,
    {
      innerBg: string;
      borderColor: string;
      hoverBorderColor: string;
      shutterBg: string;
      idleTextColor: string;
      hoverTextColor: string;
    }
  >
> = {
  // 1. Charcoal: Dark #1C1C1C base -> Green #52773b floods inward from both cut corners!
  charcoal: {
    innerBg: "#1C1C1C",
    borderColor: "#52773b",
    hoverBorderColor: "#52773b",
    shutterBg: "bg-[#52773b]",
    idleTextColor: "#FFFFFF",
    hoverTextColor: "#FFFFFF", // Strict AGENTS.md rule: #FFFFFF over brand green
  },
  // 2. Terracotta: Green #52773b base (5.17:1 WCAG AA) -> Dark #1C1C1C floods inward from both cut corners!
  terracotta: {
    innerBg: "#52773b",
    borderColor: "#52773b",
    hoverBorderColor: "#52773b",
    shutterBg: "bg-[#1C1C1C]",
    idleTextColor: "#FFFFFF", // Strict AGENTS.md rule: #FFFFFF over brand green
    hoverTextColor: "#FFFFFF",
  },
  // 3. Canvas: White base -> Pure White #FFFFFF border on idle & hover
  canvas: {
    innerBg: "#F4F4F2",
    borderColor: "#FFFFFF",
    hoverBorderColor: "#FFFFFF",
    shutterBg: "bg-[#1C1C1C]",
    idleTextColor: "#1C1C1C",
    hoverTextColor: "#FFFFFF",
  },
  // 4. Outline: Wireframe transparent base -> White border & Green flood
  outline: {
    innerBg: "transparent",
    borderColor: "#FFFFFF",
    hoverBorderColor: "#FFFFFF",
    shutterBg: "bg-[#52773b]",
    idleTextColor: "#1C1C1C",
    hoverTextColor: "#1C1C1C",
  },
};

const SIZE_CONFIG: Readonly<
  Record<
    ButtonSize,
    {
      heightClass: string;
      innerClasses: string;
      iconSize: string;
      defaultChamferPx: number;
    }
  >
> = {
  sm: {
    heightClass: "h-10",
    innerClasses: "px-4 text-xs gap-2.5 tracking-[0.13em]",
    iconSize: "h-3.5 w-3.5",
    defaultChamferPx: 11,
  },
  md: {
    heightClass: "h-11 sm:h-12",
    innerClasses: "px-6 text-xs sm:text-sm gap-2.5 tracking-[0.14em]",
    iconSize: "h-4 w-4",
    defaultChamferPx: 13,
  },
  lg: {
    heightClass: "h-13 sm:h-14",
    innerClasses: "px-8 text-sm sm:text-base gap-3 tracking-[0.16em]",
    iconSize: "h-4.5 w-4.5",
    defaultChamferPx: 16,
  },
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant = "charcoal",
      size = "md",
      chamfer = true, // Dual-chamfer tr-bl is enabled by default
      chamferSize,
      icon,
      iconPosition = "right",
      magnetic = false,
      technicalCorners = true, // Blueprint crosshairs on uncut corners
      href,
      target,
      rel,
      className,
      style,
      disabled,
      type = "button",
      children,
      onMouseEnter,
      onMouseLeave,
      onMouseMove,
      ...props
    },
    forwardedRef
  ): JSX.Element {
    const internalBtnRef = useRef<HTMLElement | null>(null);
    const trShutterRef = useRef<HTMLSpanElement | null>(null);
    const blShutterRef = useRef<HTMLSpanElement | null>(null);
    const contentRef = useRef<HTMLSpanElement | null>(null);
    const iconRef = useRef<HTMLSpanElement | null>(null);
    const tlCrosshairRef = useRef<HTMLSpanElement | null>(null);
    const brCrosshairRef = useRef<HTMLSpanElement | null>(null);

    const prefersReducedMotion = useMediaQuery(
      "(prefers-reduced-motion: reduce)"
    );

    const config = VARIANT_CONFIG[variant] ?? VARIANT_CONFIG.charcoal;
    const sizeData = SIZE_CONFIG[size] ?? SIZE_CONFIG.md;
    const chamferPx = chamferSize
      ? parseInt(chamferSize, 10) || sizeData.defaultChamferPx
      : sizeData.defaultChamferPx;

    // Merge forwardedRef and internalBtnRef
    const setRefs = useCallback(
      (node: HTMLElement | null) => {
        internalBtnRef.current = node;
        if (typeof forwardedRef === "function") {
          forwardedRef(node as HTMLButtonElement | null);
        } else if (forwardedRef) {
          forwardedRef.current = node as HTMLButtonElement | null;
        }
      },
      [forwardedRef]
    );

    // Hover Enter: Color floods inward from the cut corners (lazy GSAP invocation: 0 mount reflows!)
    const handleMouseEnter = useCallback(
      (e: MouseEvent<HTMLElement>) => {
        if (onMouseEnter) (onMouseEnter as unknown as (e: MouseEvent<HTMLElement>) => void)(e);
        if (prefersReducedMotion || disabled) return;

        const gsap = ensureGsapRegistered();

        // 1. Dual-Chamfer Inward Flood: Top-Right and Bottom-Left meet & overlap in the center
        if (trShutterRef.current) {
          gsap.killTweensOf(trShutterRef.current);
          gsap.to(trShutterRef.current, {
            xPercent: 0,
            yPercent: 0,
            x: 0,
            y: 0,
            duration: 0.38,
            ease: "power3.out",
          });
        }
        if (blShutterRef.current) {
          gsap.killTweensOf(blShutterRef.current);
          gsap.to(blShutterRef.current, {
            xPercent: 0,
            yPercent: 0,
            x: 0,
            y: 0,
            duration: 0.38,
            ease: "power3.out",
          });
        }

        // 2. High-contrast typography color shift
        if (contentRef.current) {
          gsap.killTweensOf(contentRef.current);
          gsap.to(contentRef.current, {
            color: config.hoverTextColor,
            duration: 0.22,
            ease: "power2.out",
          });
        }

        // 3. Icon micro-drift and subtle pop
        if (iconRef.current) {
          gsap.killTweensOf(iconRef.current);
          const moveProps =
            iconPosition === "right"
              ? { x: 4, y: -2, scale: 1.15 }
              : { x: -4, scale: 1.15 };
          gsap.to(iconRef.current, {
            ...moveProps,
            duration: 0.32,
            ease: "back.out(2)",
          });
        }

        // 4. Blueprint crosshairs [+] spin 90 degrees
        if (tlCrosshairRef.current && brCrosshairRef.current) {
          gsap.killTweensOf([tlCrosshairRef.current, brCrosshairRef.current]);
          gsap.to([tlCrosshairRef.current, brCrosshairRef.current], {
            rotate: 90,
            opacity: 1,
            duration: 0.3,
            ease: "power2.out",
          });
        }
      },
      [config.hoverTextColor, disabled, iconPosition, onMouseEnter, prefersReducedMotion]
    );

    // Hover Leave: Color retracts back into the cut corners
    const handleMouseLeave = useCallback(
      (e: MouseEvent<HTMLElement>) => {
        if (onMouseLeave) (onMouseLeave as unknown as (e: MouseEvent<HTMLElement>) => void)(e);
        if (prefersReducedMotion || disabled) return;

        const gsap = ensureGsapRegistered();

        // 1. Dual-Chamfer Outward Retract
        if (trShutterRef.current) {
          gsap.killTweensOf(trShutterRef.current);
          gsap.to(trShutterRef.current, {
            xPercent: 102,
            yPercent: -102,
            duration: 0.3,
            ease: "power2.in",
          });
        }
        if (blShutterRef.current) {
          gsap.killTweensOf(blShutterRef.current);
          gsap.to(blShutterRef.current, {
            xPercent: -102,
            yPercent: 102,
            duration: 0.3,
            ease: "power2.in",
          });
        }

        // 2. Reset typography color
        if (contentRef.current) {
          gsap.killTweensOf(contentRef.current);
          gsap.to(contentRef.current, {
            color: config.idleTextColor,
            duration: 0.22,
            ease: "power2.out",
          });
        }

        // 3. Reset icon
        if (iconRef.current) {
          gsap.killTweensOf(iconRef.current);
          gsap.to(iconRef.current, {
            x: 0,
            y: 0,
            scale: 1,
            duration: 0.25,
            ease: "power2.out",
          });
        }

        // 4. Reset crosshairs
        if (tlCrosshairRef.current && brCrosshairRef.current) {
          gsap.killTweensOf([tlCrosshairRef.current, brCrosshairRef.current]);
          gsap.to([tlCrosshairRef.current, brCrosshairRef.current], {
            rotate: 0,
            opacity: 0.45,
            duration: 0.25,
            ease: "power2.out",
          });
        }

        // 5. Reset magnetic position
        if (magnetic && internalBtnRef.current) {
          gsap.killTweensOf(internalBtnRef.current);
          gsap.to(internalBtnRef.current, {
            x: 0,
            y: 0,
            duration: 0.5,
            ease: "elastic.out(1, 0.45)",
          });
        }
      },
      [config.idleTextColor, disabled, magnetic, onMouseLeave, prefersReducedMotion]
    );

    // Magnetic cursor tracking
    const handleMouseMove = useCallback(
      (e: MouseEvent<HTMLElement>) => {
        if (onMouseMove) (onMouseMove as unknown as (e: MouseEvent<HTMLElement>) => void)(e);
        if (prefersReducedMotion || !magnetic || disabled || !internalBtnRef.current) {
          return;
        }

        const rect = internalBtnRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const deltaX = (e.clientX - centerX) * 0.22;
        const deltaY = (e.clientY - centerY) * 0.22;

        const gsap = ensureGsapRegistered();
        gsap.to(internalBtnRef.current, {
          x: deltaX,
          y: deltaY,
          duration: 0.2,
          ease: "power2.out",
          overwrite: "auto",
        });
      },
      [disabled, magnetic, onMouseMove, prefersReducedMotion]
    );

    // Continuous 6-edge architectural chamfer clip-paths
    const outerClip = chamfer
      ? `polygon(0 0, calc(100% - ${chamferPx}px) 0, 100% ${chamferPx}px, 100% 100%, ${chamferPx}px 100%, 0 calc(100% - ${chamferPx}px))`
      : undefined;

    const innerClip = chamfer
      ? `polygon(0 0, calc(100% - ${chamferPx - 0.7}px) 0, 100% ${chamferPx - 0.7}px, 100% 100%, ${chamferPx - 0.7}px 100%, 0 calc(100% - ${chamferPx - 0.7}px))`
      : undefined;

    const mergedStyle: CSSProperties = {
      ...style,
      backgroundColor: config.borderColor,
      clipPath: outerClip,
    };

    const commonClasses = cn(
      "relative inline-flex cursor-pointer items-center justify-center p-[1.5px] font-mono font-bold uppercase select-none",
      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1C1C]",
      "transition-shadow duration-200 disabled:cursor-not-allowed disabled:opacity-50",
      sizeData.heightClass,
      className
    );

    const innerContent = (
      <span
        className={cn(
          "relative flex h-full w-full items-center justify-center overflow-hidden",
          sizeData.innerClasses
        )}
        style={{
          backgroundColor: config.innerBg,
          clipPath: innerClip,
        }}
      >
        {/* Shutter 1: Originates from Top-Right Cut Chamfer */}
        {!prefersReducedMotion && (
          <span
            ref={trShutterRef}
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 z-0 translate-x-[102%] -translate-y-[102%] will-change-transform",
              config.shutterBg
            )}
          />
        )}

        {/* Shutter 2: Originates from Bottom-Left Cut Chamfer */}
        {!prefersReducedMotion && (
          <span
            ref={blShutterRef}
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 z-0 -translate-x-[102%] translate-y-[102%] will-change-transform",
              config.shutterBg
            )}
          />
        )}

        {/* Blueprint Crosshair [+] at Top-Left (Uncut Corner) */}
        {technicalCorners && (
          <span
            ref={tlCrosshairRef}
            aria-hidden="true"
            className="pointer-events-none absolute top-1.5 left-1.5 z-10 inline-flex h-2 w-2 items-center justify-center opacity-55 will-change-transform"
            style={{ color: config.idleTextColor }}
          >
            <svg viewBox="0 0 6 6" className="h-1.5 w-1.5 overflow-visible" aria-hidden="true">
              <path d="M3 0v6M0 3h6" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </span>
        )}

        {/* Blueprint Crosshair [+] at Bottom-Right (Uncut Corner) */}
        {technicalCorners && (
          <span
            ref={brCrosshairRef}
            aria-hidden="true"
            className="pointer-events-none absolute right-1.5 bottom-1.5 z-10 inline-flex h-2 w-2 items-center justify-center opacity-55 will-change-transform"
            style={{ color: config.idleTextColor }}
          >
            <svg viewBox="0 0 6 6" className="h-1.5 w-1.5 overflow-visible" aria-hidden="true">
              <path d="M3 0v6M0 3h6" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </span>
        )}

        {/* Foreground Label & Icon */}
        <span
          ref={contentRef}
          className="relative z-10 flex items-center justify-center gap-2.5 will-change-transform"
          style={{ color: config.idleTextColor }}
        >
          {/* Left Icon (Optional) */}
          {icon && iconPosition === "left" && (
            <span
              ref={iconRef}
              aria-hidden="true"
              className={cn("inline-flex shrink-0 items-center justify-center will-change-transform", sizeData.iconSize)}
            >
              {icon}
            </span>
          )}

          {/* Label Text */}
          <span className="truncate">{children}</span>

          {/* Right Icon (Optional) */}
          {icon && iconPosition === "right" && (
            <span
              ref={iconRef}
              aria-hidden="true"
              className={cn("inline-flex shrink-0 items-center justify-center will-change-transform", sizeData.iconSize)}
            >
              {icon}
            </span>
          )}
        </span>
      </span>
    );

    // Render as <a> if href is provided
    if (href) {
      const isExternal = href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:");
      if (isExternal) {
        return (
          <a
            ref={setRefs as unknown as (node: HTMLAnchorElement | null) => void}
            href={href}
            target={target ?? "_blank"}
            rel={rel ?? "noopener noreferrer"}
            style={mergedStyle}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onMouseMove={handleMouseMove}
            className={commonClasses}
            aria-label={props["aria-label"]}
          >
            {innerContent}
          </a>
        );
      }

      return (
        <Link
          ref={setRefs as unknown as (node: HTMLAnchorElement | null) => void}
          href={href}
          style={mergedStyle}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onMouseMove={handleMouseMove}
          className={commonClasses}
          aria-label={props["aria-label"]}
        >
          {innerContent}
        </Link>
      );
    }

    return (
      <button
        ref={setRefs as unknown as (node: HTMLButtonElement | null) => void}
        type={type}
        disabled={disabled}
        style={mergedStyle}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onMouseMove={handleMouseMove}
        className={commonClasses}
        {...props}
      >
        {innerContent}
      </button>
    );
  }
);
