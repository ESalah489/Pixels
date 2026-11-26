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
  const common = {
    fill: "none",
    stroke: strokeColor,
    strokeWidth: 1.4,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <svg
      viewBox="0 0 160 120"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <g {...common}>
        {kind === "web" && (
          <>
            {/* Browser frame */}
            <rect x="15" y="15" width="130" height="90" rx="2" />
            <path d="M15 31H145" />
            <circle cx="24" cy="23" r="2" />
            <circle cx="32" cy="23" r="2" />
            <circle cx="40" cy="23" r="2" />

            {/* Sidebar */}
            <rect x="24" y="40" width="25" height="55" />
            <path d="M29 49H44M29 57H41M29 65H44M29 73H39" />

            {/* Main content */}
            <rect x="57" y="40" width="78" height="23" />
            <path d="M63 48H100M63 54H89" />
            <rect x="57" y="70" width="35" height="25" />
            <rect x="100" y="70" width="35" height="25" />
          </>
        )}

        {kind === "mobile" && (
          <>
            {/* Smartphone */}
            <rect x="51" y="7" width="58" height="106" rx="8" />
            <path d="M70 17H90" />
            <circle cx="80" cy="103" r="2" />

            {/* App interface */}
            <rect x="59" y="27" width="42" height="22" rx="2" />
            <path d="M64 35H88M64 40H81" />

            <rect x="59" y="56" width="18" height="18" rx="2" />
            <rect x="82" y="56" width="19" height="18" rx="2" />

            <path d="M59 82H101M59 88H94" />

            {/* Connection marks */}
            <path d="M37 35H46M114 35H123M37 83H46M114 83H123" />
            <circle cx="34" cy="35" r="3" />
            <circle cx="126" cy="35" r="3" />
            <circle cx="34" cy="83" r="3" />
            <circle cx="126" cy="83" r="3" />
          </>
        )}

        {kind === "branding" && (
          <>
            {/* Logo construction grid */}
            <rect x="23" y="13" width="114" height="94" />
            <path
              d="M80 13V107M23 60H137"
              strokeDasharray="3 4"
              strokeWidth="1"
            />

            {/* Geometric logo */}
            <circle cx="80" cy="60" r="29" />
            <path d="M80 31L105 75H55L80 31Z" />
            <path d="M55 75L80 89L105 75" />

            {/* Measurement guides */}
            <path d="M23 8V13M137 8V13M18 13H23M137 13H142" />
            <path d="M23 112V107M137 112V107" />

            {/* Typography guides */}
            <path d="M32 98H48M112 98H128" />
          </>
        )}

        {kind === "uiux" && (
          <>
            {/* User flow nodes */}
            <rect x="10" y="39" width="34" height="27" rx="2" />
            <rect x="63" y="13" width="34" height="27" rx="2" />
            <rect x="116" y="39" width="34" height="27" rx="2" />
            <rect x="63" y="80" width="34" height="27" rx="2" />

            {/* Flow connections */}
            <path d="M44 52H53V26H63" />
            <path d="M97 26H106V52H116" />
            <path d="M80 40V80" />

            {/* Interface details */}
            <path d="M17 47H37M17 53H32M17 59H35" />
            <path d="M70 21H90M70 27H85M70 33H89" />
            <path d="M123 47H143M123 53H138M123 59H141" />
            <path d="M70 88H90M70 94H85M70 100H89" />

            {/* Flow points */}
            <circle cx="53" cy="52" r="2" />
            <circle cx="106" cy="52" r="2" />
            <circle cx="80" cy="60" r="2" />
          </>
        )}
      </g>
    </svg>
  );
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
      <path
        d="M0 8H16M8 0V16"
        stroke={strokeColor}
        strokeWidth="1"
      />
    </svg>
  );
}