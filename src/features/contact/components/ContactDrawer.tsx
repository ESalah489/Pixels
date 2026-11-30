"use client";

import type { JSX } from "react";
import { ArrowRight, Calendar, MessageSquare } from "lucide-react";
import { Toaster } from "sonner";
import { Drawer } from "@/components/ui/Drawer";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import {
  CONTACT_BUDGET_OPTIONS,
  CONTACT_SCOPE_OPTIONS,
} from "@/features/contact/constants/contactOptions";
import { useContactForm } from "@/features/contact/hooks/useContactForm";
import { STUDIO_DIRECT_CHANNELS } from "@/features/home/data/studioData";
import { QueryProvider } from "@/providers/QueryProvider";
import { useUiStore } from "@/store/useUiStore";
import { SITE_CONFIG } from "@/utils/seo";
import { formatPhoneHref } from "@/utils/formatters";
import type { ProjectScopeOption } from "@/types";

function ContactDrawerContent(): JSX.Element {
  const isContactOpen = useUiStore((s) => s.isContactOpen);
  const closeContact = useUiStore((s) => s.closeContact);

  const {
    formValues,
    activeScope,
    fieldErrors,
    lastReference,
    isPending,
    updateField,
    updateScope,
    handleSubmit,
  } = useContactForm();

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
              className="text-terracotta underline underline-offset-2"
            >
              {SITE_CONFIG.email}
            </a>
            <span>|</span>
            <a href={formatPhoneHref(SITE_CONFIG.phones[0])}>
              {SITE_CONFIG.phones[0]}
            </a>
          </div>

          {/* Fast-Track Direct WhatsApp & Discovery Call Actions */}
          <div className="mt-3.5 grid grid-cols-1 gap-2 border-t border-[#C8C8C8] pt-3 sm:grid-cols-2">
            <Button
              variant="terracotta"
              size="sm"
              chamfer
              technicalCorners
              href={STUDIO_DIRECT_CHANNELS.whatsappPrimaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full"
              icon={<MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />}
              iconPosition="right"
            >
              WHATSAPP DIRECT
            </Button>

            <Button
              variant="charcoal"
              size="sm"
              chamfer
              technicalCorners
              href={STUDIO_DIRECT_CHANNELS.discoveryCallUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full"
              icon={<Calendar className="h-3.5 w-3.5" aria-hidden="true" />}
              iconPosition="right"
            >
              BOOK 15-MIN CALL
            </Button>
          </div>
        </div>

        {lastReference ? (
          <div
            role="status"
            className="on-terracotta bg-terracotta p-5 font-mono text-xs text-[#1C1C1C]"
          >
            <p className="font-bold tracking-[0.18em] text-[#1C1C1C] uppercase">
              TRANSMISSION CONFIRMED // {lastReference}
            </p>
            <p className="mt-1.5 text-[#1C1C1C]">
              Your architectural project brief has been indexed. Expect direct
              principal follow-up shortly.
            </p>
          </div>
        ) : null}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {/* Anti-spam Honeypot Trap */}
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
              onChange={(e) => updateField("websiteHoneypot", e.target.value)}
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
              onChange={(e) => updateField("name", e.target.value)}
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
              onChange={(e) => updateField("email", e.target.value)}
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
              onChange={(e) => updateField("phone", e.target.value)}
            />
            <Input
              id="contact-company"
              label="04 // ORGANIZATION"
              placeholder="APEX DEVELOPMENTS"
              autoComplete="organization"
              value={formValues.company}
              error={fieldErrors.company}
              onChange={(e) => updateField("company", e.target.value)}
            />
          </div>

          <Select
            id="contact-scope"
            label="05 // SYSTEM DISCIPLINE *"
            options={CONTACT_SCOPE_OPTIONS}
            value={activeScope}
            error={fieldErrors.scope}
            onChange={(e) => updateScope(e.target.value as ProjectScopeOption)}
          />

          <Select
            id="contact-budget"
            label="06 // INVESTMENT BRACKET *"
            options={CONTACT_BUDGET_OPTIONS}
            value={formValues.budget}
            error={fieldErrors.budget}
            onChange={(e) => updateField("budget", e.target.value)}
          />

          <Textarea
            id="contact-message"
            label="07 // ARCHITECTURAL & TECHNICAL BRIEF *"
            placeholder="Describe project scope, target launch horizon, performance objectives, and integration requirements..."
            required
            value={formValues.message}
            error={fieldErrors.message}
            onChange={(e) => updateField("message", e.target.value)}
          />

          <div className="pt-2">
            <Button
              type="submit"
              variant="terracotta"
              size="lg"
              chamfer
              disabled={isPending}
              className="w-full"
              icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              iconPosition="right"
              technicalCorners
            >
              {isPending
                ? "TRANSMITTING SPECIFICATION..."
                : "TRANSMIT PROJECT BRIEF"}
            </Button>
          </div>
        </form>
      </div>
    </Drawer>
  );
}

export default function ContactDrawer(): JSX.Element {
  return (
    <QueryProvider>
      <ContactDrawerContent />
      <Toaster
        position="bottom-right"
        toastOptions={{
          className:
            "!rounded-none !border !border-[#1C1C1C] !bg-[#1C1C1C] !text-[#FFFFFF] !font-mono !text-xs !tracking-wider",
        }}
      />
    </QueryProvider>
  );
}
