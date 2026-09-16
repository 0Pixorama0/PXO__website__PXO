import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/sections/Footer";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "How Pixorama collects, uses, and protects personal data submitted through pixoramagroup.com.",
  alternates: { canonical: "/privacy" },
};

const UPDATED = "15 September 2026";

export default function PrivacyPage() {
  return (
    <>
      <Nav />
      <main id="main" className="section">
        <div className="wrap legal">
          <span className="eyebrow">Legal</span>
          <h1 className="h2 legal__h">Privacy policy</h1>
          <p className="legal__meta">Last updated {UPDATED}</p>

          <h2>Who we are</h2>
          <p>
            Pixorama is a software engineering firm. This policy covers personal data we
            collect through this website. For anything we process on behalf of a client
            under a services agreement, that agreement and its data processing terms
            govern instead of this policy.
          </p>

          <h2>What we collect</h2>
          <ul>
            <li>
              <strong>Enquiry details.</strong> When you submit the contact form we receive
              your name, email address, and optionally your company, project type, budget
              range, and the message you write.
            </li>
            <li>
              <strong>Usage data.</strong> We use Vercel Analytics and Vercel Speed Insights
              to count page views, referrers, country, and loading performance. Both are
              cookie-free and we do not receive information that identifies you personally.
            </li>
            <li>
              <strong>Server logs.</strong> Our hosting provider records request metadata,
              including IP address, for security and reliability.
            </li>
          </ul>
          <p>We do not use advertising trackers, and we do not sell personal data.</p>

          <h2>Why we use it</h2>
          <p>
            We use enquiry details to reply to you and to discuss a possible engagement.
            That is our legitimate interest in responding to a request you initiated, and
            where required it is the step taken before entering a contract. Usage data
            supports our legitimate interest in keeping the site fast and working.
          </p>

          <h2>How long we keep it</h2>
          <p>
            Enquiries are retained for up to 24 months from our last contact with you, then
            deleted. Aggregate analytics are retained by our provider on their standard
            schedule and contain no direct identifiers.
          </p>

          <h2>Who else sees it</h2>
          <p>
            We use a small number of service providers to run the site and respond to you,
            including our hosting and analytics provider and our email provider. They act on
            our instructions and may process data outside your country under appropriate
            safeguards. We disclose data otherwise only where the law requires it.
          </p>

          <h2>Your rights</h2>
          <p>
            Depending on where you live, you may request a copy of your data, ask us to
            correct or delete it, object to processing, or ask us to restrict it. Email{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a> and we will respond within 30
            days. You may also complain to your local data protection authority.
          </p>

          <h2>Security</h2>
          <p>
            The site is served over HTTPS, access to enquiry data is limited to the people
            who need it, and we review our dependencies for known vulnerabilities.
          </p>

          <h2>Changes</h2>
          <p>
            If this policy changes materially we will update the date above and, where the
            change affects you, tell you directly.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about this policy: <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
