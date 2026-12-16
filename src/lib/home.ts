/* Homepage copy. Shared facts (email, socials, FAQs) stay in content.ts. */

export const homeNav = [
  { label: "Services", href: "#capabilities" },
  { label: "Products", href: "#products" },
  { label: "About", href: "#company" },
  { label: "Process", href: "#method" },
  { label: "Blog", href: "/blog" },
  { label: "News", href: "/news" },
];

/* Hero client strip. `logo` is a full lockup that stands alone; `mark` is a
   symbol only, so the name is set beside it in type. w/h are the files'
   intrinsic sizes so Next reserves the box and the marquee never jumps. */
export type HomeClient = { name: string; logo?: string; mark?: string; w: number; h: number };

export const homeClients: HomeClient[] = [
  { name: "BVIVE", logo: "/img/clients/bvive.png", w: 1780, h: 399 },
  { name: "Gateways", logo: "/img/clients/gateways.png", w: 696, h: 83 },
  { name: "New Zealand Gateway", logo: "/img/clients/nzgateway.png", w: 240, h: 65 },
  { name: "Wingwaves", mark: "/img/clients/wingwaves.svg", w: 128, h: 128 },
  { name: "Amelia Downie", mark: "/img/clients/amelia.png", w: 96, h: 92 },
  { name: "White Oak Artisans", mark: "/img/clients/whiteoak.png", w: 170, h: 170 },
];

export type HomeService = {
  name: string;
  short: string;
  body: string;
  img: string;
  /** Live 3D version of the image, in service-models.ts. */
  model: string;
  alt: string;
  tint: string;
  size?: "wide" | "mid";
};

export const homeServices: HomeService[] = [
  {
    name: "AI & Data Intelligence",
    short: "AI & Data",
    body: "Voice and chat agents, search across your own documents, and data pipelines that turn raw records into decisions.",
    img: "/img/home/ai.webp",
    model: "ai",
    alt: "3D network of glossy connected spheres",
    tint: "#F1ECFF",
    size: "wide",
  },
  {
    name: "Cloud & Platform Engineering",
    short: "Cloud & Platform",
    body: "Cloud architecture, DevOps and monitoring that keep releases fast and bills predictable.",
    img: "/img/home/cloud.webp",
    model: "cloud",
    alt: "3D stack of glossy blue and white server blocks",
    tint: "#E8F3FF",
    size: "mid",
  },
  {
    name: "Mobile App Development",
    short: "Mobile apps",
    body: "iOS and Android apps that feel native, from first sketch to store release.",
    img: "/img/home/mobile.webp",
    model: "mobile",
    alt: "3D phone with floating app tiles",
    tint: "#FFEEE8",
  },
  {
    name: "Product & Software Engineering",
    short: "Product engineering",
    body: "CRMs, ERPs, CMMS and custom platforms built around how your business works.",
    img: "/img/home/product.webp",
    model: "product",
    alt: "3D stack of colourful building bricks",
    tint: "#F3F3F8",
  },
  {
    name: "Digital Growth & Web",
    short: "Growth & Web",
    body: "Fast websites, SEO and AI search visibility that bring in qualified leads.",
    img: "/img/home/growth.webp",
    model: "growth",
    alt: "3D rising bar chart of glossy pillars",
    tint: "#FFF5E1",
  },
];

export const homeHandover = ["Source code", "Intellectual property", "Infrastructure", "Documentation"];

export const homeZones = [
  { country: "India", zone: "IST", tz: "Asia/Kolkata" },
  { country: "USA", zone: "US Eastern", tz: "America/New_York" },
  { country: "Australia", zone: "Sydney", tz: "Australia/Sydney" },
];

export const homeSteps = [
  { name: "Discover", body: "Goals, users and constraints. We agree what success looks like before any code.", line: "var(--v)", label: "#A68BFF" },
  { name: "Architect", body: "System design, stack choices and a delivery plan you can hold us to.", line: "var(--pink)", label: "#FF8CC4" },
  { name: "Build", body: "Short cycles and regular demos. Working software from the first sprint.", line: "var(--coral)", label: "#FF8F75" },
  { name: "Harden", body: "Security reviews, testing and performance work before anything goes live.", line: "var(--sun)", label: "#FFC85A" },
  { name: "Scale & operate", body: "Monitoring, SLA-backed support and steady improvement after launch.", line: "var(--sky)", label: "#79B6FF" },
];
