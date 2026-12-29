/* ------------------------------------------------------------------ */
/*  Links                                                             */
/* ------------------------------------------------------------------ */
export const LINKS = {
  instagramProfile:
    "https://www.instagram.com/main_street_sites?hvrq=MWQ0ajZ4NWo4c2Nodw%3D%3D&utm_source=qr",
  instagramDm: "https://instagram.com",
  email: "mailto:hello.mainstreetsites@gmail.com",
  emailLabel: "hello.mainstreetsites@gmail.com",
  handle: "@main_street_sites",
} as const;

export const NAV_ITEMS = [
  { label: "Recent Work", href: "#work", id: "work" },
  { label: "Why Us", href: "#why", id: "why" },
  { label: "Pricing", href: "#pricing", id: "pricing" },
  { label: "Process", href: "#process", id: "process" },
  { label: "FAQ", href: "#faq", id: "faq" },
] as const;

export const TRUST_BAR = [
  "Direct-to-Live Custom Builds",
  "Ready in 48 Hours to 5 Days",
  "Zero Monthly Agency Retainers",
] as const;

/* ------------------------------------------------------------------ */
/*  Hero                                                              */
/* ------------------------------------------------------------------ */
export const HERO = {
  sub: "Custom, high-converting websites built with your real photos, prices, and market strategy—for solo barbers, local shops, clinics, and restaurants. Transparent one-time pricing from $150 to $3,000+.",
  metrics: [
    {
      value: "48h – 5 Day Delivery",
      label: "From first message to live site — days, not months.",
    },
    {
      value: "100% Client Ownership",
      label: "Your domain, code and content stay in your name.",
    },
    {
      value: "$150 – $3,000+ Flexible Scope",
      label: "One-time pricing. No monthly retainers, ever.",
    },
  ],
} as const;

/* ------------------------------------------------------------------ */
/*  Why we're different                                               */
/* ------------------------------------------------------------------ */
export const DIFFERENTIATORS = [
  {
    n: "01",
    title: "Built Directly With Your Real Brand & Photos",
    text: "We start with your photos, your prices, your chairs, your kitchen, your story. No stock imagery, no borrowed voice — your site looks like it was made for you, because it was.",
    tag: "No templates",
  },
  {
    n: "02",
    title: "Research-Driven Custom Design ($150 – $3,000+)",
    text: "We look at what nearby competitors are doing, what your customers actually search for, and what makes them pick you — then design every section around one job: turning a visitor into a booking.",
    tag: "Local market research",
  },
  {
    n: "03",
    title: "100% Ownership & Post-Launch Support",
    text: "Your domain, code and content are registered and handed over in your name. After launch you get free support days, a walkthrough, and a site you can run yourself — without an agency retainer.",
    tag: "No lock-in",
  },
] as const;

/* ------------------------------------------------------------------ */
/*  Recent work                                                       */
/* ------------------------------------------------------------------ */
export type ProjectId = "vitalia" | "crown" | "forno";

export type Project = {
  id: ProjectId;
  title: string;
  /** Filter bucket — also drives the category pills. */
  category: "Healthcare" | "Barbershops" | "Restaurants";
  categoryLabel: string;
  domain: string;
  summary: string;
  highlights: string[];
  packageName: string;
  timeline: string;
  slides: { label: string; note: string }[];
};

export const PROJECT_FILTERS = ["All Work", "Healthcare", "Barbershops", "Restaurants"] as const;

