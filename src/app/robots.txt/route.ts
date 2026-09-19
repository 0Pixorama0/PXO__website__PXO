import { SITE_URL } from "@/lib/site-url";

/* From the SEO team as a static file; wired up as a route handler (rather
   than the typed robots.ts metadata convention) so their exact text —
   including the per-company comments — survives byte for byte instead of
   being flattened into an untyped rule list. */
const AI_CRAWLERS = `# --- AI assistants & AI search crawlers (explicitly allowed) ---

# OpenAI
User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

# Anthropic
User-agent: ClaudeBot
Allow: /

User-agent: Claude-User
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: anthropic-ai
Allow: /

# Google AI (in addition to the standard Googlebot, already covered above)
User-agent: Google-Extended
Allow: /

# Perplexity
User-agent: PerplexityBot
Allow: /

User-agent: Perplexity-User
Allow: /

# Meta AI
User-agent: Meta-ExternalAgent
Allow: /

User-agent: Meta-ExternalFetcher
Allow: /

# Apple AI
User-agent: Applebot-Extended
Allow: /

# Amazon
User-agent: Amazonbot
Allow: /

# ByteDance
User-agent: Bytespider
Allow: /

# Common Crawl (used as training data by many AI companies)
User-agent: CCBot
Allow: /

# Cohere
User-agent: cohere-ai
Allow: /

User-agent: cohere-training-data-crawler
Allow: /

# You.com
User-agent: YouBot
Allow: /

# Diffbot
User-agent: Diffbot
Allow: /`;

export async function GET() {
  /* Preview deployments must not compete with production for indexing —
     same behavior the old robots.ts had, now expressed as plain text. */
  const isProd = !process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production";

  const body = isProd
    ? `# Default: allow every crawler\nUser-agent: *\nAllow: /\n\n${AI_CRAWLERS}\n\nSitemap: ${SITE_URL}/sitemap.xml\n`
    : `User-agent: *\nDisallow: /\n`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain", "Cache-Control": "public, max-age=0, must-revalidate" },
  });
}
