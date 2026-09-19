import { Nav } from "@/components/Nav";
import { Footer } from "@/components/sections/Footer";
import { ContactBubbles } from "@/components/ContactBubbles";
import { PostView } from "@/components/blog/PostView";
import { BlogPostingJsonLd } from "@/components/JsonLd";
import { getPost } from "@/lib/posts-db";
import { isAuthed } from "@/lib/auth";
import type { Metadata } from "next";

/* A draft is only real once it's authored — an anonymous visitor (or a
   crawler) hitting the URL directly gets the same "not found" as a
   nonexistent slug, never the draft's content. */
async function getVisiblePost(slug: string) {
  const post = await getPost(slug);
  if (!post) return null;
  if (post.status === "draft" && !(await isAuthed())) return null;
  return post;
}

/* Without this every post inherited the root layout's canonical of "/",
   telling Google to index the homepage instead of the article. */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getVisiblePost(slug);
  if (!post) {
    return { title: "Post not found", alternates: { canonical: `/blog/${slug}` } };
  }
  return {
    title: post.title,
    description: post.subtitle,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      type: "article",
      url: `/blog/${slug}`,
      title: post.title,
      description: post.subtitle,
      publishedTime: post.date,
      authors: [post.author],
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.subtitle },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getVisiblePost(slug);
  return (
    <>
      {post ? <BlogPostingJsonLd post={post} /> : null}
      <Nav />
      <main id="main">
        <PostView slug={slug} initial={post} />
      </main>
      <Footer />
      <ContactBubbles />
    </>
  );
}
