import "server-only";
import { getDb } from "./mongodb";
import { slugify, type Post, type Status } from "./blog";

import { post as shippingMobile } from "@/content/blog/shipping-mobile-on-two-platforms";
import { post as ragThatSurvives } from "@/content/blog/rag-that-survives-contact-with-users";
import { post as cloudCostArchitecture } from "@/content/blog/cloud-cost-is-an-architecture-problem";
import { post as zeroTrustDelivery } from "@/content/blog/zero-trust-without-stopping-delivery";

const SEED: Post[] = [shippingMobile, ragThatSurvives, cloudCostArchitecture, zeroTrustDelivery];

type PostDoc = Post & { _id: string };

async function collection() {
  const db = await getDb();
  return db.collection<PostDoc>("posts");
}

/* Runs on first read against an empty collection: carries the four launch
   posts (src/content/blog/) over as real documents instead of losing them
   when localStorage-only storage was replaced with this DB. */
let seeded = false;
async function ensureSeeded() {
  if (seeded) return;
  const col = await collection();
  if ((await col.estimatedDocumentCount()) === 0) {
    await col.insertMany(SEED.map((p) => ({ ...p, _id: p.slug })));
  }
  seeded = true;
}

function strip(doc: PostDoc): Post {
  const { _id, ...rest } = doc;
  return rest;
}

/* Reads fall back to the built-in launch posts when the database cannot be
   reached (MONGODB_URI unset locally, or an outage), so /blog and the posts
   still render instead of failing with a 500. Writes still need the DB. */
const bySeedDate = () => [...SEED].sort((a, b) => b.date.localeCompare(a.date));
async function orSeed<T>(read: () => Promise<T>, fallback: () => T): Promise<T> {
  try {
    return await read();
  } catch (err) {
    console.error("[posts-db] database unavailable, serving built-in posts:", (err as Error).message);
    return fallback();
  }
}

export async function allPosts(): Promise<Post[]> {
  return orSeed(readAllPosts, bySeedDate);
}

export async function publishedPosts(): Promise<Post[]> {
  return orSeed(readPublishedPosts, () => bySeedDate().filter((p) => p.status === "published"));
}

export async function getPost(slug: string): Promise<Post | null> {
  return orSeed(
    () => readPost(slug),
    () => SEED.find((p) => p.slug === slug) ?? null,
  );
}

async function readAllPosts(): Promise<Post[]> {
  await ensureSeeded();
  const col = await collection();
  const docs = await col.find().sort({ date: -1 }).toArray();
  return docs.map(strip);
}

async function readPublishedPosts(): Promise<Post[]> {
  await ensureSeeded();
  const col = await collection();
  const docs = await col.find({ status: "published" }).sort({ date: -1 }).toArray();
  return docs.map(strip);
}

async function readPost(slug: string): Promise<Post | null> {
  await ensureSeeded();
  const col = await collection();
  const doc = await col.findOne({ _id: slug });
  return doc ? strip(doc) : null;
}

export async function slugExists(slug: string): Promise<boolean> {
  const col = await collection();
  return (await col.countDocuments({ _id: slug }, { limit: 1 })) > 0;
}

export async function createPost(post: Post): Promise<void> {
  const col = await collection();
  await col.insertOne({ ...post, _id: post.slug });
}

/** originalSlug lets the slug itself change on edit — Mongo's _id is
    immutable, so that case is a delete-and-reinsert under the hood. */
export async function updatePost(originalSlug: string, post: Post): Promise<void> {
  const col = await collection();
  if (post.slug !== originalSlug) {
    /* Insert first: if it fails, the original is still there. */
    await col.insertOne({ ...post, _id: post.slug });
    await col.deleteOne({ _id: originalSlug });
  } else {
    await col.replaceOne({ _id: originalSlug }, post);
  }
}

export async function deletePost(slug: string): Promise<void> {
  const col = await collection();
  await col.deleteOne({ _id: slug });
}

/** Validates and fills in defaults for a create/update request body. */
export function parsePostInput(data: unknown, fallbackSlug?: string): Post | null {
  if (!data || typeof data !== "object") return null;
  const d = data as Record<string, unknown>;

  const title = String(d.title ?? "").trim();
  const subtitle = String(d.subtitle ?? "").trim();
  const body = String(d.body ?? "").trim();
  const date = String(d.date ?? "").trim();
  const tags = Array.isArray(d.tags)
    ? d.tags.map((t) => String(t).trim()).filter(Boolean)
    : [];
  const cover = String(d.cover ?? "").trim() || "/img/workspace.jpg";
  const coverAlt = String(d.coverAlt ?? "").trim();
  const author = String(d.author ?? "").trim() || "Pixorama";
  const authorAvatar = String(d.authorAvatar ?? "").trim() || undefined;
  const authorLinkedin = String(d.authorLinkedin ?? "").trim() || undefined;
  const status: Status = d.status === "draft" ? "draft" : "published";

  if (!title || !subtitle || !body || !date || !tags.length) return null;

  const slug =
    String(d.slug ?? "").trim() || fallbackSlug || slugify(title) || `post-${Date.now()}`;

  return {
    slug,
    title,
    subtitle,
    body,
    cover,
    coverAlt,
    tags,
    author,
    authorAvatar,
    authorLinkedin,
    date,
    status,
  };
}
