import type { Metadata } from "next";
import type { JSX } from "react";
import { LegalDocumentView } from "@/features/legal/views/LegalDocumentView";
import { TERMS_CONDITIONS_DATA } from "@/features/legal/data/legalData";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Operational Terms & Conditions for PIXELS Digital Engineering & Creative Studio.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsConditionsPage(): JSX.Element {
  return <LegalDocumentView document={TERMS_CONDITIONS_DATA} />;
}
