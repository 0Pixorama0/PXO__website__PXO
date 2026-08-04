import { Nav } from "@/components/Nav";
import { Footer } from "@/components/sections/Footer";
import { Composer } from "@/components/blog/Composer";

export const metadata = { title: "Compose new post" };

export default function NewPostPage() {
  return (
    <>
      <Nav />
      <main>
        <Composer />
      </main>
      <Footer />
    </>
  );
}
