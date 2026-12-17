import type { Metadata } from "next";
import HeroScrollytelling from "@/components/HeroScrollytelling";
import ScrollReveal from "@/components/ScrollReveal";
import HomeContent, { home, homeFaq } from "@/components/pages/home/HomeContent";
import SacredFooter from "@/components/sections/SacredFooter";
import seo from "@/content/seo.json";
import { brand, contact } from "@/lib/brand";
/* The section layouts below the hero are the ones the guide pages use; their
   styles live with those pages' route group, so the home page loads them too. */
import "./(pages)/pages.css";
import "./(pages)/guide.css";

/* Title and description come from the root layout (the document's meta title
   and description); the document's primary keyword is the page's keyword. */
export const metadata: Metadata = {
  keywords: [home.meta.keyword],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: brand.legalName,
  alternateName: brand.name,
  slogan: brand.signature,
  description: home.meta.description,
  telephone: contact.phoneE164,
  foundingDate: "2024-03-12",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Conroe",
    addressRegion: "TX",
    addressCountry: "US",
  },
  areaServed: seo.serviceArea.cities.map((name) => ({ "@type": "City", name })),
  founder: { "@type": "Person", name: "Joshua Woolever" },
};

/* The FAQ section's questions and answers, word for word. */
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: homeFaq().map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <ScrollReveal />

      <main id="story">
        {/* The scroll-driven frame sequence, with the document's H1. */}
        <HeroScrollytelling />

        {/* The rest of the document, word for word (src/content/home.json,
            checked by `npm run verify:home`). */}
        <HomeContent />
      </main>

      <SacredFooter />
    </>
  );
}
