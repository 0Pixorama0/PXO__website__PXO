import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { doc } from "@/components/legal/docs/cookies";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "The cookies and browser storage pixoramagroup.com uses, what each one does, and how to accept, refuse or remove them.",
  alternates: { canonical: "/cookie-policy" },
};

export default function CookiePolicyPage() {
  return <LegalPage k="cookies" {...doc} />;
}
