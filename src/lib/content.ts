import { Globe, Shield, Spark } from "@/components/Icons";

/* ============================================================
   PIXORAMA — site content model
   Single source of truth. Grounded in the 2026 capability
   statement so copy stays real, not placeholder.
   ============================================================ */

export const site = {
  name: "Pixorama",
  domain: "pixoramagroup.com",
  email: "Contact@pixoramagroup.com",
  /* The number is never printed; only the wa.me link uses it. */
  whatsappHref: "https://wa.me/919682635763",
  founded: 2022,
  tagline: "We build AI-powered software that scales your business.",
  promise: "Complexity is no excuse for slow delivery.",
};

/* Root-relative so they still resolve from /blog and /blog/[slug]. */
export const nav = [
  { label: "Services", href: "/#capabilities", menu: true },
  { label: "Work", href: "/#work" },
  { label: "Process", href: "/#method" },
  { label: "About", href: "/#company" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/#contact" },
];

/* Three proof points beside the hero, each with its own mark. Four was one
   too many to read at a glance next to a product shot. */
export const heroStats = [
  { display: "30+", label: "Projects Delivered", icon: Spark },
  { display: "99.98%", label: "Uptime Across Systems", icon: Shield },
  { display: "3", label: "Continents Served", icon: Globe },
];

export const marquee = [
  "Financial Services",
  "Healthcare",
  "Retail & eCommerce",
  "Logistics & Mobility",
  "SaaS & Technology",
  "Public Sector",
  "Energy & Utilities",
  "Education",
];

export const positioningStats = [
  { value: 10, suffix: "+", label: "Enterprise clients served since 2022", decimals: 0 },
  { value: 40, suffix: "+", label: "Engineers, architects & strategists", decimals: 0 },
  { value: 3, label: "Continents of active delivery", decimals: 0 },
  { value: 100, suffix: "%", label: "Code & IP ownership transferred", decimals: 0 },
];

export type Capability = {
  id: string;
  num: string;
  name: string;
  tagline: string;
  description: string;
  facets: { label: string; body: string }[];
  points: string[];
};

export const capabilities: Capability[] = [
  {
    id: "cloud",
    num: "01",
    name: "Cloud & Platform Engineering",
    tagline: "Platforms that scale.",
    description:
      "Cloud-native foundations and internal platforms that let your teams deploy safely, dozens of times a day, while keeping spend and risk under control.",
    facets: [
      { label: "Architecture", body: "Microservices, event-driven & multi-cloud design." },
      { label: "Delivery", body: "CI/CD, IaC & progressive delivery pipelines." },
      { label: "Operate", body: "SRE, observability & cost optimisation." },
    ],
    points: [
      "Cloud-native & microservice architecture",
      "Kubernetes, DevOps & infrastructure-as-code",
      "Legacy modernisation & cloud migration",
    ],
  },
  {
    id: "ai",
    num: "02",
    name: "AI & Data Intelligence",
    tagline: "Intelligence that ships.",
    description:
      "From data foundations to LLM-powered products, we embed intelligence where it changes the unit economics of the business, safely and measurably.",
    facets: [
      { label: "Data", body: "Lakehouse, streaming & governed analytics." },
      { label: "Generative AI", body: "RAG, agents & LLM apps with guardrails." },
      { label: "MLOps", body: "Training, evaluation & safe deployment." },
    ],
    points: [
      "LLM & generative-AI applications",
      "Data platforms, pipelines & analytics",
      "Intelligent automation & MLOps",
    ],
  },
  {
    id: "mobile",
    num: "03",
    name: "Mobile App Development",
    tagline: "Native on every screen.",
    description:
      "We take a mobile product from written specification to a signed build in both stores, on iOS and Android, laid out properly for tablets rather than stretched to fit them.",
    facets: [
      { label: "Document", body: "Specs, user flows and acceptance criteria before code." },
      { label: "Build", body: "Swift and Kotlin native, or one cross-platform codebase." },
      { label: "Ship", body: "Store submission, signing, staged rollout and crash monitoring." },
    ],
    points: [
      "iOS and Android, with real phone and tablet layouts",
      "Native (Swift, Kotlin) or cross-platform (React Native, Flutter)",
      "Offline-first data, push, deep links and in-app payments",
    ],
  },
  {
    id: "product",
    num: "04",
    name: "Product & Software Engineering",
    tagline: "Crafted to delight.",
    description:
      "Cross-functional squads that own outcomes end to end: discovery, design, build, and release, shipping software your customers actually want to use.",
    facets: [
      { label: "Build", body: "Web, mobile & API platforms at scale." },
      { label: "Design", body: "Design systems & accessible interfaces." },
      { label: "Assure", body: "Automated testing & release engineering." },
    ],
    points: [
      "Full-stack web & mobile product builds",
      "API platforms & design systems",
      "Quality, testing & release automation",
    ],
  },
  {
    id: "growth",
    num: "05",
    name: "Digital Growth & Web",
    tagline: "Presence that performs.",
    description:
      "We build your web presence, grow its visibility in search, and protect the reputation that keeps customers coming back.",
    facets: [
      { label: "Web", body: "Design & development for high-craft sites." },
      { label: "SEO", body: "Search visibility & technical performance." },
      { label: "ORM", body: "Online reputation management & trust." },
    ],
    points: [
      "Website design & development",
      "Search engine optimization (SEO)",
      "Online reputation management (ORM)",
    ],
  },
];

export type CaseStudy = {
  id: string;
  sector: string;
  discipline: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  metrics: { value: string; label: string }[];
  stack: string[];
};

export const work: CaseStudy[] = [
  {
    id: "core-banking",
    sector: "Financial Services",
    discipline: "Cloud & Platform",
    title: "Re-architected a core payments platform to deploy 8× more often, with zero unplanned downtime.",
    summary:
      "A regional payments provider was shipping quarterly and firefighting every release. We rebuilt the platform on a cloud-native foundation with progressive delivery and full observability, so engineers ship safely, daily.",
    image: "/img/circuit.jpg",
    imageAlt: "Macro photograph of a dense circuit board representing platform infrastructure",
    metrics: [
      { value: "8×", label: "Deployment frequency" },
      { value: "−42%", label: "Cloud run-cost" },
      { value: "99.98%", label: "Platform uptime" },
    ],
    stack: ["Kubernetes", "Terraform", "Go", "ArgoCD", "OpenTelemetry"],
  },
  {
    id: "ai-intelligence",
    sector: "SaaS & Technology",
    discipline: "AI & Data Intelligence",
    title: "Turned a data lake into a real-time intelligence layer that shipped its first AI feature in six weeks.",
    summary:
      "Rich data, no leverage. We built a governed lakehouse and a guard-railed retrieval layer, then embedded an LLM assistant into the product, measurably lifting activation without compromising privacy.",
    image: "/img/network.jpg",
    imageAlt: "Earth at night from orbit, city lights forming a global network",
    metrics: [
      { value: "6 wks", label: "To first AI feature" },
      { value: "−63%", label: "Change-failure rate" },
      { value: "+31%", label: "Feature activation" },
    ],
    stack: ["Snowflake", "dbt", "LangChain", "Anthropic", "Vector DB"],
  },
  {
    id: "zero-trust",
    sector: "Healthcare & Life Sciences",
    discipline: "Cybersecurity & Trust",
    title: "Moved a compliance-heavy platform to zero-trust and made the audit a by-product of the pipeline.",
    summary:
      "Security was a manual, end-of-cycle scramble. We designed a zero-trust architecture, automated evidence collection, and hardened the delivery pipeline, so SOC 2 and ISO 27001 readiness became continuous.",
    image: "/img/code.jpg",
    imageAlt: "Streams of code representing continuous security verification",
    metrics: [
      { value: "SOC 2", label: "Continuous readiness" },
      { value: "−78%", label: "Mean time to remediate" },
      { value: "0", label: "Critical findings at audit" },
    ],
    stack: ["Zero-Trust", "OAuth / OIDC", "Vault", "SIEM", "ISO 27001"],
  },
];

export const method = [
  {
    n: "1",
    name: "Discover",
    body: "Goals, constraints & success metrics. We pressure-test the problem before the solution.",
  },
  {
    n: "2",
    name: "Architect",
    body: "Target architecture, security model and delivery plan, validated with a thin, running slice.",
  },
  {
    n: "3",
    name: "Build",
    body: "Iterative delivery in short cycles, shipping production increments from week one.",
  },
  {
    n: "4",
    name: "Harden",
    body: "Security, performance & reliability testing baked into the pipeline, not bolted on.",
  },
  {
    n: "5",
    name: "Scale & operate",
    body: "Run, observe and optimise, then hand over with documentation and enablement.",
  },
];

export const impactStats = [
  { value: 10, suffix: "+", label: "Enterprise clients served since 2022", decimals: 0 },
  { value: 99.98, suffix: "%", label: "Average SLA-backed uptime", decimals: 2 },
  { value: 8, suffix: "×", label: "Median uplift in deployment frequency", decimals: 0 },
  { value: 42, prefix: "−", suffix: "%", label: "Typical cloud run-cost reduction", decimals: 0 },
];

export const engagementMix = [
  { label: "Cloud & Platform", pct: 88 },
  { label: "AI & Data", pct: 74 },
  { label: "Product Engineering", pct: 69 },
  { label: "Security", pct: 61 },
];

export const industries = [
  { name: "Financial Services", note: "Payments, core platforms & risk systems with bank-grade controls." },
  { name: "Healthcare & Life Sciences", note: "Compliant data platforms & patient-facing digital products." },
  { name: "Retail & eCommerce", note: "High-traffic commerce, personalisation & supply visibility." },
  { name: "Logistics & Mobility", note: "Real-time tracking, routing & operational intelligence." },
  { name: "SaaS & Technology", note: "Multi-tenant platforms, scale engineering & AI features." },
  { name: "Public Sector", note: "Secure, accessible citizen services & legacy modernisation." },
  { name: "Energy & Utilities", note: "Grid data, forecasting & industrial IoT platforms." },
  { name: "Education", note: "Learning platforms, analytics & student-facing apps." },
];

export const engagements = [
  {
    name: "Outcome-based projects",
    chip: "Fixed scope",
    body: "A defined outcome, delivered to an agreed milestone plan and budget. Best when the goal is clear and you want predictability.",
    points: ["Clear deliverables & acceptance criteria", "Milestone-based commercials", "Single accountable delivery lead"],
  },
  {
    name: "Dedicated squads",
    chip: "Embedded",
    body: "A cross-functional Pixorama team that plugs into your roadmap and ships continuously alongside your people.",
    points: ["Persistent, full-stack squad", "Owns a product or platform area", "Scales up or down as needs change"],
  },
  {
    name: "Specialist augmentation",
    chip: "On demand",
    body: "Senior architects and engineers who slot into your team to unblock a critical capability or initiative.",
    points: ["Cloud, AI & security specialists", "Fast onboarding, immediate impact", "Knowledge transfer built in"],
  },
  {
    name: "Advisory & architecture",
    chip: "Strategic",
    body: "Architecture reviews, technology strategy and security assessments that de-risk your biggest decisions.",
    points: ["Architecture & security reviews", "Cloud & AI adoption roadmaps", "Fractional CTO / principal advisory"],
  },
];

export const stack = [
  { group: "Cloud & Infrastructure", items: ["AWS", "Azure", "GCP", "Kubernetes", "Terraform", "Docker", "Cloudflare"] },
  { group: "Languages & Frameworks", items: ["TypeScript", "Python", "Go", "Rust", "React", "Next.js", "Node.js"] },
  { group: "Data & Streaming", items: ["PostgreSQL", "Snowflake", "Kafka", "Spark", "dbt", "Redis", "ClickHouse"] },
  { group: "AI & Machine Learning", items: ["PyTorch", "LangChain", "Anthropic", "OpenAI", "Hugging Face", "Vector DBs"] },
  { group: "DevOps & Observability", items: ["GitHub Actions", "ArgoCD", "Prometheus", "Grafana", "OpenTelemetry", "Datadog"] },
  { group: "Security & Compliance", items: ["Zero-Trust", "SOC 2", "ISO 27001", "OAuth / OIDC", "Vault", "SIEM"] },
];

export const values = [
  { title: "Senior-only teams", body: "Every engagement is delivered by experienced architects and engineers, never juniors learning on your budget." },
  { title: "Outcomes, not hours", body: "We align on measurable business results and stand behind them. Your success is how we keep score." },
  { title: "Secure by default", body: "Security, privacy and compliance are engineered in from day one, never retrofitted under pressure." },
  { title: "Speed with certainty", body: "Production increments from week one, with engineering controls that keep velocity safe." },
  { title: "No lock-in", body: "You own the code, infrastructure and documentation. We design for handover from the start." },
  { title: "A true partner", body: "Transparent communication, shared roadmaps and a relationship that compounds over time." },
];

/* Real client words only. A testimonial is a public claim attributed to a
   named person, so nothing here is written on a client's behalf. Slots stay
   empty until the client supplies their own wording. */
export const testimonials = [
  {
    quote:
      "I engaged Pixorama to build my website and undertake SEO work. I found them to be professional, knowledgeable, and trustworthy throughout the process. I would confidently recommend their services to anyone looking to improve their online presence.",
    name: "Amelia Downie",
    role: "Land Healing Practitioner",
    site: "ameliadownie.com.au",
  },
];

/* Clients we can name. BVIVE has a supplied mark; the others are set in type
   until a logo file arrives. */
export const clients = [
  { name: "BVIVE", logo: "/img/clients/bvive.png", work: "Payment recovery platform" },
  { name: "Amelia Downie", work: "Website and SEO" },
  { name: "NZ Gateways", work: "Platform engagement" },
];

export const socialProof = [
  { value: "10+", label: "Enterprise clients" },
  { value: "4.9/5", label: "Client satisfaction" },
  { value: "92%", label: "Expand after project one" },
  { value: "99.98%", label: "SLA-backed uptime" },
];
