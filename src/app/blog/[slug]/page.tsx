import { Nav } from "@/components/Nav";
import { Footer } from "@/components/sections/Footer";
import { ContactBubbles } from "@/components/ContactBubbles";
import { PostView } from "@/components/blog/PostView";
import { BlogPostingJsonLd } from "@/components/JsonLd";
import { cache } from "react";
import { notFound } from "next/navigation";
import { getPost, publishedPosts } from "@/lib/posts-db";
import { isAuthed } from "@/lib/auth";
import type { Metadata } from "next";

/* A draft is only real once it's authored — an anonymous visitor (or a
   crawler) hitting the URL directly gets the same "not found" as a
   nonexistent slug, never the draft's content. */
const getVisiblePost = cache(async (slug: string) => {
  const post = await getPost(slug);
  if (!post) return null;
  if (post.status === "draft" && !(await isAuthed())) return null;
  return post;
});

/* Without this every post inherited the root layout's canonical of "/",
   telling Google to index the homepage instead of the article. */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getVisiblePost(slug);
  if (!post) notFound();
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
      images: [{ url: post.cover, alt: post.coverAlt || post.title }],
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.subtitle, images: [post.cover] },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getVisiblePost(slug);
  if (!post) notFound();
  const more = (await publishedPosts()).filter((p) => p.slug !== slug).slice(0, 3);
  return (
    <>
      <BlogPostingJsonLd post={post} />
      <Nav />
      <main id="main">
        <PostView post={post} more={more} />
      </main>
      <Footer />
      <ContactBubbles />
    </>
  );
}
