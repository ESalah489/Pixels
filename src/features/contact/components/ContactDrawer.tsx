"use client";

import { useState, type FormEvent, type JSX } from "react";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { ArrowRight } from "lucide-react";
import { Drawer } from "@/components/ui/Drawer";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { contactFormSchema } from "@/lib/security";
import { ApiClientError, submitContactInquiry } from "@/services/api";
import { useUiStore } from "@/store/useUiStore";
import { SITE_CONFIG } from "@/utils/seo";
import { formatPhoneHref } from "@/utils/formatters";
import type { ContactFormValues, ProjectScopeOption } from "@/types";

const SCOPE_OPTIONS = [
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
] as const;

const BUDGET_OPTIONS = [
  { value: "$15K - $35K", label: "TIER 01 // $15,000 – $35,000" },
  { value: "$35K - $75K", label: "TIER 02 // $35,000 – $75,000" },
  { value: "$75K - $150K", label: "TIER 03 // $75,000 – $150,000" },
  { value: "$150K+ ENTERPRISE", label: "TIER 04 // $150,000+ ENTERPRISE" },
] as const;

type FieldErrorMap = Partial<Record<keyof ContactFormValues, string>>;

export default function ContactDrawer(): JSX.Element {
  const isContactOpen = useUiStore((s) => s.isContactOpen);
  const closeContact = useUiStore((s) => s.closeContact);
  const prefilledScope = useUiStore((s) => s.prefilledScope);

  const [scopeOverride, setScopeOverride] = useState<ProjectScopeOption | null>(
    null
  );
  const activeScope: ProjectScopeOption = scopeOverride ?? prefilledScope;

  const [formValues, setFormValues] = useState<Omit<ContactFormValues, "scope">>({
    name: "",
    email: "",
    phone: "",
    company: "",
    budget: "$35K - $75K",
    message: "",
    websiteHoneypot: "",
  });

  const [fieldErrors, setFieldErrors] = useState<FieldErrorMap>({});
  const [lastReference, setLastReference] = useState<string | null>(null);

  const mutation = useMutation({
    mutationFn: submitContactInquiry,
    onSuccess: (response) => {
      setLastReference(response.referenceCode);
      setFieldErrors({});
      setScopeOverride(null);
      setFormValues({
        name: "",
        email: "",
        phone: "",
        company: "",
        budget: "$35K - $75K",
        message: "",
        websiteHoneypot: "",
      });
      toast.success(`BRIEF LOGGED // REF ${response.referenceCode}`, {
        description: response.message,
      });
    },
    onError: (error: Error) => {
      if (error instanceof ApiClientError && error.fieldErrors) {
        const mapped: FieldErrorMap = {};
        for (const [key, messages] of Object.entries(error.fieldErrors)) {
          if (messages && messages[0]) {
            mapped[key as keyof ContactFormValues] = messages[0];
          }
        }
        setFieldErrors(mapped);
      }
      toast.error("DISPATCH REJECTED", {
        description: error.message,
      });
    },
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    setLastReference(null);

    const validation = contactFormSchema.safeParse({
      ...formValues,
      scope: activeScope,
    });
    if (!validation.success) {
      const nextErrors: FieldErrorMap = {};
      for (const issue of validation.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && !nextErrors[key as keyof ContactFormValues]) {
          nextErrors[key as keyof ContactFormValues] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      toast.error("VALIDATION CHECK FAILED", {
        description: "Review highlighted technical specification fields.",
      });
      return;
    }

    setFieldErrors({});
    mutation.mutate(validation.data);
  };

  return (
    <Drawer
      isOpen={isContactOpen}
      onClose={closeContact}
      title="INITIATE PROJECT BRIEF"
      subtitle="DISPATCH // QUOTE & CONSULTATION"
      side="right"
      theme="light"
    >
      <div className="space-y-6">
        <div className="border border-[#1C1C1C] bg-[#FFFFFF] p-4 font-mono text-xs">
          <p className="font-bold tracking-[0.14em] text-[#1C1C1C] uppercase">
            DIRECT STUDIO ENGINEERING DESK
          </p>
          <p className="mt-1 text-[#1C1C1C]/75">
            All submissions undergo automated schema verification and route
            directly to PIXELS principal architects within 24 hours.
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#C8C8C8] pt-2.5 text-[11px] font-semibold">
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="text-[#E65132] underline underline-offset-2"
            >
              {SITE_CONFIG.email}
            </a>
            <span>|</span>
            <a href={formatPhoneHref(SITE_CONFIG.phones[0])}>
              {SITE_CONFIG.phones[0]}
            </a>
          </div>
        </div>

        {lastReference ? (
          <div
            role="status"
            className="on-terracotta bg-[#E65132] p-5 font-mono text-xs text-[#FFFFFF]"
          >
            <p className="font-bold tracking-[0.18em] text-[#FFFFFF] uppercase">
              TRANSMISSION CONFIRMED // {lastReference}
            </p>
            <p className="mt-1.5 text-[#FFFFFF]">
              Your architectural project brief has been indexed. Expect direct
              principal follow-up shortly.
            </p>
          </div>
        ) : null}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {/* Anti-spam Honeypot Trap (hidden from humans & assistive tech) */}
          <div
            className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
            aria-hidden="true"
          >
            <label htmlFor="contact-website-hp">Company Website URL</label>
            <input
              id="contact-website-hp"
              name="websiteHoneypot"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={formValues.websiteHoneypot ?? ""}
              onChange={(e) =>
                setFormValues((prev) => ({
                  ...prev,
                  websiteHoneypot: e.target.value,
                }))
              }
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              id="contact-name"
              label="01 // FULL NAME *"
              placeholder="ENG. TAREK MANSOUR"
              required
              autoComplete="name"
              value={formValues.name}
              error={fieldErrors.name}
              onChange={(e) =>
                setFormValues((prev) => ({ ...prev, name: e.target.value }))
              }
            />
            <Input
              id="contact-email"
              label="02 // CORPORATE EMAIL *"
              type="email"
              placeholder="NAME@ORGANIZATION.COM"
              required
              autoComplete="email"
              value={formValues.email}
              error={fieldErrors.email}
              onChange={(e) =>
                setFormValues((prev) => ({ ...prev, email: e.target.value }))
              }
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              id="contact-phone"
              label="03 // DIRECT PHONE *"
              type="tel"
              placeholder="+20 101 724 4898"
              required
              autoComplete="tel"
              value={formValues.phone}
              error={fieldErrors.phone}
              onChange={(e) =>
                setFormValues((prev) => ({ ...prev, phone: e.target.value }))
              }
            />
            <Input
              id="contact-company"
              label="04 // ORGANIZATION"
              placeholder="APEX DEVELOPMENTS"
              autoComplete="organization"
              value={formValues.company}
              error={fieldErrors.company}
              onChange={(e) =>
                setFormValues((prev) => ({ ...prev, company: e.target.value }))
              }
            />
          </div>

          <Select
            id="contact-scope"
            label="05 // SYSTEM DISCIPLINE *"
            options={SCOPE_OPTIONS}
            value={activeScope}
            error={fieldErrors.scope}
            onChange={(e) =>
              setScopeOverride(e.target.value as ProjectScopeOption)
            }
          />

          <Select
            id="contact-budget"
            label="06 // INVESTMENT BRACKET *"
            options={BUDGET_OPTIONS}
            value={formValues.budget}
            error={fieldErrors.budget}
            onChange={(e) =>
              setFormValues((prev) => ({ ...prev, budget: e.target.value }))
            }
          />

          <Textarea
            id="contact-message"
            label="07 // ARCHITECTURAL & TECHNICAL BRIEF *"
            placeholder="Describe project scope, target launch horizon, performance objectives, and integration requirements..."
            required
            value={formValues.message}
            error={fieldErrors.message}
            onChange={(e) =>
              setFormValues((prev) => ({ ...prev, message: e.target.value }))
            }
          />

          <div className="pt-2">
            <Button
              type="submit"
              variant="terracotta"
              size="lg"
              chamfer
              disabled={mutation.isPending}
              className="w-full"
            >
              <span className="text-[#FFFFFF]">
                {mutation.isPending
                  ? "TRANSMITTING SPECIFICATION..."
                  : "TRANSMIT PROJECT BRIEF"}
              </span>
              <ArrowRight className="h-4 w-4 text-[#FFFFFF]" aria-hidden="true" />
            </Button>
          </div>
        </form>
      </div>
    </Drawer>
  );
}
