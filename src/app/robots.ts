import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const base = "https://pixoramagroup.com";
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Editor-only blog routes have no unique content worth indexing.
        disallow: ["/blog/new", "/blog/edit/"],
      },
    ],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
