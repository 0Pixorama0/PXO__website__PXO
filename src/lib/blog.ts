/* ============================================================
   BLOG — client-safe utilities.

   Types, markdown rendering, and the editor UI gate. Reading and writing
   posts themselves lives server-side in posts-db.ts (MongoDB) behind
   /api/posts — this file has no database access and is safe to import
   from client components.
   ============================================================ */

export type Status = "draft" | "published";

export type Post = {
  slug: string;
  title: string;
  subtitle: string;
  body: string; // markdown
  cover: string; // any URL or /img path
  coverAlt: string; // accessibility + SEO description of the cover image
  tags: string[];
  author: string;
  authorAvatar?: string; // profile photo URL
  authorLinkedin?: string; // profile URL
  date: string; // yyyy-mm-dd
  status: Status;
};

export const COVER_PRESETS = [
  "/img/workspace.jpg",
  "/img/code.jpg",
  "/img/network.jpg",
  "/img/circuit.jpg",
  "/img/team.jpg",
  "/img/collab.jpg",
];

export function slugify(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 70);
}

export function readingTime(body: string) {
  const words = body.trim() ? body.trim().split(/\s+/).length : 0;
  return Math.max(1, Math.round(words / 200));
}

export function formatDate(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(+d)) return iso;
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

/* --- Markdown, small on purpose -------------------------------------------
   Headings, bold, italic, links, quotes, lists and paragraphs. Anything the
   composer's toolbar can insert, and nothing else. Text is escaped first, so
   a post body cannot inject markup. */

function esc(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* Only ordinary link targets; anything else (javascript:, data:) is dropped. */
function safeHref(url: string) {
  return /^(https?:\/\/|mailto:|\/(?!\/)|#)/i.test(url) ? url : "#";
}

function inline(s: string) {
  return esc(s)
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, text, url) => `<a href="${safeHref(url)}" rel="noreferrer">${text}</a>`)
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|\W)\*([^*]+)\*/g, "$1<em>$2</em>")
    .replace(/`([^`]+)`/g, "<code>$1</code>");
}

export function slugifyHeading(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

/** H2s in reading order, for a jump-to-section table of contents. */
export function extractHeadings(md: string): { id: string; text: string }[] {
  const out: { id: string; text: string }[] = [];
  for (const raw of md.replace(/\r/g, "").split("\n")) {
    const m = raw.trimEnd().match(/^##\s+(.+)$/);
    if (m) out.push({ id: slugifyHeading(m[1]), text: m[1] });
  }
  return out;
}

export function renderMarkdown(md: string): string {
  const out: string[] = [];
  let list: "ul" | "ol" | null = null;

  const closeList = () => {
    if (list) {
      out.push(`</${list}>`);
      list = null;
    }
  };

  for (const raw of md.replace(/\r/g, "").split("\n")) {
    const line = raw.trimEnd();

    if (!line.trim()) {
      closeList();
      continue;
    }
    if (/^###\s+/.test(line)) {
      closeList();
      out.push(`<h3>${inline(line.replace(/^###\s+/, ""))}</h3>`);
      continue;
    }
    if (/^##\s+/.test(line)) {
      closeList();
      const text = line.replace(/^##\s+/, "");
      out.push(`<h2 id="${slugifyHeading(text)}">${inline(text)}</h2>`);
      continue;
    }
    if (/^>\s?/.test(line)) {
      closeList();
      out.push(`<blockquote>${inline(line.replace(/^>\s?/, ""))}</blockquote>`);
      continue;
    }
    if (/^[-*]\s+/.test(line)) {
      if (list !== "ul") {
        closeList();
        out.push("<ul>");
        list = "ul";
      }
      out.push(`<li>${inline(line.replace(/^[-*]\s+/, ""))}</li>`);
      continue;
    }
    if (/^\d+\.\s+/.test(line)) {
      if (list !== "ol") {
        closeList();
        out.push("<ol>");
        list = "ol";
      }
      out.push(`<li>${inline(line.replace(/^\d+\.\s+/, ""))}</li>`);
      continue;
    }
    closeList();
    out.push(`<p>${inline(line)}</p>`);
  }
  closeList();
  return out.join("\n");
}

/* --- The editor gate ------------------------------------------------------
   sessionStorage flag is just a UI hint (show/hide editor controls
   instantly without a round trip). The actual authorization is the
   httpOnly session cookie /api/auth sets and every write endpoint checks —
   this flag being out of sync with it is harmless: a stale "signed in" UI
   just gets a 401 back from the first save attempt. */

const GATE = "pixorama.blog.editor";

export function isEditor() {
  if (typeof window === "undefined") return false;
  return sessionStorage.getItem(GATE) === "1";
}

export async function signIn(pass: string): Promise<boolean> {
  const res = await fetch("/api/auth", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ passphrase: pass }),
  }).catch(() => null);
  if (!res?.ok) return false;
  sessionStorage.setItem(GATE, "1");
  return true;
}

export async function signOut() {
  sessionStorage.removeItem(GATE);
  await fetch("/api/auth", { method: "DELETE" }).catch(() => null);
}
