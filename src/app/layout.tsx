import type { Metadata, Viewport } from "next";
import { Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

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
    "AI software development",
    "custom software development company",
    "software engineering firm",
    "cloud platform engineering",
    "AI & data intelligence",
    "mobile app development",
    "product engineering",
    "Pixorama",
  ],
  applicationName: "Pixorama",
  authors: [{ name: "Pixorama", url: "https://pixoramagroup.com" }],
  creator: "Pixorama",
  publisher: "Pixorama",
  category: "technology",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Pixorama · We build AI-powered software that scales your business",
    description:
      "Cloud, AI, and security platforms. Shipped fast, run reliably, built to be handed back to you.",
    url: "https://pixoramagroup.com",
    siteName: "Pixorama",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Pixorama — We build AI-powered software that scales your business",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pixorama · We build AI-powered software that scales your business",
    description:
      "Engineering the software backbone of ambitious enterprises. Cloud · AI · Security.",
    images: ["/og.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180" }],
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  /* The site is white; a near-black bar above it looked broken. */
  themeColor: "#5B2BE8",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${jetbrains.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
        {/* Page views and referrers, plus field Core Web Vitals from real
            visitors. No cookie banner needed: neither sets cookies. */}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
