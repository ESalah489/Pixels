import type { SelectOptionItem } from "@/components/ui/Input";

export const DEFAULT_BUDGET_BRACKET = "$35K - $75K";

export const CONTACT_SCOPE_OPTIONS: readonly SelectOptionItem[] = [
  {
    value: "STRUCTURAL_WEB_PLATFORM",
    label: "01 // STRUCTURAL WEB PLATFORM (NEXT.JS)",
  },
  {
    value: "COMMERCIAL_INFRASTRUCTURE",
    label: "02 // COMMERCIAL PORTAL & CONFIGURATOR",
  },
  {
    value: "INDUSTRIAL_TELEMETRY",
    label: "03 // INDUSTRIAL TELEMETRY & OPS UI",
  },
  {
    value: "ARCHITECTURAL_BRAND_SYSTEM",
    label: "04 // BRUTALIST DESIGN SYSTEM & IDENTITY",
  },
];

export const CONTACT_BUDGET_OPTIONS: readonly SelectOptionItem[] = [
  { value: "$15K - $35K", label: "TIER 01 // $15,000 – $35,000" },
  { value: "$35K - $75K", label: "TIER 02 // $35,000 – $75,000" },
  { value: "$75K - $150K", label: "TIER 03 // $75,000 – $150,000" },
  { value: "$150K+ ENTERPRISE", label: "TIER 04 // $150,000+ ENTERPRISE" },
];
