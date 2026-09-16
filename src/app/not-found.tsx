import Link from "next/link";
import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <>
      <Nav />
      <main id="main" className="section">
        <div className="wrap nf">
          <span className="eyebrow">404</span>
          <h1 className="h2 nf__h">That page has moved, or never existed.</h1>
          <p className="lead nf__lead">Here is where most people are heading.</p>
          <ul className="nf__links">
            <li>
              <Link href="/#capabilities">What we do</Link>
            </li>
            <li>
              <Link href="/products">Products</Link>
            </li>
            <li>
              <Link href="/blog">Writing</Link>
            </li>
            <li>
              <Link href="/#contact">Book a discovery call</Link>
            </li>
          </ul>
        </div>
      </main>
      <Footer />
    </>
  );
}
