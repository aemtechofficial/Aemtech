export const BRAND = {
  name: "AEMTECH",
  phone: "+92 331 0009519",
  phoneRaw: "923310009519",
  email: "aemtechofficial@gmail.com",
  instagram: "https://www.instagram.com/aemtech_official",
  location: "Karachi, Sindh, Pakistan",
  hours: "Karachi, Pakistan · Clients worldwide",
  founder: "Fawaz Faisal",
};

export const NAV = [
  { id: "/", label: "Home" },
  { id: "/about", label: "About" },
  { id: "/services", label: "Services" },
  { id: "/portfolio", label: "Portfolio" },
  { id: "/blog", label: "Blog" },
  { id: "/contact", label: "Contact" },
];

export const SERVICES = [
  { slug: "brand-identity", icon: "Compass", title: "Brand Strategy & Identity", desc: "Positioning, voice, and complete visual systems built around your audience and business objective.", tags: ["Strategy", "Guidelines"] },
  { slug: "logo-design", icon: "Gem", title: "Logo Design", desc: "Three distinct concepts, refined into a mark that is tested at every size and delivered in every format.", tags: ["Monograms", "Wordmarks"] },
  { slug: "graphic-design", icon: "Palette", title: "Graphic Design", desc: "Stationery, brochures, packaging and campaign assets — designed from scratch, never from templates.", tags: ["Print", "Packaging"] },
  { slug: "social-media-management", icon: "Share2", title: "Social Media Management", desc: "Content pillars, calendars, community management and monthly analytics reports.", tags: ["Content", "Community"] },
  { slug: "digital-marketing", icon: "Megaphone", title: "Digital Marketing", desc: "Connected campaigns from awareness to purchase — data-backed, tested, and optimized monthly.", tags: ["Campaigns", "Ads"] },
  { slug: "ui-ux-design", icon: "PenTool", title: "UI/UX Design", desc: "Wireframes, high-fidelity Figma systems and prototypes tested with real users.", tags: ["Figma", "Prototypes"] },
  { slug: "website-development", icon: "Code2", title: "Website Development", desc: "Hand-coded, motion-rich websites. No page builders, no bloated themes — pure custom code.", tags: ["React", "Custom"] },
  { slug: "shopify-development", icon: "ShoppingBag", title: "Shopify Development", desc: "Custom Liquid themes coded from scratch. No Dawn clones. Built to lift AOV and cut abandonment.", tags: ["Liquid", "Ecommerce"] },
  { slug: "seo", icon: "Search", title: "SEO", desc: "Technical SEO, schema, keyword research and topical authority with transparent monthly reporting.", tags: ["Technical", "Content"] },
  { slug: "speed-optimization", icon: "Zap", title: "Speed Optimization", desc: "Performance audits and fixes with before/after Core Web Vitals reporting.", tags: ["Core Web Vitals"] },
  { slug: "maintenance-support", icon: "LifeBuoy", title: "Maintenance & Support", desc: "Updates, security patches, performance checks and a direct WhatsApp support channel.", tags: ["Retainers"] },
  { slug: "custom-theme-development", icon: "Code2", title: "Custom Theme Development", desc: "Premium custom Shopify themes in Liquid, sections, schema, CSS and JS. No expensive paid-theme look.", tags: ["Liquid", "Sections"] },
];

export type Project = {
  slug: string;
  name: string;
  category: string;
  mono: string;
  tagline: string;
  desc: string;
  bg: [string, string];
  fg: string;
  accent: string;
  deliverables: string[];
  image?: string;
  logo?: string;
  logoCrop?: [number, number, number, number]; // fractions of logo image: x, y, w, h
};

