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
