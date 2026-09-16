/* One source of truth for the absolute base URL, so previews describe
   themselves honestly instead of claiming to be production. */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_ENV === "production"
    ? "https://pixoramagroup.com"
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "https://pixoramagroup.com");
