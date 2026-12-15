import type { LegalSection, PolicyDoc } from "../types";
import { ConsentReset } from "@/components/Consent";
import { site } from "@/lib/content";
import t from "../legal.module.css";


const email = site.email.toLowerCase();

/* INTERNAL NOTE, not rendered: this policy is a draft prepared for
   Pixorama Private Limited. It must be reviewed by a qualified Indian legal
   professional before publication. It is not legal advice and does not
   guarantee regulatory compliance. See docs/legal-review.md. */

/* Keep these tables in step with the code. The keys come from
   Consent.tsx (pixorama.analytics), ThemeToggle.tsx (pixorama.theme),
   lib/auth.ts (pixorama_session, 7 days) and lib/blog.ts
   (pixorama.blog.editor). Add a row before adding any new tracker. */
const sections: LegalSection[] = [
  {
    id: "what-are-cookies",
    title: "What cookies are",
    body: (
      <>
        <p>
          Cookies are small text files a website stores in your browser. They let the site remember something
          between pages or visits. Browsers offer similar storage, called local storage and session storage, which
          we also cover here. In this policy, &ldquo;cookies&rdquo; means all of these.
        </p>
        <p>There are two ways to describe a cookie:</p>
        <ul>
          <li>
            <strong>By who sets it.</strong> A first-party cookie is set by the site you are visiting. A third-party
            cookie is set by another service used on that site.
          </li>
          <li>
            <strong>By how long it lasts.</strong> A session cookie ends when you close the browser. A persistent
            cookie stays until it expires or you delete it.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "essential",
    title: "Essential cookies and storage",
    body: (
      <>
        <p>
          These make the site work or remember a choice you made. They do not track you, and they do not need your
          consent.
        </p>
        <div className={t.tableWrap}>
          <table className={t.table}>
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">Type</th>
                <th scope="col">Purpose</th>
                <th scope="col">Duration</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <code>pixorama.analytics</code>
                </td>
                <td>Local storage, first party</td>
                <td>Remembers whether you accepted or declined analytics cookies, so we do not ask again.</td>
                <td>Until you clear it or change your choice</td>
              </tr>
              <tr>
                <td>
                  <code>pixorama.theme</code>
                </td>
                <td>Local storage, first party</td>
                <td>Remembers light or dark mode, only if you use the theme switch.</td>
                <td>Until you clear it</td>
              </tr>
              <tr>
                <td>
                  <code>pixorama_session</code>
                </td>
                <td>Cookie, first party, HTTP-only</td>
                <td>Keeps authorised Pixorama staff signed in to the blog editor. Not set for visitors.</td>
                <td>7 days</td>
              </tr>
              <tr>
                <td>
                  <code>pixorama.blog.editor</code>
                </td>
                <td>Session storage, first party</td>
                <td>Shows editing controls to signed-in staff. Not set for visitors.</td>
                <td>Until the tab is closed</td>
              </tr>
            </tbody>
          </table>
        </div>
      </>
    ),
  },
  {
    id: "analytics",
    title: "Analytics and performance cookies",
    body: (
      <>
        <p>
          <strong>Google Analytics</strong> loads only if you accept analytics cookies. It helps us see which pages
          are useful and how people find them. Google sets these cookies:
        </p>
        <div className={t.tableWrap}>
          <table className={t.table}>
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">Set by</th>
                <th scope="col">Purpose</th>
                <th scope="col">Duration</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <code>_ga</code>
                </td>
                <td>Google (Google Analytics 4)</td>
                <td>Distinguishes one browser from another to count visitors.</td>
                <td>Up to 2 years</td>
              </tr>
              <tr>
                <td>
                  <code>_ga_&lt;ID&gt;</code>
                </td>
                <td>Google (Google Analytics 4)</td>
                <td>Keeps track of the current visit, or session.</td>
                <td>Up to 2 years</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>We do not use any other analytics or performance tools on this website.</p>
      </>
    ),
  },
  {
    id: "marketing",
    title: "Marketing and advertising cookies",
    body: (
      <p>
        We do not use marketing or advertising cookies, and we do not run ad-tracking pixels on this website. If we
        ever introduce them, we will update this policy and ask for your consent before any are set.
      </p>
    ),
  },
  {
    id: "third-party",
    title: "Third-party cookies",
    body: (
      <>
        <p>
          The only third-party cookies on this website are Google Analytics&rsquo; cookies, and only after you accept
          them. Google handles this data under its own privacy policy.
        </p>
        <p>
          Our links to WhatsApp, LinkedIn and Instagram are plain links, not embedded widgets. Those platforms set no
          cookies through our pages. Their own cookies apply once you visit their sites.
        </p>
        <p>
          Our product sites, such as ai.pixoramagroup.com, are separate websites. They may use their own cookies, as
          described on those sites.
        </p>
      </>
    ),
  },
  {
    id: "consent",
    title: "Your consent and preferences",
    body: (
      <>
        <p>
          Shortly after you arrive, a notice asks whether you accept analytics cookies. You can:
        </p>
        <ul>
          <li>
            <strong>Accept</strong>, which turns on Google Analytics.
          </li>
          <li>
            <strong>Open the settings</strong>, which keeps analytics off unless you switch it on.
          </li>
          <li>
            <strong>Close the notice</strong>, which we treat as declining.
          </li>
        </ul>
        <p>Essential storage is always on, because the site needs it.</p>
        <p>
          You can change your mind at any time. The button below clears your choice and removes any Google Analytics
          cookies from this site. The page then reloads and asks again.
        </p>
        <p>
          <ConsentReset />
        </p>
      </>
    ),
  },
  {
    id: "browser",
    title: "Disabling cookies in your browser",
    body: (
      <>
        <p>
          Every major browser lets you block or delete cookies and site data. Here is how in each:
        </p>
        <ul>
          <li>
            <a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noreferrer">
              Google Chrome
            </a>
          </li>
          <li>
            <a
              href="https://support.mozilla.org/kb/clear-cookies-and-site-data-firefox"
              target="_blank"
              rel="noreferrer"
            >
              Mozilla Firefox
            </a>
          </li>
          <li>
            <a href="https://support.apple.com/guide/safari/manage-cookies-sfri11471/mac" target="_blank" rel="noreferrer">
              Apple Safari
            </a>
          </li>
          <li>
            <a
              href="https://support.microsoft.com/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09"
              target="_blank"
              rel="noreferrer"
            >
              Microsoft Edge
            </a>
          </li>
        </ul>
        <p>
          Google also offers a{" "}
          <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noreferrer">
            browser add-on to opt out of Google Analytics
          </a>{" "}
          on all websites.
        </p>
        <p>
          If you block all storage, the site still works. However, it will not remember your cookie choice or your
          theme, so it may ask about cookies again.
        </p>
      </>
    ),
  },
  {
    id: "changes",
    title: "Changes and contact",
    body: (
      <p>
        We will update this policy, and its date, whenever we change the cookies we use. For questions, email{" "}
        <a href={`mailto:${email}`}>{email}</a>. Our <a href="/privacy">Privacy Policy</a> explains how we handle
        personal data more broadly.
      </p>
    ),
  },
];

export const doc: PolicyDoc = {
  intro: (
        <p>
          We keep cookies to a minimum. This page lists each cookie and type of browser storage the website uses,
          explains why, and shows you how to control them.
        </p>
  ),
  glance: [
        "Essential storage remembers your cookie choice and theme. It needs no consent.",
        "Google Analytics is the only optional cookie, and it loads only after you accept it.",
        "We use no marketing or advertising cookies.",
        "You can change your choice at any time on this page or in your browser settings.",
  ],
  sections,
};
