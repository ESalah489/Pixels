"use client";

import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { contactFormSchema } from "@/lib/security";
import { ApiClientError } from "@/services/api";
import { submitContactInquiry } from "@/features/contact/services/contactService";
import { DEFAULT_BUDGET_BRACKET } from "@/features/contact/constants/contactOptions";
import { useUiStore } from "@/store/useUiStore";
import type { ContactFormValues, ProjectScopeOption } from "@/types";

export type ContactFieldErrorMap = Partial<
  Record<keyof ContactFormValues, string>
>;

export type EditableContactFields = Omit<ContactFormValues, "scope">;

const INITIAL_EDITABLE_FIELDS: EditableContactFields = {
  name: "",
  email: "",
  phone: "",
  company: "",
  budget: DEFAULT_BUDGET_BRACKET,
  message: "",
  websiteHoneypot: "",
};

export interface UseContactFormResult {
  readonly formValues: EditableContactFields;
  readonly activeScope: ProjectScopeOption;
  readonly fieldErrors: ContactFieldErrorMap;
  readonly lastReference: string | null;
  readonly isPending: boolean;
  readonly updateField: <K extends keyof EditableContactFields>(
    field: K,
    value: EditableContactFields[K]
  ) => void;
  readonly updateScope: (scope: ProjectScopeOption) => void;
  readonly handleSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

export function useContactForm(): UseContactFormResult {
  const prefilledScope = useUiStore((s) => s.prefilledScope);

  const [scopeOverride, setScopeOverride] = useState<ProjectScopeOption | null>(
    null
  );
  const activeScope: ProjectScopeOption = scopeOverride ?? prefilledScope;

  const [formValues, setFormValues] = useState<EditableContactFields>(
    INITIAL_EDITABLE_FIELDS
  );
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrorMap>({});
  const [lastReference, setLastReference] = useState<string | null>(null);

  const mutation = useMutation({
    mutationFn: submitContactInquiry,
    onSuccess: (response) => {
      setLastReference(response.referenceCode);
      setFieldErrors({});
      setScopeOverride(null);
      setFormValues(INITIAL_EDITABLE_FIELDS);
      toast.success(`BRIEF LOGGED // REF ${response.referenceCode}`, {
        description: response.message,
      });
    },
    onError: (error: Error) => {
      if (error instanceof ApiClientError && error.fieldErrors) {
        const mapped: ContactFieldErrorMap = {};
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

  const updateField = <K extends keyof EditableContactFields>(
    field: K,
    value: EditableContactFields[K]
  ): void => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const updateScope = (scope: ProjectScopeOption): void => {
    setScopeOverride(scope);
    if (fieldErrors.scope) {
      setFieldErrors((prev) => ({ ...prev, scope: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    setLastReference(null);

    const validation = contactFormSchema.safeParse({
      ...formValues,
      scope: activeScope,
    });

    if (!validation.success) {
      const nextErrors: ContactFieldErrorMap = {};
      for (const issue of validation.error.issues) {
        const key = issue.path[0];
        if (
          typeof key === "string" &&
          !nextErrors[key as keyof ContactFormValues]
        ) {
          nextErrors[key as keyof ContactFormValues] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      const firstErrorMessage =
        Object.values(nextErrors).filter(Boolean)[0] ||
        "Review highlighted specification fields.";
      toast.error("VALIDATION CHECK FAILED", {
        description: firstErrorMessage,
      });
      return;
    }

    setFieldErrors({});
    mutation.mutate(validation.data);
  };

  return {
    formValues,
    activeScope,
    fieldErrors,
    lastReference,
    isPending: mutation.isPending,
    updateField,
    updateScope,
    handleSubmit,
  };
}
