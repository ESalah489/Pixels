import type { JSX, SVGProps } from "react";

export interface PixelsMonogramProps extends SVGProps<SVGSVGElement> {
  readonly variant?: "terracotta" | "white" | "charcoal";
}

const FILL_MAP: Readonly<
  Record<NonNullable<PixelsMonogramProps["variant"]>, string>
> = {
  terracotta: "#69984b",
  white: "#FFFFFF",
  charcoal: "#1C1C1C",
};

/**
 * Bold geometric 45-degree chamfered "P" monogram matching PIXELS brand spec.
 * Uses an evenodd compound path so the inner counter stays genuinely transparent.
 */
export function PixelsMonogram({
  variant = "terracotta",
  className,
  ...props
}: PixelsMonogramProps): JSX.Element {
  const fill = FILL_MAP[variant];

  return (
    <svg
      viewBox="0 0 88 104"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden={props["aria-label"] ? undefined : true}
      {...props}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M0 0H62L88 26V54L62 80H26V104H0V0ZM26 23V57H51L62 46V34L51 23H26Z"
        fill={fill}
      />
    </svg>
  );
}
