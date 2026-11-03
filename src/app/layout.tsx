import type { Metadata, Viewport } from "next";
import { Manrope, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import "../styles/glass.css";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

const GA_ID = "G-1DT0WH31GK";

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
    /* ?v=N busts browsers that cached the old mark against these exact
       URLs — favicons ignore normal cache headers otherwise. Bump again
       if the mark changes and it doesn't pick up. */
    icon: [
      { url: "/favicon.ico?v=4", sizes: "48x48" },
      { url: "/favicon.svg?v=4", type: "image/svg+xml" },
      { url: "/icon-192.png?v=4", type: "image/png", sizes: "192x192" },
    ],
    apple: [{ url: "/apple-icon.png?v=4", sizes: "180x180" }],
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  /* The site is white; a near-black bar above it looked broken. */
  themeColor: "#5B2BE8",
};

/* Sets data-theme before paint, from the same stored choice ThemeToggle
   reads, so a saved override never flashes the OS-default theme first. */
const themeInit = `(function(){try{var t=localStorage.getItem("pixorama.theme");if(t==="dark"||t==="light"){document.documentElement.setAttribute("data-theme",t);}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${jetbrains.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        {/* The field every glass surface refracts. One fixed layer for the
            whole document, so panes never sit on flat colour. */}
        <div className="gfield" aria-hidden="true">
          <div className="gfield__grid" />
          <div className="gfield__grain" />
        </div>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
        {/* Page views and referrers, plus field Core Web Vitals from real
            visitors. No cookie banner needed: neither sets cookies. */}
        <Analytics />
        <SpeedInsights />
        {/* GA4. Unlike the above, this does set cookies (_ga, _ga_*) — factor
            that in before this site needs a consent banner. Skipped outside
            production so local/dev traffic doesn't pollute real data. */}
        {process.env.NODE_ENV === "production" ? (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_ID}');`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
