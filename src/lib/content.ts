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
  linkedinHref: "https://www.linkedin.com/company/pixorama/",
  instagramHref: "https://www.instagram.com/pixo_rama/",
  founded: 2022,
  legalName: "Pixorama Private Limited",
  cin: "U72900JK2022PTC013865",
  address: {
    street: "53, Roulki, Kapson House, Bakshi Nagar",
    city: "Jammu",
    region: "Jammu and Kashmir",
    postalCode: "180001",
    country: "IN",
  },
  tagline: "We build AI-powered software that scales your business.",
  promise: "Complexity is no excuse for slow delivery.",
};

/* Root-relative so they still resolve from /blog and /blog/[slug]. */
export const nav = [
  { label: "Services", href: "/#capabilities", menu: true },
  { label: "Products", href: "/products" },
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
    avatar: "/img/clients/amelia.png",
  },
];

/* Clients we can name. `logo` is a full lockup that stands on its own;
   `mark` is a symbol only, so the name is set beside it in type. Anyone
   without either is set in type until a usable file arrives. */
export type Client = {
  name: string;
  work: string;
  logo?: string;
  mark?: string;
  /* Intrinsic pixel size of the file, so Next can reserve the box and the
     roster never shifts while logos decode. */
  w?: number;
  h?: number;
};

export const clients: Client[] = [
  {
    name: "BVIVE",
    work: "Payment recovery platform",
    logo: "/img/clients/bvive.png",
    w: 1780,
    h: 399,
  },
  {
    name: "Gateways",
    work: "Platform support and development",
    logo: "/img/clients/gateways.png",
    w: 696,
    h: 83,
  },
  {
    name: "New Zealand Gateway",
    work: "Education platform",
    logo: "/img/clients/nzgateway.png",
    w: 592,
    h: 160,
  },
  {
    name: "Wingwaves",
    work: "Website and product catalogue",
    mark: "/img/clients/wingwaves.svg",
    w: 128,
    h: 128,
  },
  {
    name: "Amelia Downie",
    work: "Website and SEO",
    mark: "/img/clients/amelia.png",
    w: 256,
    h: 244,
  },
];

export const socialProof = [
  { value: "10+", label: "Enterprise clients" },
  { value: "4.9/5", label: "Client satisfaction" },
  { value: "92%", label: "Expand after project one" },
  { value: "99.98%", label: "SLA-backed uptime" },
];

/* Our own products. PXO AI is live at ai.pixoramagroup.com. Copy stays
   high-level and honest (no invented metrics) until the product team
   confirms specifics. */
export const productHero = {
  eyebrow: "Pixorama Products",
  name: "PXO AI",
  status: "Live",
  tagline: "AI voice agents that sound human and get real work done.",
  description:
    "PXO AI is our platform for designing, deploying, and operating AI voice and chat agents, held to the same reliability, security, and observability standard as every Pixorama build. It is live now at ai.pixoramagroup.com.",
};

export const productFeatures = [
  {
    title: "Natural, real-time voice",
    body: "Low-latency, human-sounding conversations that handle interruptions and context, not rigid scripts.",
  },
  {
    title: "One console for every agent",
    body: "Design, version, and deploy agents across web, phone, and apps from a single dashboard.",
  },
  {
    title: "Grounded in your data",
    body: "Retrieval and guardrails keep answers accurate, on-brand, and inside policy.",
  },
  {
    title: "Observability on every call",
    body: "Transcripts, analytics, and quality scoring so you can see and improve what agents actually do.",
  },
  {
    title: "Secure by default",
    body: "Zero-trust architecture, encryption, and data controls aligned to SOC 2 and ISO 27001 practices.",
  },
  {
    title: "Yours to own",
    body: "Export your data and keep full ownership. No lock-in, and no surprises.",
  },
];

/* Questions phrased the way prospects and AI assistants actually ask them.
   Answers stay factual and mirror the rest of the site. Also emitted as
   FAQPage structured data (see JsonLd). */
export type FaqItem = { q: string; a: string; link?: { label: string; href: string } };

export const faqs: FaqItem[] = [
  {
    q: "What does an AI development company actually do?",
    a: "We take an AI idea that works as a demo and make it hold up in production: retrieval over your real documents, guardrails for when the model misbehaves, evaluation that flags quality drops, and the cloud architecture underneath. The demo is the easy part.",
  },
  {
    q: "How do I choose a custom software development company?",
    a: "Ask for the names and CVs of the engineers who will actually work on your project, not the agency average. Ask who owns the code and IP, and what happens at handover.",
    link: { label: "How to choose a software development company", href: "/blog/how-to-choose-software-development-company" },
  },
  {
    q: "Do we own the code and the IP?",
    a: "Yes, entirely, including during the engagement. There is no license-back, no retained component and no hosting lock-in.",
  },
  {
    q: "What does custom software development cost?",
    a: "It depends on scope, but we give you a cost envelope at the end of discovery rather than after you have committed.",
    link: { label: "Mobile app development cost in the USA and Australia", href: "/blog/mobile-app-development-cost-usa-australia" },
  },
  {
    q: "How quickly can you start?",
    a: "Specialist augmentation typically within two weeks. A full squad in three to four.",
  },
  {
    q: "Do you work with early-stage startups?",
    a: "Yes, funded startups. If you are at the MVP stage, it is worth reading up on where to build it first.",
    link: { label: "Where to build your MVP", href: "/blog/best-mvp-development-companies-india" },
  },
];

/* Our own products, shown as a card grid on /products.
   Copy stays factual: EchoMind is described from its own README, and the
   Inspector is kept high-level because it is still in build. */
export type Product = {
  id: string;
  name: string;
  tag: string;
  status: string;
  blurb: string;
  visual: "dash" | "phone" | "check";
};

export const products: Product[] = [
  {
    id: "pxo-ai",
    name: "PXO AI",
    tag: "AI platform",
    status: "Live",
    blurb:
      "Design, deploy and operate AI voice and chat agents from one console, with retrieval, guardrails and per-call observability built in.",
    visual: "dash",
  },
  {
    id: "echomind",
    name: "EchoMind",
    tag: "Mobile app",
    status: "iOS and Android",
    blurb:
      "A private AI journal with safe insights. Reflect, spot patterns and get a weekly summary, with a safety classifier on every entry. Not a therapist or a crisis service.",
    visual: "phone",
  },
  {
    id: "ai-device-inspector",
    name: "AI Device Inspector",
    tag: "Inspection platform",
    status: "In build",
    blurb:
      "AI-assisted device inspection, from capture and grading through to a signed report, with a full audit trail behind every decision.",
    visual: "check",
  },
];