export const PROJECTS: Project[] = [
  {
    slug: "sr-global", logo: "/images/clients/sr-global.png", image: "/images/portfolio/sr-global/brand-sr-global.png",
    name: "S.R Global",
    category: "Luxury Brand Identity",
    mono: "S.R",
    tagline: "Furniture & interiors, black and gold.",
    desc: "Studied the Karachi furniture market and defined a luxury position: black and gold, bold typography, architectural motifs. An S.R monogram with an integrated armchair, refined for print and digital.",
    bg: ["#0b0b0b", "#2a2108"],
    fg: "#f5c542",
    accent: "#f5c542",
    deliverables: ["Logo system", "Brochure", "Letterhead", "Brand guidelines"],
  },
  {
    slug: "byh-world", logo: "/images/clients/byh-world.png", image: "/images/portfolio/byh-world/brand-byh-stationery.png",
    name: "Build Your Home World",
    category: "Complete Brand Identity",
    mono: "B.Y.H",
    tagline: "Premium building materials, one gold-on-black system.",
    desc: "Complete luxury identity: logo, business cards, tri-fold brochure, letterheads and envelope, covering wood and MDF, metal, fibreglass and decorative glass work in one gold-on-black system.",
    bg: ["#0a0a0a", "#1d1b17"],
    fg: "#ffe08a",
    accent: "#d4a72c",
    deliverables: ["Monogram + house icon", "Tri-fold brochure", "Stationery", "Print-ready kit"],
  },
  {
    slug: "ms-enterprise", logo: "/images/clients/ms-enterprise.png", image: "/images/portfolio/ms-enterprise/brand-ms-enterprise.png",
    name: "MS Enterprise",
    category: "Minimal Identity",
    mono: "M.S",
    tagline: "Navy and cyan, clean geometry, no clutter.",
    desc: "The client wanted minimal and professional, so we locked the direction early: navy and cyan, clean geometry. Monogram logo with branded letterhead and document templates.",
    bg: ["#06101f", "#0a2a45"],
    fg: "#5ee7ff",
    accent: "#22d3ee",
    deliverables: ["Monogram logo", "Letterhead", "Document templates", "Colour system"],
  },
  {
    slug: "ms-stationery", logo: "/images/portfolio/ms-stationery/logo-badge.png", image: "/images/portfolio/ms-stationery/brand-ms-stationery-identity.png",
    name: "MS Stationery",
    category: "Brand + Shopify Store",
    mono: "MS",
    tagline: "Pencils, brushes and paper — with a bulk-ordering store.",
    desc: "Three logo concepts refined into an illustrative badge with a 3D gold-foil finish, plus a custom Shopify theme with product filtering, bulk pricing, WhatsApp ordering and mobile checkout.",
    bg: ["#120a0a", "#33150f"],
    fg: "#ff9f6b",
    accent: "#fb923c",
    deliverables: ["Badge logo", "Custom Liquid theme", "Bulk pricing", "WhatsApp ordering"],
  },
  {
    slug: "zabs-international", logo: "/images/portfolio/zabs/hero.png", logoCrop: [0.162, 0.02, 0.084, 0.062], image: "/images/portfolio/zabs/hero.png",
    name: "ZABS Trading",
    category: "Fintech Website",
    mono: "Z",
    tagline: "A dark trading interface that earns trust.",
    desc: "Full fintech trading platform website with a live market ticker, interactive dashboard charts, product sections and an education center — designed around trust patterns and clear CTAs.",
    bg: ["#04120d", "#0a2c20"],
    fg: "#4ade80",
    accent: "#34d399",
    deliverables: ["Live ticker", "Dashboard charts", "Education center", "Compliance footer"],
  },
  {
    slug: "us-global-star-trading", logo: "/images/portfolio/usgst/hero.png", logoCrop: [0.052, 0.008, 0.064, 0.072], image: "/images/portfolio/usgst/hero.png",
    name: "US Global Star Trading",
    category: "Fintech Website",
    mono: "US",
    tagline: "Fintech, USA. Five asset classes, one premium platform.",
    desc: "A premium fintech website presenting five asset classes with dashboard visuals, product sections and trust-led design.",
    bg: ["#0b0b0b", "#2a2108"], fg: "#f5c542", accent: "#c9a227",
    deliverables: ["Website design", "Dashboard visuals", "Product sections"],
  },
  {
    slug: "aemtech-website", logo: "/aemtech-favicon.png", image: "/images/portfolio/aemtech/hero.png",
    name: "AEMTECH Website",
    category: "Agency Website",
    mono: "A",
    tagline: "Our own premium creative and marketing home.",
    desc: "The AEMTECH agency website: premium black and gold design, services, portfolio, case studies and founder story in one system.",
    bg: ["#0b0b0b", "#2a2108"], fg: "#f5c542", accent: "#f5c542",
    deliverables: ["Web design", "Development", "SEO"],
  },
];

