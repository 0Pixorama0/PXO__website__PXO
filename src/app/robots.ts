import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-url";

export default function robots(): MetadataRoute.Robots {
  /* Preview deployments must not compete with production for indexing. */
  if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production") {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  /* The editor routes are deliberately NOT disallowed here: blocking the
     fetch stops crawlers reading their noindex, which is what let them get
     indexed URL-only. Access is gated in middleware.ts instead. */
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