export const PROJECTS: Project[] = [
  {
    id: "vitalia",
    title: "Vitalia Modern Dental",
    category: "Healthcare",
    categoryLabel: "Healthcare & Online Booking",
    domain: "vitalia.dental",
    summary:
      "A calm, confidence-first site for a modern family dental clinic. Ratings, insurance clarity and same-week availability sit up front, and the booking path is never more than one tap away.",
    highlights: [
      "Trust bar, 4.9★ rating proof and insurance-friendly perks above the fold",
      "Treatment cards with transparent “from” pricing and visit lengths",
      "Online booking and click-to-call wired into every section",
    ],
    packageName: "Growth & Research Site",
    timeline: "4 days",
    slides: [
      { label: "Home", note: "Booking-first hero, proof and next available slot" },
      { label: "Doctors", note: "Team story, technology and reassurance cards" },
      { label: "Treatments", note: "Four care categories with clear starting prices" },
    ],
  },
  {
    id: "crown",
    title: "Crown & Blade Barbershop",
    category: "Barbershops",
    categoryLabel: "Grooming & Appointments",
    domain: "crownandblade.shop",
    summary:
      "A dark, editorial identity for a downtown barbershop — paired with a ten-second booking flow that lets clients choose a service, a barber and a chair without a single phone call.",
    highlights: [
      "Services and pricing list built to start a booking, not just browse",
      "Date and time picker with real availability states",
      "Location, hours and gallery in one confident scroll",
    ],
    packageName: "Standard Business Site",
    timeline: "3 days",
    slides: [
      { label: "Home", note: "Editorial hero with instant booking CTA" },
      { label: "Services", note: "Menu-style services and pricing list" },
      { label: "Book", note: "Chair picker with location, hours and map" },
    ],
  },
  {
    id: "forno",
    title: "Forno Vivo Pizzeria",
    category: "Restaurants",
    categoryLabel: "Restaurant & Online Ordering",
    domain: "fornovivo.pizza",
    summary:
      "A wood-fired story told in editorial detail — slow dough, a 900°F oven, a menu that updates as you order, and a location page that answers every question before the first bite.",
    highlights: [
      "Wood-fired menu with category tabs and add-to-order buttons",
      "Story sections that make a $22 pizza feel like a fair price",
      "Hours, parking, delivery radius and directions one tap away",
    ],
    packageName: "Full Custom Flagship",
    timeline: "5 days",
    slides: [
      { label: "Home", note: "Appetite-first hero with oven proof points" },
      { label: "Menu", note: "Six pizzas with tags, prices and ordering" },
      { label: "Our Story", note: "72-hour dough and the 900°F dome" },
      { label: "Hours & Map", note: "Weekly hours, phone and directions" },
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Pricing                                                           */
/* ------------------------------------------------------------------ */
export type Package = {
  name: string;
  price: string;
  badge?: string;
  description: string;
  features: string[];
  cta: string;
  href: string;
  featured?: boolean;
};

export const PACKAGES: Package[] = [
  {
    name: "Solo Pro Express",
    price: "$150",
    badge: "Best for Solo Barbers",
    description: "Built specifically for independent barbers & solo pros.",
    features: [
      "Clean 1-page mobile-first site",
      "Built with your real photos, prices & location",
      "Direct Instagram DM / WhatsApp booking button",
      "Delivered ready to launch in 48 hours",
    ],
    cta: "Get Started — $150",
    href: "https://mainstreet7.gumroad.com/l/fgnkw?wanted=true",
  },
  {
    name: "Essential Landing Page",
    price: "$250",
    description: "Ideal for growing solo pros & local shops.",
    features: [
      "Custom multi-section 1-page site",
      "Click-to-call, booking app & Maps integration",
      "Basic Google local SEO setup",
      "7 days of free post-launch edits",
    ],
    cta: "Get Started — $250",
    href: "https://mainstreet7.gumroad.com/l/eojfqo",
  },
  {
    name: "Standard Business Site",
    price: "$500",
    badge: "Most Popular",
    description: "Ideal for established barbershops, cafes & local shops.",
    features: [
      "Full multi-section custom layout",
      "Services/Menu & full photo gallery",
      "Online booking or order integration",
      "Local SEO + 14 days free support",
    ],
    cta: "Get Started — $500",
    href: "https://mainstreet7.gumroad.com/l/hjibzx",
    featured: true,
  },
  {
    name: "Growth & Research Site",
    price: "$1,200",
    description: "For clinics & restaurants ready to dominate local search.",
    features: [
      "Competitor & local keyword research",
      "Persuasive custom copywriting",
      "Advanced booking/menu workflows",
      "Full local SEO setup + 14 days support",
    ],
    cta: "Get Started — $1,200",
    href: "https://mainstreet7.gumroad.com/l/hhmtz",
  },
  {
    name: "Full Custom Flagship",
    price: "$3,000",
    description: "For multi-location brands & high-volume practices.",
    features: [
      "Deep market & audience research",
      "Full multi-page custom architecture",
      "Custom interactive features & integrations",
      "Priority launch + 14 days free support",
    ],
    cta: "Get Started — $3,000",
    href: "https://mainstreet7.gumroad.com/l/djpgk",
  },
];

export const PRICING_SUBTITLE =
  "Whether you're a solo barber needing a fast 1-page setup or an established practice scaling up, choose the exact package that fits your stage—all backed by secure card checkout:";

/* ------------------------------------------------------------------ */
/*  Process                                                           */
/* ------------------------------------------------------------------ */
export const PROCESS_STEPS = [
  {
    n: "01",
    when: "Day 0",
    title: "Pick Your Package or DM Us",
    text: "Choose a package and check out securely, or send a DM with a few details about your business. We reply with the next available start date and a short checklist of what we need.",
  },
  {
    n: "02",
    when: "Day 0 – 2",
    title: "We Build With Your Real Photos & Info",
    text: "Send your logo, photos, prices, hours and the one thing you want customers to do. We research your local market, write the copy and build the site — then send you a private preview link.",
  },
  {
    n: "03",
    when: "Day 2 – 5",
    title: "Review & Go Live in 48h–5 Days",
    text: "Tell us what to adjust on the preview. Once you're happy we connect your domain, hand over every file and login, and your site goes live — completely yours.",
  },
] as const;

/* ------------------------------------------------------------------ */
/*  FAQ                                                               */
/* ------------------------------------------------------------------ */
export const FAQS = [
  {
    q: "What's the difference between the $150 Solo Pro Express and $250 Essential package?",
    a: "Solo Pro Express is one focused, mobile-first page: your photos, prices, location and a direct Instagram DM or WhatsApp booking button, delivered ready to launch in 48 hours. Essential adds a custom multi-section layout, click-to-call, your booking app and Google Maps embedded, basic local SEO setup (page titles, descriptions and local business details) and 7 days of free post-launch edits. If you mainly need a credible link in your bio, $150 is plenty. If you want to show up in local search and turn calls into bookings, go $250.",
  },
  {
    q: "Why do prices range from $150 to $3,000?",
    a: "Because scope is the only thing that changes. A solo barber needs one sharp page and a booking button; a multi-location clinic needs competitor research, persuasive copywriting, several pages and deeper integrations. Every package is a one-time payment — no monthly retainer and no “agency hours”. You pay once for the build, own the site outright, and only cover your own domain and hosting, which is usually a few dollars a month.",
  },
  {
    q: "Why do I need a website if I already have Instagram?",
    a: "Instagram is where people discover you; a website is where they decide. A profile can't rank for “barber near me” or “dentist open Saturday”, your grid can't show a full menu with prices, and your reach is rented from an algorithm that changes without asking. A fast site that you own puts your photos, prices, hours, reviews and booking in one place — and it works for every customer who isn't on Instagram at all.",
  },
  {
    q: "How fast will my website be ready?",
    a: "Solo Pro Express is built to go live within 48 hours of receiving your photos and prices. Essential, Standard and Growth projects typically take 3 to 5 days, and the Full Custom Flagship takes about 5 days once the research and content are agreed. The clock starts when we have your material — send everything at once and you'll usually be live sooner.",
  },
  {
    q: "What happens right after I pay?",
    a: "You get an instant receipt from Gumroad and a short intake form (or a DM thread, if you prefer). We confirm your package, collect your photos, prices, hours and brand details, and send a one-page brief for you to approve. Then we build on a private preview link, you tell us what to change, and once you're happy we connect your domain, hand over every file and login, and your site goes live — 100% yours.",
  },
] as const;

/* ------------------------------------------------------------------ */
/*  Footer                                                            */
/* ------------------------------------------------------------------ */
export const FOOTER_CTA = {
  eyebrow: "Let's build something worth clicking",
  note: "Replies come from a real person — usually the same day.",
} as const;
