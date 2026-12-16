# Legal & Policies: internal review note

**Internal only. This file must not be published or linked from the website.**

The four policies below are **draft documents prepared for Pixorama Private Limited**:

| Policy | Page | Source file |
| --- | --- | --- |
| Privacy Policy | `/privacy` | `src/app/privacy/page.tsx` |
| Terms & Conditions | `/terms` | `src/app/terms/page.tsx` |
| Cookie Policy | `/cookie-policy` | `src/app/cookie-policy/page.tsx` |
| AI & SaaS Usage Policy | `/ai-usage-policy` | `src/app/ai-usage-policy/page.tsx` |

The `/legal` page (`src/app/legal/page.tsx`) links to all four.

Before publication, a qualified Indian legal professional must review every policy. The drafts are not legal advice. They do not guarantee compliance with any law, including:

- the Digital Personal Data Protection Act, 2023;
- the Digital Personal Data Protection Rules, 2025;
- the Information Technology Act, 2000.

The "Last updated" date for all four is set in `src/lib/legal.ts` (`LEGAL_UPDATED`). Update it when the text changes.

---

## Decisions already confirmed by Pixorama

- **Registered office:** 53, Roulki, Kapson House, Bakshi Nagar, Jammu, Jammu and Kashmir 180001. The policies show it as the registered office.
- **Privacy and grievance contact:** contact@pixoramagroup.com (the shared company inbox; no personal address is published). Confirm with the reviewer that this inbox, without a named person, meets the DPDP requirement to publish the contact details of whoever answers data-protection questions.
- **Enquiry retention:** general website enquiries and contact form submissions are kept for up to 24 months. Records from enquiries that became client relationships may be kept longer for contractual, accounting or legal purposes.
- **Hosting:** Hostinger.
- **Disputes:**
  - Indian law applies.
  - Courts of competent jurisdiction at Jammu, Jammu and Kashmir.
  - Arbitration applies only where separately agreed in writing in an individual client contract or project agreement.
- **AI training:** customer content is not used to train AI models without explicit written authorisation in a separate agreement (opt-in). Customer content is processed only to deliver the contracted services, operate the platforms and provide the AI functionality requested.
- **FloatMate:**
  - Users must follow the rules of any interview, meeting, examination or assessment, and get any required permission before using it.
  - Users must not use it to secretly bypass rules, misrepresent qualifications or cheat.
- **Product terms:** none exist yet. The general AI & SaaS Usage Policy applies to all platforms. Any future product agreement may supplement or override it only to the extent expressly agreed and legally permissible.

---

## Checklist before publication

### Company information
- [ ] Confirm whether the privacy and grievance contact should name a person and role, not just an email address. The IT (SPDI) Rules, 2011, rule 5(9), ask for a Grievance Officer's name and contact details. The DPDP Rules ask for the contact details of a person who can answer data questions.
- [ ] Confirm Pixorama has not been notified as a Significant Data Fiduciary. If it has, a Data Protection Officer and further obligations apply.
- [ ] Confirm the email delivery (SMTP) provider for the contact form. Check whether it is Hostinger mail, and where that provider stores data.
- [ ] Confirm where Hostinger stores the site's data and how long it keeps request logs. The policy says logs follow the provider's schedule.
- [ ] Confirm the Google Analytics 4 property (`G-1DT0WH31GK`) and its settings: data retention period and whether Google signals is on. Check the cookie durations in the Cookie Policy against Google's current documentation.

### Operational practices the policies describe
- [ ] Each security measure listed in the Privacy Policy is actually in place:
  - HTTPS only;
  - access to enquiries limited to the people who need it;
  - credentials kept out of source code;
  - dependency vulnerability reviews.
- [ ] There is a process to delete or anonymise enquiries after 24 months. Enquiries currently live in email inboxes.
- [ ] There is an internal process and timeline for:
  - access, correction and erasure requests;
  - grievances (the DPDP Rules set a maximum response period);
  - nomination requests.
- [ ] There is a personal data breach response process, covering notice to the Data Protection Board of India and to affected people within the timelines in the DPDP Rules.
- [ ] Decide whether to keep a record of cookie consent. The visitor's choice is currently stored only in their own browser. Section 6(10) of the DPDP Act puts the burden of proving consent on the Data Fiduciary.
- [ ] If the site moves to Vercel, Vercel Web Analytics and Speed Insights switch on automatically (`src/app/layout.tsx`). Add them back to the Privacy and Cookie Policies first, or remove them.
- [ ] Keep the cookie table in the Cookie Policy up to date whenever a cookie, storage key or tracker is added.

### Legal provisions to verify
- [ ] Check the DPDP Rules, 2025 commencement dates and update the policies as each phase takes effect. Most Data Fiduciary obligations are expected about 18 months after notification in November 2025.
- [ ] Check the transfer of personal data outside India by Hostinger, Google and any AI or messaging providers against section 16 of the DPDP Act and any restricted-country notification.
- [ ] Check how the IT (SPDI) Rules, 2011 and section 43A of the IT Act interact with the DPDP Act during the transition.
- [ ] PXO AI outbound calls and messages: check TRAI's Telecom Commercial Communications Customer Preference Regulations, 2018 (DND and DLT registration). The product mock-ups mention SMS confirmations.
- [ ] Check whether any platform acts as an intermediary under the IT (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021. If so, grievance and takedown obligations follow.
- [ ] Check the call and meeting recording consent requirements that apply to PXO AI and FloatMate users.

### Contracts and products
- [ ] Review existing customer agreements. Do not assume any of them permits AI training or "platform improvement" use of customer content.
- [ ] Check the terms of each third-party AI model or API provider for retention of submitted data and its use for training. Configure zero-retention or no-training options where available.
- [ ] Prepare a list of third-party providers (sub-processors) to share with customers.
- [ ] Align proposals, master service agreements and SOWs with the homepage FAQ. The FAQ says the client owns the code and IP "entirely, including during the engagement" with "no license-back". The Terms defer ownership to each agreement.
- [ ] Create product-specific terms (and privacy notices where needed) before launching independent subscriptions or customer-facing sign-ups. This applies to PXO AI, PXO CRM, FloatMate, the AEO Visibility Platform and AI ITAD Decommission. The product sites (ai.pixoramagroup.com, aeo.pixoramagroup.com, floatmate.io) need their own cookie and privacy notices.
- [ ] Review FloatMate marketing, on the homepage card and on floatmate.io, so it is not presented as a way to get undisclosed help in interviews or assessments.

### Website claims outside the policies
- [ ] Check that homepage statements can be backed up, or are clearly marked as illustrative:
  - "SLA-backed uptime" and 99.98%;
  - incident figures;
  - the compliance badges on the AI ITAD card;
  - sample data in the product mock-ups.
- [ ] Do not use ® against product names unless they are registered trademarks.
