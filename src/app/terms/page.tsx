import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/sections/Footer";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "The terms that apply to your use of the Pixorama website.",
  alternates: { canonical: "/terms" },
};

const UPDATED = "15 September 2026";

export default function TermsPage() {
  return (
    <>
      <Nav />
      <main id="main" className="section">
        <div className="wrap legal">
          <span className="eyebrow">Legal</span>
          <h1 className="h2 legal__h">Terms of use</h1>
          <p className="legal__meta">Last updated {UPDATED}</p>

          <h2>Scope</h2>
          <p>
            These terms cover your use of this website. They do not govern any services we
            provide to clients. Those are set out in a separate signed agreement, which
            takes precedence over anything on this site.
          </p>

          <h2>What is on this site</h2>
          <p>
            The content here describes our capabilities and is provided for general
            information. It is not advice you should rely on for a specific decision, and it
            does not form an offer or a contract. Product screens shown on this site are
            illustrative demonstrations, not live systems or real customer data.
          </p>

          <h2>Enquiries</h2>
          <p>
            Sending us an enquiry does not create an engagement or any obligation on either
            side. Please do not send confidential information through the contact form. If
            you need to share something sensitive, ask us and we will arrange a suitable
            channel.
          </p>

          <h2>Intellectual property</h2>
          <p>
            The design, text, code, and marks on this site belong to Pixorama except where
            stated. Client and partner logos shown here remain the property of their owners
            and are used to identify work we have done. You may quote or link to our content
            with attribution; please do not republish it wholesale or use our branding
            without written permission.
          </p>

          <h2>Availability</h2>
          <p>
            We aim to keep the site available and accurate, but we provide it as is. We may
            change or remove content at any time. To the extent the law allows, we are not
            liable for loss arising from your use of, or inability to use, this site.
          </p>

          <h2>External links</h2>
          <p>
            Where we link to other sites, we do not control them and are not responsible for
            their content or their handling of your data.
          </p>

          <h2>Privacy</h2>
          <p>
            Our <a href="/privacy">privacy policy</a> explains how we handle personal data.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about these terms: <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
