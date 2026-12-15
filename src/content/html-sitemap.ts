import { estimatePath, guidePages, servicePages } from "@/lib/brand";
import { serviceSlug } from "@/lib/page-copy";
import pages from "@/content/pages.json";
import seo from "@/content/seo.json";

export type SitemapLink = { href: string; label: string };
export type SitemapGroup = { title: string; links: readonly SitemapLink[] };

/** Services on /services that do not have their own detail page. */
const ADDITIONAL_SERVICE_TITLES = [
  "3. Flooring and Tile Installation",
  "4. Interior Painting and Drywall Services",
  "6. Flex Room and Home Office Improvements",
  "8. Handyman Repairs and Home Improvements",
  "9. Rental Property and Investor Improvements",
  "10. Commercial Renovations",
] as const;

const additionalServiceLabels: Record<(typeof ADDITIONAL_SERVICE_TITLES)[number], string> = {
  "3. Flooring and Tile Installation": "Flooring & Tile Installation",
  "4. Interior Painting and Drywall Services": "Interior Painting & Drywall",
  "6. Flex Room and Home Office Improvements": "Flex Room & Home Office",
  "8. Handyman Repairs and Home Improvements": "Handyman Services",
  "9. Rental Property and Investor Improvements": "Rental Property Improvements",
  "10. Commercial Renovations": "Commercial Renovations",
};

const serviceList = pages.services.list.items;

function additionalServices(): SitemapLink[] {
  return ADDITIONAL_SERVICE_TITLES.map((title) => {
    const match = serviceList.find((s) => s.title === title);
    if (!match) throw new Error(`html-sitemap: missing services list item "${title}"`);
    return {
      href: `/services#${serviceSlug(match.title)}`,
      label: additionalServiceLabels[title],
    };
  });
}

/**
 * HTML sitemap groups. Links are root-relative and match real routes /
 * section anchors on the site (no duplicate-label → same-URL filler).
 */
export const htmlSitemap: {
  intro: string;
  groups: readonly SitemapGroup[];
} = {
  intro:
    "Explore Sacred Innovations' website to discover professional home remodeling, renovation, construction, repair and property improvement services in Conroe, Texas and surrounding areas.",
  groups: [
    {
      title: "Main Pages",
      links: [
        { href: "/", label: "Home" },
        { href: "/about", label: "About Us" },
        { href: "/services", label: "All Services" },
        { href: "/projects", label: "Projects & Portfolio" },
        { href: "/contact", label: "Contact Us" },
      ],
    },
    {
      title: "Home Remodeling Services",
      links: servicePages.map((s) => ({
        href: s.href,
        label:
          s.id === "cabinet"
            ? "Custom Cabinetry & Built-Ins"
            : s.id === "deck"
              ? "Decks & Fencing"
              : s.label,
      })),
    },
    {
      title: "Additional Services",
      links: additionalServices(),
    },
    {
      title: "Service Areas",
      links: [
        ...seo.serviceArea.cities.map((city) => ({
          href: "/#areas",
          label: `${city}, TX`,
        })),
        { href: "/#areas", label: "North Houston, TX" },
      ],
    },
    {
      title: "Projects & Portfolio",
      links: [{ href: "/projects", label: "All Projects" }],
    },
    {
      title: "Guides",
      links: guidePages.map((g) => ({ href: g.href, label: g.label })),
    },
    {
      title: "Helpful Resources",
      links: [
        {
          href: "/best-home-remodeling-service-worldwide",
          label: "Home Remodeling Information",
        },
        { href: "/#process", label: "Our Remodeling Process" },
        { href: "/#faq", label: "Frequently Asked Questions" },
        { href: estimatePath, label: "Request a Project Estimate" },
      ],
    },
  ],
};
