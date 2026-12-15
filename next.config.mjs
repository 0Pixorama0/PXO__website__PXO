/** @type {import('next').NextConfig} */

/* Previews and the production domain serve the same build; only production
   should be indexable, so non-production deployments are marked noindex.
   VERCEL_ENV only exists on Vercel — off Vercel (e.g. a plain PM2/server
   deploy) it's undefined, so this must not require it to equal "production"
   or every self-hosted response would get noindexed. */
const isProd =
  process.env.NODE_ENV === "production" &&
  (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production");

const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://va.vercel-scripts.com https://www.googletagmanager.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "connect-src 'self' https://vitals.vercel-insights.com https://www.google-analytics.com https://www.googletagmanager.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ");

const securityHeaders = [
  /* Report-only first: watch the console for a few days, then rename this
     key to Content-Security-Policy to enforce. */
  { key: "Content-Security-Policy-Report-Only", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  /* Send page metadata in <head> to everyone. By default dynamic pages stream
     it into <body>, where some crawlers and link previews miss it. */
  htmlLimitedBots: /.*/,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    const rules = [{ source: "/:path*", headers: securityHeaders }];
    if (!isProd) {
      rules.push({
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      });
    }
    return rules;
  },
  async redirects() {
    return [
      /* /index served a byte-identical copy of the homepage. */
      { source: "/index", destination: "/", permanent: true },
      /* Paths people guess and that used to 404. */
      { source: "/about", destination: "/#company", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
      { source: "/services", destination: "/#capabilities", permanent: true },
    ];
  },
};

export default nextConfig;
