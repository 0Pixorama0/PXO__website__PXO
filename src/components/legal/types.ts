import type { ReactNode } from "react";

export type LegalSection = { id: string; title: string; body: ReactNode };

/** One policy's content, rendered both as a full page and in the pop-up. */
export type PolicyDoc = { intro: ReactNode; glance: string[]; sections: LegalSection[] };
