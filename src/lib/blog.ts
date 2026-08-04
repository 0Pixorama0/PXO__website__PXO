/* ============================================================
   BLOG STORE

   Seeded posts live here; anything the composer changes is kept in
   localStorage and merged over the seed on read.

   Deliberate limitation, stated plainly: this site has no backend, so
   "signing in" is a client-side gate and edits exist only in the browser
   that made them. It is enough to demonstrate and shape the editing
   experience. Real publishing needs a server, a database and actual
   authentication.
   ============================================================ */

export type Status = "draft" | "published";

export type Post = {
  slug: string;
  title: string;
  subtitle: string;
  body: string; // markdown
  cover: string; // any URL or /img path
  tags: string[];
  author: string;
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

const SEED: Post[] = [
  {
    slug: "shipping-mobile-on-two-platforms",
    title: "Shipping one mobile product on two platforms without doubling the team",
    subtitle:
      "Where a shared codebase genuinely pays, where it quietly costs you, and how we decide per project rather than per fashion.",
    body: `Every mobile engagement starts with the same question, and it is rarely asked properly: native or cross-platform?

The honest answer is that it depends on what the app has to do. A product leaning on camera, background location or platform-specific hardware will fight a shared codebase for its whole life. A product that is mostly screens over an API will not.

## What we actually weigh

**Team shape.** One codebase needs one team. Two native codebases need people who know Swift and Kotlin properly, not one person doing both badly.

**Tablet layouts.** This is where most cross-platform work falls down. Stretching a phone layout to fill an iPad is the commonest tell of a rushed build, and users read it instantly.

**Release cadence.** Native gives you day-one support for new OS features. Cross-platform gives you one release to test instead of two.

## How it usually lands

> Most products we take on ship as one React Native codebase with native modules where the platform genuinely differs.

Separate layouts for phone and tablet, rather than one scaled to fit. That is not a rule, it is where the trade-offs tend to settle.`,
    cover: "/img/workspace.jpg",
    tags: ["Mobile", "Engineering"],
    author: "Pixorama",
    date: "2026-07-28",
    status: "published",
  },
  {
    slug: "rag-that-survives-contact-with-users",
    title: "Retrieval that survives contact with real users",
    subtitle:
      "Most RAG demos work because the questions are friendly. Here is what breaks first when they are not.",
    body: `A retrieval system that answers your own test questions is not evidence of anything. The interesting behaviour starts when someone asks something the corpus does not contain.

## The failure nobody instruments

The common failure is not a wrong answer. It is a confident answer assembled from chunks that are individually relevant and collectively misleading.

You catch this by measuring retrieval separately from generation. If you only score the final answer, you cannot tell whether the model reasoned badly or was handed the wrong context.

## What we instrument from day one

- Chunk density per source. A crawl producing two chunks per page usually means the fetcher saw an empty shell.
- Retrieval hit rate against a held-out question set, scored before the model sees the context.
- Refusal rate. A system that never says "I do not know" is not honest, it is unmeasured.`,
    cover: "/img/code.jpg",
    tags: ["AI & Data", "Engineering"],
    author: "Pixorama",
    date: "2026-07-14",
    status: "published",
  },
  {
    slug: "cloud-cost-is-an-architecture-problem",
    title: "Cloud cost is an architecture problem wearing a finance costume",
    subtitle:
      "Reserved instances and rightsizing buy you a quarter. The structural savings come from decisions made long before the bill.",
    body: `Every cloud cost programme starts the same way: a spreadsheet, a list of oversized instances, and a number that goes down for one quarter.

Then it goes back up, because nothing structural changed.

## Where the money actually goes

Egress between services that should have been colocated. Idle capacity held for a peak that happens twice a year. Data written three times because three teams each wanted their own copy.

None of those are procurement problems. They are architecture decisions with an invoice attached.

## The change that lasts

Put the cost of a design decision in front of the person making it, at the time they make it. A pipeline showing the projected monthly cost of a Terraform change does more for spend than a quarterly review ever will.`,
    cover: "/img/network.jpg",
    tags: ["Cloud"],
    author: "Pixorama",
    date: "2026-06-30",
    status: "published",
  },
  {
    slug: "zero-trust-without-stopping-delivery",
    title: "Zero-trust without bringing delivery to a halt",
    subtitle:
      "Security programmes fail when they arrive as a gate at the end. The ones that work move left and become invisible.",
    body: `The fastest way to make engineers route around security is to make it the last checkpoint before release.

## Make the secure path the easy path

If the paved road already carries signed artefacts, short-lived credentials and automated evidence, nobody has to be persuaded to use it. It is simply less work than the alternative.

## Evidence as a by-product

Audit preparation should not be a project. If the pipeline emits attestations as it runs, readiness is continuous and the audit becomes a report rather than a scramble.`,
    cover: "/img/circuit.jpg",
    tags: ["Security", "Cloud"],
    author: "Pixorama",
    date: "2026-06-11",
    status: "published",
  },
];

const KEY = "pixorama.blog.v2";

type Overlay = { edited: Record<string, Post>; created: Post[]; deleted: string[] };
const EMPTY: Overlay = { edited: {}, created: [], deleted: [] };

function read(): Overlay {
  if (typeof window === "undefined") return EMPTY;
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...EMPTY, ...JSON.parse(raw) } : EMPTY;
  } catch {
    return EMPTY;
  }
}

