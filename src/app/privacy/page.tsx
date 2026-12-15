import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { doc } from "@/components/legal/docs/privacy";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Pixorama Private Limited collects, uses, stores and protects personal data submitted through pixoramagroup.com, and the rights you have.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return <LegalPage k="privacy" {...doc} />;
}
