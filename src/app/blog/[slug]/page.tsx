import { Nav } from "@/components/Nav";
import { Footer } from "@/components/sections/Footer";
import { ContactBubbles } from "@/components/ContactBubbles";
import { PostView } from "@/components/blog/PostView";
import { getPost } from "@/lib/blog";
import type { Metadata } from "next";

/* Without this every post inherited the root layout's canonical of "/",
   telling Google to index the homepage instead of the article. */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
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
  return (
    <>
      <Nav />
      <main id="main">
        <PostView slug={slug} initial={getPost(slug) ?? null} />
      </main>
      <Footer />
      <ContactBubbles />
    </>
  );
}