export const PROCESS = [
  { n: "01", title: "Discover", desc: "A deep dive into your values, audience, competitors and positioning. Every identity, visual and campaign starts here.", meta: "Research · Positioning" },
  { n: "02", title: "Strategize", desc: "Brand direction, content pillars, campaign themes and a phased roadmap with transparent scope and timelines.", meta: "Direction · Roadmap" },
  { n: "03", title: "Create", desc: "Original design and code. First drafts within 24–48 hours, three logo concepts, and revisions until it is right.", meta: "Design · Build · Refine" },
  { n: "04", title: "Launch & Grow", desc: "Complete handoff, guidelines, 30-day post-launch support and optional monthly retainers for continuous growth.", meta: "Deliver · Support · Scale" },
];

export const WHY = [
  { n: "24–48h", title: "First drafts, fast", desc: "Most designs are delivered within 24–48 hours. Rush delivery available." },
  { n: "0", title: "Templates used", desc: "No templates, no stock icons, no recycled themes. Every element is designed from scratch." },
  { n: "12hr", title: "Avg reply time", desc: "Message, email or WhatsApp us. Average reply within 12 hours." },
  { n: "10+", title: "Projects delivered", desc: "Identity, social, websites and ecommerce projects delivered with direct founder access." },
];

export const GUARANTEES = [
  "One direction across brand, creative, marketing and web",
  "Transparent pricing — no hidden fees, no vague timelines",
  "Monthly reports on what we did, what changed, what's next",
  "Post-launch support included with every project",
];

export const STATS = [
  { value: 10, label: "Projects delivered", prefix: "", suffix: "+" },
  { value: 100, label: "Client satisfaction", prefix: "", suffix: "%" },
  { value: 12, label: "Avg reply time (hours)", prefix: "", suffix: "hr" },
  { value: 12, label: "Creative & digital services", prefix: "", suffix: "" },
];

export const FAQ = [
  { q: "Do you work with international clients?", a: "Yes. AEMTECH works with Pakistani and international brands across ecommerce, services, and startups — from Karachi for clients worldwide." },
  { q: "Can AEMTECH handle both creative and marketing?", a: "Yes. AEMTECH connects brand strategy, visual identity, campaign creative, social media, digital marketing, and web execution under one direction." },
  { q: "Do you create complete brand identities?", a: "Yes. We create logos, visual identity systems, brand guidelines, messaging direction, social templates, campaign assets, and digital applications." },
  { q: "What is your payment process?", a: "50% upfront to start, 50% on completion. For larger projects, we offer milestone-based payments. We accept bank transfer, JazzCash, Easypaisa, PayPal, and Wise." },
  { q: "Do you offer ongoing support after launch?", a: "Yes. Every project includes post-launch support. We also offer monthly retainer packages for continuous optimization, updates, and growth strategy." },
  { q: "How is project pricing calculated?", a: "Pricing is based on scope, deliverables, timeline, and the level of strategy, creative production, marketing, or technical execution required." },
];

export const MARQUEE = [
  "Brand Strategy",
  "Identity",
  "Graphic Design",
  "Social Media",
  "Digital Campaigns",
  "UI/UX",
  "Websites",
  "Shopify",
  "SEO",
  "Ecommerce",
];
