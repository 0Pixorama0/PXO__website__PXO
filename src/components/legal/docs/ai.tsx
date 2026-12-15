import type { LegalSection, PolicyDoc } from "../types";
import { site } from "@/lib/content";
import t from "../legal.module.css";


const email = site.email.toLowerCase();
const mail = <a href={`mailto:${email}`}>{email}</a>;

/* INTERNAL NOTE, not rendered: this policy is a draft prepared for
   Pixorama Private Limited. It must be reviewed by a qualified Indian legal
   professional before publication. It is not legal advice and does not
   guarantee regulatory compliance. See docs/legal-review.md. */

/* No product-specific terms exist yet, so this policy applies across all
   platforms. Individual product terms are needed before launching
   independent subscriptions or customer-facing sign-ups. */
const sections: LegalSection[] = [
  {
    id: "scope",
    title: "Scope",
    body: (
      <>
        <p>
          This policy applies to the software platforms {site.legalName} (&ldquo;Pixorama&rdquo;) offers as a
          service, which we call the &ldquo;Platforms&rdquo;. They include:
        </p>
        <ul>
          <li>PXO AI, our voice and chat agents;</li>
          <li>PXO CRM;</li>
          <li>FloatMate;</li>
          <li>the AEO Visibility Platform;</li>
          <li>AI ITAD Decommission;</li>
          <li>any AI features we build into client systems and operate for them.</li>
        </ul>
        <p>
          It applies across all the Platforms, to every customer and every person a customer allows to use a
          Platform (&ldquo;you&rdquo;).
        </p>
        <p>
          A separate product agreement, subscription agreement or customer contract may be introduced for a Platform
          in future. Where it is, its specific provisions may supplement or override this policy, to the extent
          expressly agreed in it and legally permissible.
        </p>
      </>
    ),
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    body: (
      <>
        <p>You may use the Platforms for lawful business purposes, as described in their documentation and any agreement you have with us. This includes:</p>
        <ul>
          <li>handling customer conversations;</li>
          <li>managing leads and pipelines;</li>
          <li>preparing for meetings;</li>
          <li>analysing your visibility in AI search;</li>
          <li>supporting IT asset decommissioning.</li>
        </ul>
        <p>
          Use them honestly, within any usage limits that apply to your access, and in a way that respects the people
          your use affects.
        </p>
      </>
    ),
  },
  {
    id: "prohibited-use",
    title: "Prohibited use",
    body: (
      <>
        <p>You must not use the Platforms, or help anyone else use them, to:</p>
        <ul>
          <li>break any law, or infringe anyone&rsquo;s rights, including privacy and intellectual property rights;</li>
          <li>
            send spam or unsolicited commercial calls or messages, including in breach of telecom regulations on
            unsolicited commercial communication and do-not-disturb preferences;
          </li>
          <li>defraud, phish, scam or deceive people, including by impersonating a person or organisation;</li>
          <li>
            record, transcribe or analyse calls or meetings without the notice or consent the law requires from the
            people involved;
          </li>
          <li>create deepfakes or synthetic voices of real people without their permission;</li>
          <li>
            secretly bypass the rules of an interview, examination or assessment, misrepresent anyone&rsquo;s
            qualifications or abilities, or facilitate cheating;
          </li>
          <li>
            create or share content that sexualises minors, or that is abusive, harassing, hateful, violent or
            obscene;
          </li>
          <li>create malware, or attack, probe or overload any system;</li>
          <li>
            make decisions with legal or similarly significant effects on people without meaningful human review,
            for example about credit, employment, housing or insurance;
          </li>
          <li>
            run safety-critical operations without appropriate human oversight, such as emergency response, medical
            treatment or critical infrastructure;
          </li>
          <li>
            get around security, authentication, rate limits or usage controls, or access another customer&rsquo;s
            data;
          </li>
          <li>
            reverse engineer the Platforms, scrape them, or extract their models, prompts or training data, except
            where the law expressly allows it;
          </li>
          <li>resell, sublicense or share access with anyone you are not authorised to give it to.</li>
        </ul>
      </>
    ),
  },
  {
    id: "your-information",
    title: "Your responsibilities for the information you submit",
    body: (
      <>
        <p>You are responsible for the prompts, files, knowledge bases, contact lists, recordings and other content you submit or connect. You must:</p>
        <ul>
          <li>have the rights and permissions needed to use that content with the Platforms;</li>
          <li>
            for personal data about your own customers, staff or contacts, act as the Data Fiduciary under the Digital
            Personal Data Protection Act, 2023. That means giving the required notices and having a lawful basis,
            including verifiable parental consent where a child&rsquo;s data is involved;
          </li>
          <li>
            submit only the personal data the task needs, and avoid sensitive data such as financial, health or
            government-ID information unless we have agreed in writing to process it;
          </li>
          <li>keep your knowledge bases, scripts and agent instructions accurate and up to date;</li>
          <li>
            follow the rules and policies of any interview, meeting, examination or assessment in which you use a
            Platform, including any rule that restricts or prohibits AI assistance;
          </li>
          <li>
            obtain any permission that is required before using FloatMate, or any other Platform, during an
            interview or assessment.
          </li>
        </ul>
        <p>
          When we process personal data inside the Platforms for you, we act on your instructions as your Data
          Processor. Our <a href="/privacy">Privacy Policy</a> covers the personal data we
          collect for our own purposes.
        </p>
      </>
    ),
  },
  {
    id: "ai-output",
    title: "Limits of AI-generated content",
    body: (
      <>
        <p>
          The Platforms use machine-learning models to generate answers, transcripts, summaries, suggestions, scores
          and other output. By its nature, AI output:
        </p>
        <ul>
          <li>can be inaccurate, incomplete, out of date or biased, even when it sounds confident;</li>
          <li>can include statements that are plausible but wrong;</li>
          <li>can differ each time, even for the same input;</li>
          <li>can resemble content produced for others, and may not be unique to you;</li>
          <li>is only as good as the information and instructions it is given.</li>
        </ul>
        <p>
          Review output before you rely on it, publish it or send it to others. Where output reaches your own
          customers, for example through a voice or chat agent, set the agent up so people know they are dealing
          with an automated system where that is required or expected. Also give them a way to reach a person when
          they need one.
        </p>
      </>
    ),
  },
  {
    id: "not-advice",
    title: "Not professional advice",
    body: (
      <div className={t.callout}>
        <p>
          <strong>
            AI-generated responses are not legal, medical, financial, tax, investment, accounting, or other
            professional or regulated advice.
          </strong>{" "}
          They are no substitute for a qualified professional who knows your circumstances. Do not use them as the
          sole basis for decisions in these areas. Do not configure a Platform to present its output as such advice.
        </p>
      </div>
    ),
  },
  {
    id: "third-party",
    title: "Third-party AI models, APIs and integrations",
    body: (
      <>
        <p>The Platforms rely on third-party services, which may include:</p>
        <ul>
          <li>providers of large language models, speech and transcription;</li>
          <li>telephony and messaging carriers;</li>
          <li>cloud hosting;</li>
          <li>integrations you choose to connect, such as messaging channels, calendars or other business software.</li>
        </ul>
        <p>
          Content you submit may be processed by these providers, sometimes outside India, to deliver the service.
          This is subject to our agreements with them and to the transfer rules of the DPDP Act.
        </p>
        <p>
          Third parties set their own terms, and may change their models, features, pricing or availability.
          Integrations you enable are governed by your agreement with the third party. We are not responsible for
          their services, outages or changes. Where a change affects a Platform, we will work to keep the service
          running, but some features may change as a result.
        </p>
        <h3>How we use your content</h3>
        <p>
          We process customer content only to deliver the contracted services, operate the Platforms and provide
          the AI functionality you request. Customer content includes your uploaded documents, conversations,
          recordings and business data. This processing is subject to any applicable agreement and to privacy law.
        </p>
        <p>
          We do not use customer content to train AI models, unless you have explicitly authorised it in a separate
          written agreement. Any such use is opt-in and limited to what that agreement allows.
        </p>
      </>
    ),
  },
  {
    id: "security",
    title: "Data privacy and security",
    body: (
      <>
        <p>
          We use reasonable technical and organisational measures to protect the Platforms and the data in them. No online service can be guaranteed completely secure. Security is a shared
          responsibility: you control who has access, what is submitted and how output is used.
        </p>
        <p>
          Tell us promptly at {mail} if you suspect unauthorised access or a security incident affecting your
          account. If a personal data breach affects data we process for you, we will notify you without undue delay
          so you can meet your own obligations.
        </p>
      </>
    ),
  },
  {
    id: "accounts",
    title: "Accounts and access",
    body: (
      <ul>
        <li>Keep your login details confidential and use the strongest sign-in options the Platform offers.</li>
        <li>
          Give access only to people you are authorised to give it to, and remove access promptly when someone leaves
          or no longer needs it.
        </li>
        <li>
          You are responsible for activity under your accounts. Account administrators are responsible for the users
          and settings they manage.
        </li>
        <li>
          We may ask you to verify your identity or authority before acting on account changes or data requests.
        </li>
      </ul>
    ),
  },
  {
    id: "availability",
    title: "Service availability and maintenance",
    body: (
      <>
        <p>
          We aim to keep the Platforms available and performing well. However, we do not promise uninterrupted or
          error-free service. Availability can be affected by:
        </p>
        <ul>
          <li>planned maintenance;</li>
          <li>urgent security fixes;</li>
          <li>third-party providers;</li>
          <li>events beyond our reasonable control.</li>
        </ul>
        <p>
          Where practical, we give notice of planned maintenance that is likely to affect you. Service levels,
          support hours or credits apply only if they are agreed with you in writing.
        </p>
        <p>
          We may improve, change or retire features over time. If a change materially reduces a Platform&rsquo;s core
          functionality you rely on, we will tell you in advance where reasonably possible.
        </p>
      </>
    ),
  },
  {
    id: "misuse",
    title: "Misuse, abuse and suspension",
    body: (
      <>
        <p>
          We may investigate suspected breaches of this policy, as permitted by law and any agreement with you. If we
          reasonably believe a Platform is being misused, we may take one or more of these actions:
        </p>
        <ul>
          <li>restrict or suspend the affected feature, user or account;</li>
          <li>remove or disable access to content, including where the Information Technology Act, 2000 and its rules require it;</li>
          <li>report unlawful activity to the relevant authorities where we are required to;</li>
          <li>end access, in line with any agreement with you.</li>
        </ul>
        <p>
          Where it is lawful and practical, we will tell you and give you a chance to fix the problem first. We may act
          immediately where there is a risk of harm, a legal requirement, or a threat to the Platforms or other
          customers. To report misuse, email {mail}.
        </p>
      </>
    ),
  },
  {
    id: "recommendations",
    title: "Limits of AI recommendations and outputs",
    body: (
      <>
        <p>
          Some Platforms produce recommendations, scores or assessments. Examples are visibility scores and suggested
          fixes, lead insights, suggested answers during calls, and device inspection grades. These are estimates
          based on the data available and the model&rsquo;s design. They are not guarantees of an outcome, a ranking,
          a sale, a hiring result or regulatory acceptance.
        </p>
        <p>
          You decide whether and how to act on them. For decisions that significantly affect people or carry legal,
          financial or safety consequences, keep a qualified person involved and check the output against reliable
          sources.
        </p>
      </>
    ),
  },
  {
    id: "changes",
    title: "Changes and contact",
    body: (
      <p>
        We may update this policy as the Platforms, the technology or the law change. The updated version takes effect
        on the date shown above, or later if we say so. Questions about this policy: {mail}.
      </p>
    ),
  },
];

export const doc: PolicyDoc = {
  intro: (
        <p>
          This policy sets the ground rules for using PXO AI, PXO CRM and our other platforms. It covers what you
          may and may not do, what you are responsible for, and the limits of what AI output can be relied on for.
        </p>
  ),
  glance: [
        "Use the Platforms lawfully. No spam, fraud, impersonation, unlawful recording or attacks on systems.",
        "You are responsible for the data you submit and, for your own customers' data, act as the Data Fiduciary.",
        "We do not use your content to train AI models unless you explicitly authorise it in a separate written agreement.",
        "AI output can be wrong. Review it before relying on it, and keep a person involved for significant decisions.",
        "AI responses are not legal, medical, financial or other professional advice.",
  ],
  sections,
};
