import type { Metadata } from "next";
import type { JSX } from "react";
import { LegalDocumentView } from "@/features/legal/views/LegalDocumentView";
import { PRIVACY_POLICY_DATA } from "@/features/legal/data/legalData";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy and data security governance for PIXELS Digital Engineering & Creative Studio.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage(): JSX.Element {
  return <LegalDocumentView document={PRIVACY_POLICY_DATA} />;
}
