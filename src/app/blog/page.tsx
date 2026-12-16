import type { Metadata } from "next";
import { SiteFrame } from "@/components/home/SiteFrame";
import b from "@/components/blog/blog.module.css";
import { BlogIndex } from "@/components/blog/BlogIndex";
import { publishedPosts } from "@/lib/posts-db";

/* Posts live in a database now, not a build-time array — without this the
   index would prerender once at build time and never show a new/edited/
   deleted post until the next deploy. */
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Writing",
  description: "Notes from building cloud, AI, mobile and security platforms.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Writing · Pixorama",
    description: "Notes from building cloud, AI, mobile and security platforms.",
    url: "/blog",
    type: "website",
    images: [{ url: "/og-home.png", width: 1200, height: 630, alt: "Pixorama: AI software, built to ship" }],
  },
};

export default async function BlogPage() {
  const posts = await publishedPosts();
  return (
    <SiteFrame className={b.bp}>
      <BlogIndex initial={posts} />
    </SiteFrame>
  );
}
