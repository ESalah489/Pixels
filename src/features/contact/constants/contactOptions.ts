import type { SelectOptionItem } from "@/components/ui/Input";

export const DEFAULT_BUDGET_BRACKET = "$15K - $35K";

export const CONTACT_SCOPE_OPTIONS: readonly SelectOptionItem[] = [
  {
    value: "WEB_DEVELOPMENT",
    label: "01 // WEB DEVELOPMENT & PLATFORMS",
  },
  {
    value: "MOBILE_DEVELOPMENT",
    label: "02 // MOBILE APP DEVELOPMENT (IOS & ANDROID)",
  },
  {
    value: "UIUX_DESIGN",
    label: "03 // UI/UX DESIGN & DESIGN SYSTEMS",
  },
  {
    value: "BRANDING_IDENTITY",
    label: "04 // BRANDING & VISUAL IDENTITY",
  },
];

export const CONTACT_BUDGET_OPTIONS: readonly SelectOptionItem[] = [
  { value: "$5K - $15K", label: "TIER 01 // $5,000 – $15,000 (STARTUP / MVP)" },
  {
    value: "$15K - $35K",
    label: "TIER 02 // $15,000 – $35,000 (GROWTH PLATFORM)",
  },
  { value: "$35K - $75K", label: "TIER 03 // $35,000 – $75,000 (ENTERPRISE)" },
  { value: "$75K+ CUSTOM", label: "TIER 04 // $75,000+ (FULL TRANSFORMATION)" },
];
