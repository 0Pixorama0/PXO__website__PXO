import { NextResponse } from "next/server";
import { isAuthed } from "@/lib/auth";
import { allPosts, publishedPosts, createPost, slugExists, parsePostInput } from "@/lib/posts-db";

export async function GET() {
  const authed = await isAuthed();
  const posts = authed ? await allPosts() : await publishedPosts();
  return NextResponse.json({ posts });
}

export async function POST(req: Request) {
  if (!(await isAuthed())) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const data = await req.json().catch(() => null);
  const post = parsePostInput(data);
  if (!post) {
    return NextResponse.json({ error: "invalid_fields" }, { status: 400 });
  }
  if (await slugExists(post.slug)) {
    return NextResponse.json({ error: "slug_taken" }, { status: 409 });
  }

  await createPost(post);
  return NextResponse.json({ ok: true, post });
}
