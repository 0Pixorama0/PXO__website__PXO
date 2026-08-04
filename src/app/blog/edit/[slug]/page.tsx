import { Nav } from "@/components/Nav";
import { Footer } from "@/components/sections/Footer";
import { Composer } from "@/components/blog/Composer";

export const metadata = { title: "Edit post" };

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <>
      <Nav />
      <main>
        <Composer slug={slug} />
      </main>
      <Footer />
    </>
  );
}
