import { Nav } from "@/components/Nav";
import { Footer } from "@/components/sections/Footer";
import { Composer } from "@/components/blog/Composer";

import type { Metadata } from "next";

/* Editor-only route. noindex keeps it out of results; robots.txt no
   longer blocks the fetch, so crawlers can actually read this. */
export const metadata: Metadata = {
  title: "Edit post",
  robots: { index: false, follow: false, nocache: true },
};

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <>
      <Nav />
      <main id="main">
        <Composer slug={slug} />
      </main>
      <Footer />
    </>
  );
}
