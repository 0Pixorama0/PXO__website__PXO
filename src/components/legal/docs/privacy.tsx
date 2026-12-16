import type { LegalSection, PolicyDoc } from "../types";
import { ConsentReset } from "@/components/Consent";
import { site } from "@/lib/content";
import t from "../legal.module.css";


const email = site.email.toLowerCase();
const mail = <a href={`mailto:${email}`}>{email}</a>;

/* INTERNAL NOTE, not rendered: this policy is a draft prepared for
   Pixorama Private Limited. It must be reviewed by a qualified Indian legal
   professional before publication. It is not legal advice and does not
   guarantee regulatory compliance. See docs/legal-review.md. */

/* Hosting is Hostinger, so the Vercel analytics in layout.tsx (gated on
   process.env.VERCEL) does not run and is not described here. If the site
   moves to Vercel, add it back to this policy and the Cookie Policy. */
/* Privacy and grievance requests go to the shared company inbox, not a
   personal address. */
const GRIEVANCE = site.email.toLowerCase();
const grievance = <a href={`mailto:${GRIEVANCE}`}>{GRIEVANCE}</a>;
const sections: LegalSection[] = [
  {
    id: "who-we-are",
    title: "Who we are and what this covers",
    body: (
      <>
        <p>
          This policy is issued by <strong>{site.legalName}</strong> (CIN {site.cin}), a company incorporated in India
          (&ldquo;Pixorama&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;). It explains how we handle personal data
          collected through <strong>{site.domain}</strong> and when you contact us about our services.
        </p>
        <p>For that data, we decide why and how it is processed, which makes us the Data Fiduciary for it.</p>
        <p>This policy does not cover:</p>
        <ul>
          <li>
            <strong>Data we process for clients.</strong> When we build or run software for a client, we handle their
            users&rsquo; data on that client&rsquo;s instructions. The client&rsquo;s own privacy notice and our
            agreement with them govern that data.
          </li>
          <li>
            <strong>Content inside our product platforms.</strong> Data that customers put into PXO AI, PXO CRM
            and our other platforms is covered by our <a href="/ai-usage-policy">AI &amp; SaaS Usage Policy</a> and any
            agreement with that customer.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "laws",
    title: "The laws we follow",
    body: (
      <>
        <p>We handle personal data with reference to Indian law, in particular:</p>
        <ul>
          <li>the Digital Personal Data Protection Act, 2023 (the &ldquo;DPDP Act&rdquo;);</li>
          <li>the Digital Personal Data Protection Rules, 2025;</li>
          <li>
            the Information Technology Act, 2000 and the rules made under it, as they continue to apply.
          </li>
        </ul>
        <p>
          The DPDP Rules, 2025 bring obligations into force in phases. We are aligning our practices with each
          provision as it takes effect, and will update this policy as that happens.
        </p>
        <p>If you are outside India, the law where you live may give you additional rights.</p>
      </>
    ),
  },
  {
    id: "what-we-collect",
    title: "Personal data we collect",
    body: (
      <>
        <h3>Information you give us</h3>
        <ul>
          <li>
            <strong>Enquiry form.</strong> Your name and work email address, which are required, plus your company
            name, the type of engagement you are interested in and your message, which are optional.
          </li>
          <li>
            <strong>Direct contact.</strong> Whatever you choose to share when you email us, message us on WhatsApp,
            LinkedIn or Instagram, or speak to us on a call.
          </li>
        </ul>
        <h3>Information collected automatically</h3>
        <ul>
          <li>
            <strong>Request and security logs.</strong> Our hosting provider, Hostinger, records technical details of each
            request, such as IP address, browser type, the page requested and the time. These are kept to run the
            site securely.
          </li>
          <li>
            <strong>Abuse prevention.</strong> To stop the enquiry form being misused, we briefly count submissions
            per IP address. The count lives only in server memory and resets within minutes.
          </li>
          <li>
            <strong>Google Analytics, only if you agree.</strong> If you accept analytics cookies, Google Analytics
            records the pages you visit and how you use them. If you decline or make no choice, it does not load. See
            the <a href="/cookie-policy">Cookie Policy</a>.
          </li>
          <li>
            <strong>Preferences on your device.</strong> Your cookie choice and, if you set one, your light or dark
            theme are stored in your own browser.
          </li>
        </ul>
        <div className={t.callout}>
          <p>
            Please do not send us passwords, financial account details, health information, government
            identification numbers or other sensitive data through the enquiry form. If a project needs such
            information, we will agree a suitable channel with you first.
          </p>
        </div>
        <h3>Children</h3>
        <p>
          This website is meant for businesses and is not directed at anyone under 18. We do not knowingly collect
          personal data from children. If you believe a child has sent us personal data, contact us and we will
          delete it.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use",
    title: "How we use it",
    body: (
      <>
        <ul>
          <li>to reply to your enquiry and send you an email confirming we received it;</li>
          <li>to discuss your requirements and prepare proposals, estimates or agreements you ask for;</li>
          <li>to manage our relationship with you if you become a client;</li>
          <li>to keep the website secure, detect abuse and fix faults;</li>
          <li>to understand, in aggregate, which pages are useful so we can improve the site;</li>
          <li>to meet our legal, tax and regulatory obligations, and to establish or defend legal claims.</li>
        </ul>
        <p>
          We do not sell personal data. We do not use it for third-party advertising, and we do not make decisions
          about you by automated means that have legal or similarly significant effects.
        </p>
      </>
    ),
  },
  {
    id: "grounds",
    title: "Why we are allowed to use it",
    body: (
      <>
        <p>Under the DPDP Act, we process your personal data on one of these grounds:</p>
        <ul>
          <li>
            <strong>Voluntary provision for a specified purpose.</strong> When you send us an enquiry, you give us
            your details so we can respond. We use them for that purpose and related follow-up, unless you tell us
            you do not want this.
          </li>
          <li>
            <strong>Consent.</strong> Analytics cookies, and any optional processing we ask about, run only with your
            consent. You can withdraw consent at any time, as easily as you gave it. Withdrawing does not affect
            processing that took place before.
          </li>
          <li>
            <strong>Other uses the law permits.</strong> For example, complying with a legal obligation or an order
            of a court or authority.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "sharing",
    title: "Service providers and other recipients",
    body: (
      <>
        <p>
          We share personal data only where it is needed for the purposes above, with:
        </p>
        <ul>
          <li>
            <strong>Our hosting provider, Hostinger</strong>, to run the website and process requests.
          </li>
          <li>
            <strong>Our email delivery provider</strong>, which sends your enquiry to our team and the confirmation
            to you.
          </li>
          <li>
            <strong>Google</strong>, for Google Analytics, only if you accept analytics cookies.
          </li>
          <li>
            <strong>Professional advisers</strong>, such as lawyers, accountants and auditors, under a duty of
            confidentiality.
          </li>
          <li>
            <strong>Government, regulatory or law enforcement authorities</strong>, where the law requires it.
          </li>
          <li>
            <strong>A buyer or successor</strong>, if all or part of our business is reorganised, merged or sold, on
            the condition that they protect the data in line with this policy.
          </li>
        </ul>
        <p>
          Our providers act on our instructions and are not allowed to use your data for their own purposes, except
          where their own terms say so, as with Google Analytics. If you contact us through WhatsApp, LinkedIn or
          Instagram, those platforms process your messages under their own privacy policies.
        </p>
        <h3>Transfers outside India</h3>
        <p>
          Some of our providers store or process data outside India. We transfer personal data outside India only as
          the DPDP Act permits, and not to any country the Government of India has restricted.
        </p>
      </>
    ),
  },
  {
    id: "security-retention",
    title: "Storage, security and retention",
    body: (
      <>
        <p>We take reasonable security measures that suit the data we hold. These include:</p>
        <ul>
          <li>serving the website only over HTTPS;</li>
          <li>limiting access to enquiries to the people who need it;</li>
          <li>keeping credentials out of our source code;</li>
          <li>reviewing the software we depend on for known vulnerabilities.</li>
        </ul>
        <p>
          No method of transmitting or storing data is completely secure, so we cannot guarantee absolute security.
          If a personal data breach occurs, we will notify the Data Protection Board of India and the people
          affected as applicable law requires.
        </p>
        <p>
          We keep general website enquiries and contact form submissions for up to 24 months from our last contact
          with you, then delete or anonymise them.
        </p>
        <p>
          If an enquiry leads to a client relationship, we may keep the relevant records for longer where that is
          needed for contractual, accounting or legal purposes, for as long as those purposes require.
        </p>
        <p>Security logs and analytics data are kept by our providers on their standard schedules.</p>
      </>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights and choices",
    body: (
      <>
        <p>Subject to the DPDP Act and the rules made under it, you may:</p>
        <ul>
          <li>ask for a summary of the personal data we hold about you and how we have processed it;</li>
          <li>ask us to correct, complete or update inaccurate or incomplete data;</li>
          <li>ask us to erase data we no longer need, unless the law requires us to keep it;</li>
          <li>withdraw any consent you have given;</li>
          <li>raise a grievance with us about how we have handled your data;</li>
          <li>nominate someone to exercise these rights for you in the event of your death or incapacity.</li>
        </ul>
        <p>
          To make a request, email {grievance} with the subject &ldquo;Privacy request&rdquo;. We may ask you to confirm
          your identity before acting. We will respond within the time applicable law requires.
        </p>
        <p>
          If you are not satisfied with how we have handled your grievance, you may complain to the Data Protection
          Board of India once it is able to accept complaints.
        </p>
        <p>
          The law also asks you to give accurate information and not to make false or frivolous complaints.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and analytics",
    body: (
      <>
        <p>
          We use only the cookies and browser storage the site needs, plus Google Analytics if you accept it. Our{" "}
          <a href="/cookie-policy">Cookie Policy</a> lists each item and what it does.
        </p>
        <p>You can change your choice at any time:</p>
        <p>
          <ConsentReset />
        </p>
      </>
    ),
  },
  {
    id: "other-sites",
    title: "Links to other websites",
    body: (
      <p>
        This site links to other websites, including our social profiles, WhatsApp and our product sites. Those sites
        have their own privacy practices, and we are not responsible for them. Please read their policies before you
        share information with them.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>
        We may update this policy as our services, the law or regulatory guidance change. We will change the
        &ldquo;Last updated&rdquo; date above. If a change materially affects how we use data you have already given
        us, we will tell you directly where we can.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact and grievances",
    body: (
      <>
        <p>
          <strong>Privacy requests and grievances:</strong> {grievance}. Please use the subject &ldquo;Privacy
          request&rdquo; or &ldquo;Grievance&rdquo;.
        </p>
        <p>
          <strong>General questions:</strong> {mail}.
        </p>
        <p>
          <strong>Registered office:</strong> {site.legalName}, {site.address.street}, {site.address.city},{" "}
          {site.address.region} {site.address.postalCode}, India.
        </p>
      </>
    ),
  },
];

export const doc: PolicyDoc = {
  intro: (
        <p>
          This policy explains what personal data we collect through this website and when you contact us. It covers
          why we collect it, who we share it with, how long we keep it, and the rights you have under Indian law.
        </p>
  ),
  glance: [
        "We collect what you send us through the enquiry form or by contacting us, plus basic technical data needed to run the site.",
        "Google Analytics runs only if you accept it. We use no other analytics or advertising trackers.",
        "We do not sell personal data or use it for advertising.",
        `You can ask to access, correct or erase your data, or withdraw consent, by emailing ${GRIEVANCE}.`,
  ],
  sections,
};
