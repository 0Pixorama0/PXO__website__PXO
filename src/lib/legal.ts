/* The Legal & Policies pages. One list drives the footer links, the policy
   switcher on each page, the /legal hub and the sitemap. */

export type PolicyKey = "privacy" | "terms" | "cookies" | "ai";

export type Policy = {
  key: PolicyKey;
  href: string;
  title: string;
  short: string;
  blurb: string;
  /** Last updated, shown on the page. Change it whenever the text changes. */
  updated: string;
  /** Same date in ISO form, for the sitemap. */
  updatedIso: string;
};

export const LEGAL_UPDATED = "15 December 2026";
export const LEGAL_UPDATED_ISO = "2026-12-15";

export const policies: Policy[] = [
  {
    key: "privacy",
    href: "/privacy",
    title: "Privacy Policy",
    short: "Privacy",
    blurb: "What personal data we collect through this website, why, and the choices you have.",
    updated: LEGAL_UPDATED,
    updatedIso: LEGAL_UPDATED_ISO,
  },
  {
    key: "terms",
    href: "/terms",
    title: "Terms & Conditions",
    short: "Terms",
    blurb: "The rules for using this website and how our client engagements are set up.",
    updated: LEGAL_UPDATED,
    updatedIso: LEGAL_UPDATED_ISO,
  },
  {
    key: "cookies",
    href: "/cookie-policy",
    title: "Cookie Policy",
    short: "Cookies",
    blurb: "Which cookies and similar storage this website uses, and how to control them.",
    updated: LEGAL_UPDATED,
    updatedIso: LEGAL_UPDATED_ISO,
  },
  {
    key: "ai",
    href: "/ai-usage-policy",
    title: "AI & SaaS Usage Policy",
    short: "AI & SaaS use",
    blurb: "How PXO AI, PXO CRM and our other platforms may be used, and the limits of AI output.",
    updated: LEGAL_UPDATED,
    updatedIso: LEGAL_UPDATED_ISO,
  },
];

export const policy = (key: PolicyKey) => policies.find((p) => p.key === key)!;