function write(o: Overlay) {
  try {
    localStorage.setItem(KEY, JSON.stringify(o));
  } catch {
    /* storage blocked; the session simply will not persist */
  }
}

/** Everything, drafts included. Only the composer and the index in editor
    mode should call this. */
export function allPosts(): Post[] {
  const o = read();
  return SEED.map((p) => o.edited[p.slug] ?? p)
    .concat(o.created)
    .filter((p) => !o.deleted.includes(p.slug))
    .sort((a, b) => +new Date(b.date) - +new Date(a.date));
}

/** What a reader sees. */
export function publishedPosts(): Post[] {
  return allPosts().filter((p) => p.status === "published");
}

export function getPost(slug: string): Post | undefined {
  return allPosts().find((p) => p.slug === slug);
}

export function allTags(): string[] {
  const set = new Set<string>();
  allPosts().forEach((p) => p.tags.forEach((t) => set.add(t)));
  return [...set].sort();
}

export function savePost(post: Post, originalSlug?: string) {
  const o = read();
  const key = originalSlug ?? post.slug;
  if (SEED.some((p) => p.slug === key)) {
    o.edited[key] = post;
  } else {
    const i = o.created.findIndex((p) => p.slug === key);
    if (i >= 0) o.created[i] = post;
    else o.created.push(post);
  }
  write(o);
}

export function deletePost(slug: string) {
  const o = read();
  o.created = o.created.filter((p) => p.slug !== slug);
  delete o.edited[slug];
  if (SEED.some((p) => p.slug === slug)) o.deleted.push(slug);
  write(o);
}

export function resetBlog() {
  write({ edited: {}, created: [], deleted: [] });
}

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
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

/* --- Markdown, small on purpose -------------------------------------------
   Headings, bold, italic, links, quotes, lists and paragraphs. Anything the
   composer's toolbar can insert, and nothing else. Text is escaped first, so
   a post body cannot inject markup. */

function esc(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function inline(s: string) {
  return esc(s)
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2" rel="noreferrer">$1</a>')
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|\W)\*([^*]+)\*/g, "$1<em>$2</em>")
    .replace(/`([^`]+)`/g, "<code>$1</code>");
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
      out.push(`<h2>${inline(line.replace(/^##\s+/, ""))}</h2>`);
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
   A client-side check. It keeps the controls out of a reader's way; it does
   not protect anything, because it cannot. Anyone can read this file. */

const GATE = "pixorama.blog.editor";
export const EDITOR_PASSPHRASE = "pixorama";

export function isEditor() {
  if (typeof window === "undefined") return false;
  return sessionStorage.getItem(GATE) === "1";
}

export function signIn(pass: string) {
  if (pass.trim().toLowerCase() !== EDITOR_PASSPHRASE) return false;
  sessionStorage.setItem(GATE, "1");
  return true;
}

export function signOut() {
  sessionStorage.removeItem(GATE);
}
