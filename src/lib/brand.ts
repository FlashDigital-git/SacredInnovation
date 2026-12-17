/**
 * SACRED INNOVATIONS — brand content
 * Every string below is taken from, or derived directly from,
 * "Sacred Brand Foundation v1 / Leadership Review / 14 Nov 2026".
 *
 * Voice (section 05): warm, capable, specific and expressive.
 * Guardrail (section 05): no unsupported "best", "guaranteed return",
 * "zero disruption" or blanket compliance claims. No unreconciled
 * financial results (section 10).
 */

export const brand = {
  name: "Sacred Innovations",
  legalName: "Sacred Innovations LLC",
  signature: "Make your space, Sacred.",
  pillars: "Care. Craft. Character.",
  invitation: "Tell us what you want to improve.",
  founded: "March 12, 2024",
  entityFormed: "December 17, 2025",
  base: "Conroe, Texas",
  region: "North Houston",
} as const;

/**
 * The hero's entry panel and the site-wide action labels. The labels were
 * supplied verbatim by the client and are reproduced character-for-character
 * — do not rewrite, reflow or re-punctuate; `npm run verify:copy` checks them
 * against copy/hero.json. They label the navbar's, footer's and contact
 * page's buttons. The hero's H1 is the home page's own copy and lives in
 * src/content/home.json with the rest of that page.
 */
export const heroEntry = {
  /** Scroll range, 0–1, of the entry panel (the H1) across the pinned hero. */
  range: [0.0, 1.0] as readonly [number, number],
  primaryCta: "Request a Project Estimate",
  phoneCta: "Call (936) 703-8460",
} as const;

export const contact: {
  phoneDisplay: string;
  phoneHref: string;
  phoneE164: string;
  /** Fill in to turn the estimate CTA into a real mailto. */
  email: string | null;
  /** Fill in to point the estimate CTA at a form page instead. */
  estimateFormPath: string | null;
} = {
  phoneDisplay: "(936) 703-8460",
  phoneHref: "tel:+19367038460",
  phoneE164: "+1-936-703-8460",
  email: null,
  estimateFormPath: null,
};

/** Where "Request a Project Estimate" should go, given what is configured. */
export function estimateHref(): string {
  if (contact.estimateFormPath) return contact.estimateFormPath;
  if (contact.email) {
    return `mailto:${contact.email}?subject=${encodeURIComponent("Project estimate request")}`;
  }
  return contact.phoneHref;
}

/**
 * The navigation bar's links, the same in the desktop bar and the mobile
 * menu on every page: the four pages. The logo links home.
 */
export const nav = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
] as const;

/**
 * The service detail pages, in menu order: the Services menu in the navbar
 * (desktop dropdown and mobile menu) lists them under Services. Each URL is
 * the one its brief asks for (lower-cased); the copy lives in
 * src/content/service-pages.json under the same id.
 */
export const servicePages = [
  { id: "home", href: "/best-home-remodeling-service-worldwide", label: "Home Remodeling" },
  { id: "kitchen", href: "/kitchen-remodeling-usa", label: "Kitchen Remodeling" },
  { id: "bathroom", href: "/bathroom-remodeling-worldwide", label: "Bathroom Remodeling" },
  { id: "tile", href: "/tile-installation-conroe-tx", label: "Tile Installation" },
  { id: "cabinet", href: "/cabinet-installation-services-in-worldwide", label: "Cabinet Installation" },
  { id: "deck", href: "/services/decks-fences-outdoor-living", label: "Deck and Fencing" },
] as const;

export type ServicePageId = (typeof servicePages)[number]["id"];

/**
 * The guide pages, each at the URL its document asks for ("Make this slug:
 * …", lower-cased with hyphens; scripts/verify-guide-pages.mjs checks it).
 * The labels are those slugs as written. The copy lives in
 * src/content/guide-pages.json under the same id. Listed in the footer;
 * deliberately not in the navbar's Services menu (taken out of the
 * navigation at the client's request, pages kept).
 */
export const guidePages = [
  { id: "restoration", href: "/best-home-restoration-service", label: "Best Home Restoration Service" },
  { id: "construction", href: "/best-construction-company-in-usa", label: "Best Construction Company in USA" },
  { id: "builder", href: "/best-home-builder-worldwide", label: "Best Home Builder Worldwide" },
] as const;

export type GuidePageId = (typeof guidePages)[number]["id"];

/**
 * The footer's Explore column: the four pages plus the home page's Process,
 * Service area and FAQ sections. Root-relative so every link works from every
 * page ("/#process" is a same-page jump when already on the home page).
 */
export const footerNav = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/#process", label: "Process" },
  { href: "/#areas", label: "Service area" },
  { href: "/#faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
  { href: "/sitemap", label: "Sitemap" },
] as const;

/** Where every "Request a Project Estimate" button leads: the contact page's form. */
export const estimatePath = "/contact#estimate";
