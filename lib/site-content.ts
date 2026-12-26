// Copy for the marketing site. Facts come from Rebellion: the two products
// (TierraTrace, BluPay), the focus areas, founding year and contact details.
// No customers, metrics or testimonials are invented.

export const TAGLINE = "Driving Technology for mankind";
export const CONTACT_EMAIL = "info@rebellionllp.com";
export const CONTACT_PHONE = "+91 63811 41795";
export const CONTACT_PHONE_HREF = "+916381141795";
export const LOCATION = "Tamil Nadu, IN";
export const FOUNDED = "2026";

export type Plate = "monolith" | "contour" | "signal" | "chain" | "ledger" | "lab" | "towers" | "grid";

export const sectors = [
  { id: "fintech", name: "Fintech" },
  { id: "climate", name: "Climate" },
  { id: "blockchain", name: "Blockchain" },
  { id: "payments", name: "Payments" },
  { id: "research", name: "Research" },
];

// Count-up figures. Each is a plain fact about the company, not a metric.
export const stats = [
  { value: 2, digits: 2, label: "Products in our portfolio" },
  { value: 5, digits: 2, label: "Sectors we build for" },
  { value: Number(FOUNDED), digits: 4, label: "Year we were founded" },
  { text: "IN", label: "Headquartered in India" },
];

export const services = [
  {
    id: "product",
    title: "Product Engineering",
    body: "Web, mobile and platform products, from first prototype to production and beyond.",
    image: "/services/product.webp",
    focus: "82% 60%",
  },
  {
    id: "payments",
    title: "Fintech & Payments",
    body: "Payment flows, wallets and financial systems that work online and offline.",
    image: "/services/payments.webp",
    focus: "74% 60%",
  },
  {
    id: "blockchain",
    title: "Blockchain & Climate Tech",
    body: "Ledgers, provenance and traceability for supply chains, land and climate data.",
    image: "/services/blockchain.webp",
    focus: "50% 60%",
  },
  {
    id: "research",
    title: "Research & Development",
    body: "Applied research, technical discovery and proof-of-concept work ahead of a build.",
    image: "/services/research.webp",
    focus: "74% 55%",
  },
] as const;

export const principles = [
  {
    title: "Security first",
    body: "Every system is designed around the data it protects, with security reviewed at each stage of the build.",
    plate: "grid" as Plate,
  },
  {
    title: "Built to work anywhere",
    body: "We design for patchy networks and low-end devices, so technology reaches people where they are.",
    plate: "signal" as Plate,
  },
  {
    title: "Responsible technology",
    body: "We think about what our products change for people and the planet, and build with that in mind.",
    plate: "contour" as Plate,
  },
  {
    title: "Long-term partnerships",
    body: "We stay with what we ship: support, iteration and a team that knows your system.",
    plate: "chain" as Plate,
  },
];

export type WorkItem = {
  title: string;
  tag: string;
  body: string;
  plate: Plate;
  href: string;
  external?: boolean;
};

// The carousel: the two products first, then the sectors we serve.
export const work: WorkItem[] = [
  {
    title: "TierraTrace",
    tag: "Product · Climate",
    body: "Traceability for land, supply chains and climate data.",
    plate: "contour",
    href: "https://www.tierratrace.in",
    external: true,
  },
  {
    title: "BluPay",
    tag: "Product · Payments",
    body: "Offline payments: pay and get paid when the network drops out.",
    plate: "signal",
    href: "/products#blupay",
  },
  {
    title: "Fintech Platforms",
    tag: "Fintech",
    body: "Lending, wallet and banking integrations.",
    plate: "ledger",
    href: "/services#payments",
  },
  {
    title: "Blockchain Systems",
    tag: "Blockchain",
    body: "Ledgers, smart contracts and provenance.",
    plate: "chain",
    href: "/services#blockchain",
  },
  {
    title: "Applied Research",
    tag: "Research",
    body: "From new idea to working prototype.",
    plate: "lab",
    href: "/research",
  },
];

export type MenuLink = { label: string; href: string; external?: boolean };

export const menu: { heading: string; links: MenuLink[] }[] = [
  {
    heading: "Products",
    links: [
      { label: "All products", href: "/products" },
      { label: "TierraTrace", href: "https://www.tierratrace.in", external: true },
      { label: "BluPay", href: "/products#blupay" },
    ],
  },
  {
    heading: "Services",
    links: [
      { label: "All services", href: "/services" },
      { label: "Engineering", href: "/services#product" },
      { label: "Payments", href: "/services#payments" },
      { label: "Blockchain", href: "/services#blockchain" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Research", href: "/research" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export const footerLinks: MenuLink[] = [
  { label: "About us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "Research", href: "/research" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
  { label: "TierraTrace", href: "https://www.tierratrace.in", external: true },
];

export const socials = [
  { label: "LinkedIn", short: "in", href: "https://www.linkedin.com/company/rebellion1" },
  { label: "GitHub", short: "gh", href: "https://github.com/RebellionLLP" },
];

export const interests = [
  "Product engineering",
  "Fintech & payments",
  "Blockchain & climate tech",
  "Research & development",
  "TierraTrace",
  "BluPay",
  "Careers",
  "Something else",
] as const;

export const careerAreas = [
  {
    id: "product-engineering",
    label: "Product engineering",
    summary: "Web, mobile and backend systems taken from early architecture through production operations.",
  },
  {
    id: "fintech-payments",
    label: "Fintech & payments",
    summary: "Payment flows, wallets and offline-resilient financial systems like BluPay.",
  },
  {
    id: "blockchain-climate",
    label: "Blockchain & climate tech",
    summary: "Traceability, verifiable ledgers and supply-chain platforms like TierraTrace.",
  },
  {
    id: "research-development",
    label: "Research & development",
    summary: "Applied discovery, technical prototypes and foundational systems work ahead of a build.",
  },
] as const;

export const careerTrackOptions = [
  "Product engineering",
  "Fintech & payments",
  "Blockchain & climate tech",
  "Research & development",
  "General / other",
] as const;

export const careerProcessSteps = [
  {
    step: "01",
    title: "Share your work",
    body: "Send a short note with links to systems, code, research or products you have built. We read every submission directly.",
  },
  {
    step: "02",
    title: "Direct technical conversation",
    body: "If your work lines up with what we are building, we set up a focused conversation with the engineers doing the work.",
  },
  {
    step: "03",
    title: "Deep dive & mutual fit",
    body: "We walk through real architecture, trade-offs and expectations together so both sides can decide with clarity.",
  },
] as const;
