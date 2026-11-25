import type { CSSProperties, HTMLAttributes, JSX, ReactNode } from "react";
import { cn } from "@/utils/cn";

export type ChamferPreset =
  | "tl"
  | "tr"
  | "br"
  | "bl"
  | "tl-br"
  | "tr-bl"
  | "all"
  | "none";

export interface ChamferedBoxProps extends HTMLAttributes<HTMLElement> {
  readonly as?: "div" | "article" | "section" | "aside";
  readonly chamfer?: ChamferPreset;
  readonly chamferSize?: string;
  readonly children: ReactNode;
}

const CHAMFER_CLASS: Readonly<Record<ChamferPreset, string>> = {
  tl: "chamfer-tl",
  tr: "chamfer-tr",
  br: "chamfer-br",
  bl: "chamfer-bl",
  "tl-br": "chamfer-tl-br",
  "tr-bl": "chamfer-tr-bl",
  all: "chamfer-all",
  none: "",
};

export function ChamferedBox({
  as: Tag = "div",
  chamfer = "tr",
  chamferSize = "24px",
  className,
  style,
  children,
  ...props
}: ChamferedBoxProps): JSX.Element {
  const mergedStyle: CSSProperties = {
    ...style,
    ["--chamfer-size" as string]: chamferSize,
  };

  return (
    <Tag
      className={cn(CHAMFER_CLASS[chamfer], className)}
      style={mergedStyle}
      {...props}
    >
      {children}
    </Tag>
  );
}
