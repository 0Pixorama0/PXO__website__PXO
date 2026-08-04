import { Nav } from "@/components/Nav";
import { Footer } from "@/components/sections/Footer";
import { ContactBubbles } from "@/components/ContactBubbles";
import { PostView } from "@/components/blog/PostView";
import { getPost } from "@/lib/blog";

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <>
      <Nav />
      <main>
        <PostView slug={slug} initial={getPost(slug) ?? null} />
      </main>
      <Footer />
      <ContactBubbles />
    </>
  );
}
