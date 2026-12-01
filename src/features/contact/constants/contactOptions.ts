import type { SelectOptionItem } from "@/components/ui/Input";

export const DEFAULT_BUDGET_BRACKET = "$1,500 – $4,000";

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
  { value: "UNDER $1,500", label: "TIER 01 // UNDER $1,500 (LANDING PAGE / MVP)" },
  {
    value: "$1,500 – $4,000",
    label: "TIER 02 // $1,500 – $4,000 (FULL WEB PLATFORM)",
  },
  {
    value: "$4,000 – $10,000",
    label: "TIER 03 // $4,000 – $10,000 (CUSTOM APPS / SCALABLE SYSTEMS)",
  },
  {
    value: "CUSTOM / FLEXIBLE",
    label: "TIER 04 // CUSTOM / TO BE DISCUSSED",
  },
];
