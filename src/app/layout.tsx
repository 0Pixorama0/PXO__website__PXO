import type { Metadata, Viewport } from "next";
import { Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-mono-jb",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pixoramagroup.com"),
  title: {
    default: "Pixorama · We build AI-powered software that scales your business",
    template: "%s · Pixorama",
  },
  description:
    "Pixorama designs, builds, and operates cloud, AI, and security platforms that turn complex business goals into shipped, scalable software. Senior-only teams, outcomes not hours.",
  keywords: [
    "software engineering firm",
    "cloud platform engineering",
    "AI & data intelligence",
    "cybersecurity",
    "product engineering",
    "Pixorama",
  ],
  openGraph: {
    title: "Pixorama · We build AI-powered software that scales your business",
    description:
      "Cloud, AI, and security platforms. Shipped fast, run reliably, built to be handed back to you.",
    url: "https://pixoramagroup.com",
    siteName: "Pixorama",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pixorama",
    description:
      "Engineering the software backbone of ambitious enterprises. Cloud · AI · Security.",
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#06060f",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${jetbrains.variable}`}>
      <body>{children}</body>
    </html>
  );
}
