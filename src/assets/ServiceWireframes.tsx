import type { JSX, SVGProps } from "react";
import type { WireframeKind } from "@/types";

export interface ServiceWireframeProps extends SVGProps<SVGSVGElement> {
  readonly kind: WireframeKind;
  readonly strokeColor?: string;
}

export function ServiceWireframe({
  kind,
  strokeColor = "currentColor",
  className,
  ...props
}: ServiceWireframeProps): JSX.Element {
  switch (kind) {
    case "structural":
      return (
        <svg
          viewBox="0 0 160 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
          {...props}
        >
          {/* Isometric Cantilevered Structural Frame */}
          <polygon
            points="80,12 144,42 144,86 80,112 16,86 16,42"
            stroke={strokeColor}
            strokeWidth="1.5"
          />
          <line
            x1="80"
            y1="12"
            x2="80"
            y2="112"
            stroke={strokeColor}
            strokeWidth="1.5"
          />
          <line
            x1="16"
            y1="42"
            x2="144"
            y2="42"
            stroke={strokeColor}
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <line
            x1="16"
            y1="42"
            x2="80"
            y2="68"
            stroke={strokeColor}
            strokeWidth="1.5"
          />
          <line
            x1="144"
            y1="42"
            x2="80"
            y2="68"
            stroke={strokeColor}
            strokeWidth="1.5"
          />
          <polygon
            points="80,30 122,49 80,68 38,49"
            stroke={strokeColor}
            strokeWidth="1.25"
          />
          <rect
            x="76"
            y="8"
            width="8"
            height="8"
            stroke={strokeColor}
            strokeWidth="1.25"
          />
          <rect
            x="12"
            y="38"
            width="8"
            height="8"
            stroke={strokeColor}
            strokeWidth="1.25"
          />
          <rect
            x="140"
            y="38"
            width="8"
            height="8"
            stroke={strokeColor}
            strokeWidth="1.25"
          />
        </svg>
      );

    case "commercial":
      return (
        <svg
          viewBox="0 0 160 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
          {...props}
        >
          {/* Modular Brutalist Tower & Podium Grid */}
          <polygon
            points="44,14 96,14 112,30 112,106 44,106"
            stroke={strokeColor}
            strokeWidth="1.5"
          />
          <polygon
            points="22,58 138,58 138,106 22,106"
            stroke={strokeColor}
            strokeWidth="1.25"
          />
          <line
            x1="44"
            y1="36"
            x2="112"
            y2="36"
            stroke={strokeColor}
            strokeWidth="1"
          />
          <line
            x1="22"
            y1="74"
            x2="138"
            y2="74"
            stroke={strokeColor}
            strokeWidth="1"
          />
          <line
            x1="22"
            y1="90"
            x2="138"
            y2="90"
            stroke={strokeColor}
            strokeWidth="1"
          />
          <line
            x1="66"
            y1="14"
            x2="66"
            y2="106"
            stroke={strokeColor}
            strokeWidth="1"
          />
          <line
            x1="90"
            y1="14"
            x2="90"
            y2="106"
            stroke={strokeColor}
            strokeWidth="1"
          />
          <line
            x1="14"
            y1="106"
            x2="146"
            y2="106"
            stroke={strokeColor}
            strokeWidth="1.75"
          />
        </svg>
      );

    case "industrial":
      return (
        <svg
          viewBox="0 0 160 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
          {...props}
        >
          {/* Sawtooth Truss Span & Telemetry Nodes */}
          <polygon
            points="16,96 16,44 58,22 58,44 100,22 100,44 144,22 144,96"
            stroke={strokeColor}
            strokeWidth="1.5"
          />
          <line
            x1="16"
            y1="68"
            x2="144"
            y2="68"
            stroke={strokeColor}
            strokeWidth="1.25"
          />
          <line
            x1="58"
            y1="44"
            x2="58"
            y2="96"
            stroke={strokeColor}
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <line
            x1="100"
            y1="44"
            x2="100"
            y2="96"
            stroke={strokeColor}
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <line
            x1="16"
            y1="68"
            x2="58"
            y2="96"
            stroke={strokeColor}
            strokeWidth="1"
          />
          <line
            x1="58"
            y1="68"
            x2="100"
            y2="96"
            stroke={strokeColor}
            strokeWidth="1"
          />
          <line
            x1="100"
            y1="68"
            x2="144"
            y2="96"
            stroke={strokeColor}
            strokeWidth="1"
          />
          <circle
            cx="58"
            cy="68"
            r="4"
            stroke={strokeColor}
            strokeWidth="1.5"
          />
          <circle
            cx="100"
            cy="68"
            r="4"
            stroke={strokeColor}
            strokeWidth="1.5"
          />
        </svg>
      );

    case "geometric":
      return (
        <svg
          viewBox="0 0 160 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
          {...props}
        >
          {/* Nested Octagonal Chamfered Precision Matrix */}
          <polygon
            points="42,14 118,14 142,38 142,82 118,106 42,106 18,82 18,38"
            stroke={strokeColor}
            strokeWidth="1.5"
          />
          <polygon
            points="56,30 104,30 122,48 122,72 104,90 56,90 38,72 38,48"
            stroke={strokeColor}
            strokeWidth="1.25"
          />
          <line
            x1="18"
            y1="60"
            x2="142"
            y2="60"
            stroke={strokeColor}
            strokeWidth="1"
            strokeDasharray="4 3"
          />
          <line
            x1="80"
            y1="14"
            x2="80"
            y2="106"
            stroke={strokeColor}
            strokeWidth="1"
            strokeDasharray="4 3"
          />
          <polygon
            points="72,48 88,48 94,54 94,66 88,72 72,72 66,66 66,54"
            stroke={strokeColor}
            strokeWidth="1.5"
          />
        </svg>
      );
  }
}

export function BlueprintCornerMark({
  className,
  strokeColor = "currentColor",
}: {
  readonly className?: string;
  readonly strokeColor?: string;
}): JSX.Element {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M0 8H16M8 0V16" stroke={strokeColor} strokeWidth="1" />
    </svg>
  );
}
