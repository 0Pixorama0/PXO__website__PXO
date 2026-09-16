import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/sections/Footer";
import { ContactBubbles } from "@/components/ContactBubbles";
import { BlogIndex } from "@/components/blog/BlogIndex";
import { publishedPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Writing",
  description: "Notes from building cloud, AI, mobile and security platforms.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <Nav />
      <main id="main">
        <BlogIndex initial={publishedPosts()} />
      </main>
      <Footer />
      <ContactBubbles />
    </>
  );
}
