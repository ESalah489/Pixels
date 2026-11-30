import { z } from "zod";
import type { ProjectScopeOption } from "@/types";

export const PROJECT_SCOPE_VALUES: readonly [
  ProjectScopeOption,
  ...ProjectScopeOption[],
] = [
  "WEB_DEVELOPMENT",
  "MOBILE_DEVELOPMENT",
  "UIUX_DESIGN",
  "BRANDING_IDENTITY",
];

const HTML_ESCAPE_MAP: Readonly<Record<string, string>> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#x27;",
  "/": "&#x2F;",
};

export function sanitizeInput(raw: string): string {
  return raw
    .trim()
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/[&<>"'/]/g, (char) => HTML_ESCAPE_MAP[char] ?? char);
}

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Provide your full name (minimum 2 characters).")
    .max(80, "Name must stay under 80 characters."),
  email: z
    .string()
    .trim()
    .email("Enter a valid corporate or studio email address.")
    .max(120, "Email must stay under 120 characters."),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a valid phone number with country/area code.")
    .max(28, "Phone number must stay under 28 characters.")
    .regex(/^[+\d\s()-]+$/, "Phone number contains unsupported characters."),
  company: z
    .string()
    .trim()
    .max(100, "Organization name must stay under 100 characters.")
    .optional()
    .default(""),
  scope: z.enum(PROJECT_SCOPE_VALUES),
  budget: z
    .string()
    .trim()
    .min(2, "Select an estimated investment bracket.")
    .max(60, "Budget bracket is invalid."),
  message: z
    .string()
    .trim()
    .min(16, "Include project specifications (minimum 16 characters).")
    .max(1500, "Brief must stay under 1,500 characters."),
  websiteHoneypot: z.string().max(120).optional().default(""),
});

export type ValidatedContactPayload = z.infer<typeof contactFormSchema>;

export function isHoneypotTriggered(honeypotValue: string | undefined): boolean {
  return Boolean(honeypotValue && honeypotValue.trim().length > 0);
}

interface RateLimitEntry {
  timestamps: number[];
}

const ipBuckets = new Map<string, RateLimitEntry>();
const WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 5;

export interface RateLimitCheckResult {
  readonly allowed: boolean;
  readonly remaining: number;
  readonly retryAfterSeconds: number;
}

export function checkRateLimit(ipAddress: string): RateLimitCheckResult {
  const now = Date.now();
  const windowStart = now - WINDOW_MS;

  // Periodic cleanup to keep memory bounded and capped under 1,000 entries
  if (ipBuckets.size > 500) {
    for (const [key, entry] of ipBuckets.entries()) {
      const active = entry.timestamps.filter((ts) => ts > windowStart);
      if (active.length === 0) {
        ipBuckets.delete(key);
      } else {
        entry.timestamps = active;
      }
    }
  }

  if (ipBuckets.size > 1000) {
    const overflowKeys = Array.from(ipBuckets.keys()).slice(0, 250);
    for (const key of overflowKeys) {
      ipBuckets.delete(key);
    }
  }

  const bucket = ipBuckets.get(ipAddress) ?? { timestamps: [] };
  bucket.timestamps = bucket.timestamps.filter((ts) => ts > windowStart);

  if (bucket.timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    const oldestInWindow = bucket.timestamps[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldestInWindow + WINDOW_MS - now) / 1000)
    );
    ipBuckets.set(ipAddress, bucket);
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds,
    };
  }

  bucket.timestamps.push(now);
  ipBuckets.set(ipAddress, bucket);

  return {
    allowed: true,
    remaining: Math.max(0, MAX_REQUESTS_PER_WINDOW - bucket.timestamps.length),
    retryAfterSeconds: 0,
  };
}
