import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { doc } from "@/components/legal/docs/ai";

export const metadata: Metadata = {
  title: "AI & SaaS Usage Policy",
  description:
    "Acceptable use, responsibilities and the limits of AI output for PXO AI, PXO CRM and other Pixorama platforms.",
  alternates: { canonical: "/ai-usage-policy" },
};

export default function AiUsagePolicyPage() {
  return <LegalPage k="ai" {...doc} />;
}
