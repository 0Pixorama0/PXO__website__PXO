import type { LegalSection, PolicyDoc } from "../types";
import { site } from "@/lib/content";
import t from "../legal.module.css";


const email = site.email.toLowerCase();
const mail = <a href={`mailto:${email}`}>{email}</a>;

/* INTERNAL NOTE, not rendered: this policy is a draft prepared for
   Pixorama Private Limited. It must be reviewed by a qualified Indian legal
   professional before publication. It is not legal advice and does not
   guarantee regulatory compliance. See docs/legal-review.md. */
const sections: LegalSection[] = [
  {
    id: "about",
    title: "About these terms",
    body: (
      <>
        <p>
          These terms are issued by <strong>{site.legalName}</strong> (CIN {site.cin}), a company incorporated in
          India (&ldquo;Pixorama&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;). They govern your use of{" "}
          <strong>{site.domain}</strong> and explain how we approach client work.
        </p>
        <p>
          By using the website you agree to these terms. If you use it on behalf of an organisation, you confirm you
          may accept them for that organisation. If you do not agree, please do not use the site.
        </p>
      </>
    ),
  },
  {
    id: "client-agreements",
    title: "Client projects have their own agreements",
    body: (
      <>
        <div className={t.callout}>
          <p>
            Every client engagement is governed by its own written documents. These may include a proposal, a master
            services agreement, a Statement of Work (SOW) and any data processing terms. Those documents set the
            scope, fees, timelines, deliverables, ownership and liability for that engagement.
          </p>
        </div>
        <p>
          Where those documents conflict with these terms, the signed engagement documents prevail. The sections of
          these terms about services describe our general approach only. They do not add to or change a signed
          agreement.
        </p>
      </>
    ),
  },
  {
    id: "website-use",
    title: "Using this website",
    body: (
      <>
        <p>You may browse the site and contact us for lawful purposes. When you use it, you must not:</p>
        <ul>
          <li>break any applicable law, including the Information Technology Act, 2000;</li>
          <li>
            try to gain unauthorised access to the site, its servers or any connected system, or probe, scan or test
            their vulnerabilities without our written permission;
          </li>
          <li>upload or transmit malware or any other harmful code;</li>
          <li>
            overload or disrupt the site, including through automated requests, bulk scraping or abuse of the
            enquiry form;
          </li>
          <li>impersonate anyone or misrepresent your connection with any person or organisation;</li>
          <li>send content that is unlawful, defamatory, obscene or infringing, or that you have no right to share.</li>
        </ul>
        <p>
          Sending us an enquiry does not create a client relationship or any obligation on either side. Please do
          not send confidential information through the enquiry form unless we have agreed otherwise in writing.
        </p>
      </>
    ),
  },
  {
    id: "ip",
    title: "Intellectual property",
    body: (
      <>
        <p>
          Pixorama owns, or is licensed to use, the content of this website. That includes its text, design,
          graphics, illustrations, code, the Pixorama name and logo, and the names and logos of our products such as
          PXO AI and PXO CRM. These are protected by intellectual property laws.
        </p>
        <p>
          You may view the site and print or save pages for your own reference. You may quote short extracts with a
          link back to the source. You may not copy, republish, sell or create derivative works from the site, or
          use our names or logos, without our written permission.
        </p>
        <p>
          Client and partner names and logos remain the property of their owners. We show them only to identify
          work we have done. Third-party product names are used only to identify those products.
        </p>
      </>
    ),
  },
  {
    id: "services",
    title: "Our services and how engagements work",
    body: (
      <>
        <p>
          We design, build and run software, including AI, cloud, mobile and web systems. We also offer our own
          software products. Service descriptions, case studies, timelines and examples on this site are general
          information. They are not an offer, a quotation or a guarantee of any result.
        </p>
        <p>
          Product screens and dashboards on this site are illustrations with sample data. They are not live systems
          or real customer information.
        </p>
        <p>
          An engagement begins only when both parties have signed the relevant documents. Its scope, team,
          deliverables, milestones and fees are those set out in those documents.
        </p>
      </>
    ),
  },
  {
    id: "client-responsibilities",
    title: "Client responsibilities",
    body: (
      <>
        <p>Unless an agreement says otherwise, clients are responsible for:</p>
        <ul>
          <li>giving us accurate requirements, information and feedback on time;</li>
          <li>
            providing access to the systems, accounts, environments and people we need, and keeping their own
            credentials secure;
          </li>
          <li>reviewing and approving deliverables within agreed timeframes;</li>
          <li>
            having the rights to any material, data, content or third-party software they give us to use;
          </li>
          <li>
            meeting their own legal obligations for the systems we build for them, including their duties as a Data
            Fiduciary under the Digital Personal Data Protection Act, 2023 towards their own users;
          </li>
          <li>using the delivered software lawfully and in line with any third-party licences that apply to it.</li>
        </ul>
        <p>
          Delays in these items can affect timelines and fees. Any such change is handled under the change process
          below.
        </p>
      </>
    ),
  },
  {
    id: "payments",
    title: "Payments and commercial terms",
    body: (
      <>
        <p>
          Fees, billing milestones, invoicing schedules, payment terms and currencies are set out in the proposal,
          agreement or SOW for each engagement. Unless stated otherwise, fees exclude applicable taxes, such as Goods
          and Services Tax, which are charged as required by law.
        </p>
        <p>
          Cancellations, credits or other adjustments are handled only as provided in the applicable agreement.
          Nothing on this website creates a right to any of them.
        </p>
      </>
    ),
  },
  {
    id: "delivery",
    title: "Project delivery and scope changes",
    body: (
      <>
        <p>
          We deliver the work described in the agreed scope. Timelines are estimates based on the information
          available when the scope is agreed, unless an agreement sets fixed dates.
        </p>
        <p>Either party may propose a change to scope. A change takes effect only when both parties agree it in writing, together with any effect on:</p>
        <ul>
          <li>fees;</li>
          <li>timelines;</li>
          <li>dependencies;</li>
          <li>acceptance criteria.</li>
        </ul>
        <p>Work outside the agreed scope is not included unless it is added this way.</p>
        <p>
          Ownership of deliverables, including source code and intellectual property, passes as set out in the
          applicable agreement. Third-party and open-source components stay subject to their own licences.
        </p>
      </>
    ),
  },
  {
    id: "third-party",
    title: "Third-party services and links",
    body: (
      <p>
        The website and the systems we build may link to or rely on services run by others, such as cloud platforms,
        AI model providers, payment gateways, messaging channels and social networks. Their own terms govern those
        services. We are not responsible for their content, availability or practices.
      </p>
    ),
  },
  {
    id: "disclaimers",
    title: "Disclaimers and warranties",
    body: (
      <>
        <p>
          We work to keep the website accurate and available. However, we provide it &ldquo;as is&rdquo; and
          &ldquo;as available&rdquo;. To the extent the law allows, we make no warranty that the site will be
          uninterrupted, error-free or free of harmful components, or that its content is complete or current. We
          may change, suspend or remove any part of the site at any time.
        </p>
        <p>
          Content on the site is general information and is not professional advice. Any warranties for our services
          are only those set out in the applicable agreement.
        </p>
      </>
    ),
  },
  {
    id: "liability",
    title: "Limitation of liability",
    body: (
      <>
        <p>To the fullest extent permitted by Indian law:</p>
        <ul>
          <li>
            we are not liable for any indirect, incidental, special or consequential loss arising from your use of,
            or inability to use, this website;
          </li>
          <li>
            we are not liable for any loss of profit, revenue, data or goodwill arising from your use of, or
            inability to use, this website;
          </li>
          <li>
            for client engagements, each party&rsquo;s liability is limited as set out in the applicable agreement.
          </li>
        </ul>
        <p>
          Nothing in these terms excludes or limits any liability that cannot be excluded or limited under
          applicable law.
        </p>
      </>
    ),
  },
  {
    id: "indemnity",
    title: "Your responsibility for misuse",
    body: (
      <p>
        If you breach these terms or misuse the website, you are responsible for the resulting loss or claims against
        us. This includes reasonable legal costs, to the extent the law allows.
      </p>
    ),
  },
  {
    id: "termination",
    title: "Suspension and termination",
    body: (
      <p>
        We may restrict or end your access to the website if we reasonably believe you have breached these terms or
        that your use creates a risk for us or others. Client engagements may be ended only as provided in the
        applicable agreement. Provisions that by their nature should survive will continue to apply after
        termination, such as intellectual property, liability and governing law.
      </p>
    ),
  },
  {
    id: "law",
    title: "Governing law and disputes",
    body: (
      <>
        <p>These terms are governed by the laws of India.</p>
        <p>If a dispute arises, please contact us first at {mail}. We will try in good faith to resolve it within 30 days.</p>
        <p>
          If it is not resolved, the courts of competent jurisdiction at Jammu, Jammu and Kashmir, India, have
          exclusive jurisdiction.
        </p>
        <p>
          Disputes go to arbitration only where the parties have separately agreed to arbitration in writing, in an
          individual client contract or project agreement. Any such arbitration is conducted under the Arbitration
          and Conciliation Act, 1996.
        </p>
      </>
    ),
  },
  {
    id: "general",
    title: "General",
    body: (
      <ul>
        <li>
          <strong>Events beyond control.</strong> Neither party is liable for delay or failure caused by events
          beyond its reasonable control.
        </li>
        <li>
          <strong>Severability.</strong> If any part of these terms is found unenforceable, the rest remains in
          effect.
        </li>
        <li>
          <strong>No waiver.</strong> Not enforcing a right straight away does not waive it.
        </li>
        <li>
          <strong>Changes.</strong> We may update these terms from time to time. The version shown here, with its
          &ldquo;Last updated&rdquo; date, applies to your use of the site from that date.
        </li>
        <li>
          <strong>Related policies.</strong> Our <a href="/privacy">Privacy Policy</a>,{" "}
          <a href="/cookie-policy">Cookie Policy</a> and <a href="/ai-usage-policy">AI &amp; SaaS Usage Policy</a>{" "}
          also apply where relevant.
        </li>
      </ul>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    body: (
      <p>
        Questions about these terms: {mail}. Registered office: {site.legalName}, {site.address.street}, {site.address.city},{" "}
        {site.address.region} {site.address.postalCode}, India.
      </p>
    ),
  },
];

export const doc: PolicyDoc = {
  intro: (
        <p>
          These terms set the rules for using this website and explain how we approach client work. Each client
          project is also governed by its own signed proposal, agreement or Statement of Work.
        </p>
  ),
  glance: [
        "Use the site lawfully, and do not try to break, overload or scrape it.",
        "The site's content, our name and our product brands belong to Pixorama. Client logos belong to their owners.",
        "Scope, fees, delivery, ownership and liability for a project are set in that project's signed documents, which take precedence.",
        "Indian law applies. Disputes go first to good-faith discussion, then to the competent courts at Jammu. Arbitration applies only where separately agreed in writing.",
  ],
  sections,
};
