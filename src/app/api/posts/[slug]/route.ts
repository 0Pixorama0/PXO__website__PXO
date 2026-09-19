import { NextResponse } from "next/server";
import { isAuthed } from "@/lib/auth";
import { getPost, updatePost, deletePost, slugExists, parsePostInput } from "@/lib/posts-db";

type Params = { params: Promise<{ slug: string }> };

export async function GET(_req: Request, { params }: Params) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) {
    return NextResponse.json({ error: "not_found" }, { status: 404 });
  }
  if (post.status === "draft" && !(await isAuthed())) {
    return NextResponse.json({ error: "not_found" }, { status: 404 });
  }
  return NextResponse.json({ post });
}

export async function PUT(req: Request, { params }: Params) {
  if (!(await isAuthed())) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const { slug } = await params;
  const data = await req.json().catch(() => null);
  const post = parsePostInput(data, slug);
  if (!post) {
    return NextResponse.json({ error: "invalid_fields" }, { status: 400 });
  }
  if (post.slug !== slug && (await slugExists(post.slug))) {
    return NextResponse.json({ error: "slug_taken" }, { status: 409 });
  }

  await updatePost(slug, post);
  return NextResponse.json({ ok: true, post });
}

export async function DELETE(_req: Request, { params }: Params) {
  if (!(await isAuthed())) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const { slug } = await params;
  await deletePost(slug);
  return NextResponse.json({ ok: true });
}
