import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import SacredFooter from "@/components/sections/SacredFooter";
import PageHero from "@/components/pages/PageHero";
import { Eyebrow, H2, PAD, SHELL } from "@/components/pages/primitives";
import { htmlSitemap } from "@/content/html-sitemap";
import { brand } from "@/lib/brand";
import { pageMetadata } from "@/lib/page-copy";

export const metadata = pageMetadata({
  title: "HTML Sitemap",
  description: htmlSitemap.intro,
  path: "/sitemap",
});

export default function HtmlSitemapPage() {
  return (
    <>
      <ScrollReveal />

      <main id="story" className="bg-paper">
        <PageHero
          h1="HTML Sitemap"
          paragraphs={[htmlSitemap.intro]}
          titleClassName="max-w-[12em] text-[clamp(2.5rem,6.2vw,5.5rem)]"
        />

        <section
          id="sitemap"
          aria-labelledby="sitemap-heading"
          className="scroll-mt-20 bg-paper text-ink"
        >
          <div className={`${SHELL} ${PAD}`}>
            <Eyebrow index="02" />
            <h2 id="sitemap-heading" data-reveal className={`${H2} mt-7 max-w-[16em]`}>
              Explore the site
            </h2>

            <div className="mt-14 grid gap-x-12 gap-y-16 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
              {htmlSitemap.groups.map((group) => (
                <div key={group.title} data-reveal>
                  <h3 className="border-b border-ink/12 pb-4 font-sans text-[0.6875rem] font-medium tracking-[0.22em] text-sacred uppercase">
                    {group.title}
                  </h3>
                  <ul className="mt-2">
                    {group.links.map((link) => (
                      <li key={`${group.title}:${link.label}`} className="border-b border-ink/8">
                        <Link
                          href={link.href}
                          className="group flex items-center justify-between gap-4 py-3.5 font-sans text-[0.9375rem] text-ink/75 outline-none transition-colors duration-200 hover:text-ink focus-visible:ring-2 focus-visible:ring-sacred focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
                        >
                          <span>{link.label}</span>
                          <span
                            aria-hidden
                            className="block h-px w-4 shrink-0 bg-sacred/0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-6 group-hover:bg-sacred"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <p
              data-reveal
              className="mt-16 font-sans text-sm text-ink/45 lg:mt-24"
            >
              © 2026 {brand.legalName}. All Rights Reserved.
            </p>
          </div>
        </section>
      </main>

      <SacredFooter />
    </>
  );
}
