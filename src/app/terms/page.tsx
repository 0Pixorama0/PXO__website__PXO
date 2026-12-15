import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { doc } from "@/components/legal/docs/terms";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "The terms that apply to your use of pixoramagroup.com and how Pixorama Private Limited sets up client engagements.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return <LegalPage k="terms" {...doc} />;
}
