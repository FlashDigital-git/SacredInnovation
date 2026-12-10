import { Fragment, type CSSProperties } from "react";
import ScrollReveal from "@/components/ScrollReveal";
import SacredFooter from "@/components/sections/SacredFooter";
import HeroMedia from "@/components/pages/HeroMedia";
import InView from "@/components/pages/InView";
import { H2, LEAD, PAD, SHELL } from "@/components/pages/primitives";
import Drawing from "@/components/pages/projects/Drawings";
import FilmPlayer from "@/components/pages/projects/FilmPlayer";
import JumpNav from "@/components/pages/projects/JumpNav";
import ProjectGallery from "@/components/pages/projects/ProjectGallery";
import RevealImage from "@/components/pages/projects/RevealImage";
import { ArrowUpRight, Kicker, Split, TextLink } from "@/components/pages/projects/parts";
import {
  approach,
  caseStudies,
  closing,
  featured,
  films,
  garden,
  hero,
  jumpLabel,
  meta,
  pathways,
} from "@/content/projects";
import { pageMetadata, pad } from "@/lib/page-copy";
import "./projects.css";

export const metadata = pageMetadata({
  title: meta.title,
  description: meta.description,
  path: "/projects",
});

/**
 * Words that rise out of their own masks on load, as the other pages' H1s do
 * (.kt-word in pages.css), so this page's two-line title can share one <h1>
 * with its topic line. Spaces stay real text between the word boxes.
 */
function Words({ text, offset = 0 }: { text: string; offset?: number }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="kt-word">
            <span className="kt-inner" style={{ "--kt-i": i + offset } as CSSProperties}>
              {w}
            </span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </>
  );
}

/** A featured project's topic line, above its headline inside the H2. */
function Topic({ text, dark }: { text: string; dark: boolean }) {
  return (
    <span
      className={`mb-5 flex items-center gap-3 font-sans text-xs tracking-[0.24em] uppercase ${
        dark ? "text-white/70" : "text-ink/65"
      }`}
    >
      <span aria-hidden className="h-px w-8 bg-sacred" />
      {text}
    </span>
  );
}

const titleWords = hero.title.lead.split(" ").length;
const heroCopyDelay = { "--d": `${Math.round((titleWords + hero.title.tail.split(" ").length) * 55 + 420)}ms` } as CSSProperties;

export default function ProjectsPage() {
  return (
    <>
      <ScrollReveal />

      <main id="story" className="bg-paper">
        {/* 01 — Hero */}
        <section aria-labelledby="page-title" className="relative isolate overflow-hidden bg-ink text-white">
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-[radial-gradient(60rem_40rem_at_85%_110%,rgb(227_50_43/0.16),transparent_70%)]" />
            <div className={`${SHELL} grid h-full grid-cols-4 lg:grid-cols-12`}>
              {Array.from({ length: 12 }, (_, i) => (
                <span
                  key={i}
                  className={["border-l border-white/[0.045]", i >= 4 ? "hidden lg:block" : "", i === 11 ? "border-r" : ""].join(" ")}
                />
              ))}
            </div>
          </div>

          <div className={`${SHELL} flex min-h-[100svh] flex-col justify-end pt-32 pb-16 sm:pt-36 lg:pb-24`}>
            <h1 id="page-title" className="font-display text-white">
              <span className="rise-in flex items-center gap-3 font-sans text-[0.6875rem] tracking-[0.26em] text-white/60 uppercase">
                <span aria-hidden className="inline-block size-[0.4rem] bg-sacred" />
                <span aria-hidden className="tabular-nums">
                  01
                </span>
                <span aria-hidden className="h-px w-6 bg-white/25" />
                {hero.topic}
              </span>{" "}
              <span className="mt-8 block text-[clamp(3rem,8.6vw,8.75rem)] leading-[0.98] text-balance">
                <Words text={hero.title.lead} />
                <br />
                <em className="not-italic text-white/45">
                  <Words text={hero.title.tail} offset={titleWords} />
                </em>
              </span>
            </h1>

            <div className="mt-12 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <span aria-hidden className="rise-in block h-px w-16 bg-sacred" style={heroCopyDelay} />
                <p
                  className="rise-in mt-6 font-sans text-base leading-relaxed text-pretty text-white/70 sm:text-[1.0625rem]"
                  style={heroCopyDelay}
                >
                  {hero.lede}
                </p>
              </div>
              <div className="lg:col-span-7">
                <HeroMedia
                  src={hero.image.src}
                  alt={hero.image.alt}
                  priority
                  sizes="(min-width: 1440px) 760px, (min-width: 1024px) 54vw, 100vw"
                  objectPosition="50% 55%"
                  className="aspect-[4/3] w-full sm:aspect-[16/10]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 02 — Full-home transformations */}
        <section aria-labelledby="pathways-heading" className="bg-paper text-ink">
          <div className={`${SHELL} ${PAD}`}>
            <Kicker index="02" label={pathways.eyebrow} />
            <h2 id="pathways-heading" data-reveal className={`${H2} mt-7 max-w-[16em]`}>
              <Split heading={pathways.heading} />
            </h2>

            <div className="mt-14 grid items-start gap-16 md:grid-cols-2 md:gap-8 lg:mt-20 lg:gap-14">
              {pathways.items.map((item, i) => (
                <article key={item.title} className={`group flex flex-col ${i % 2 ? "md:mt-28" : ""}`}>
                  <a href={item.cta.href} tabIndex={-1} aria-hidden className="block">
                    <RevealImage
                      image={item.image}
                      hoverZoom
                      delay={i * 140}
                      sizes="(min-width: 1440px) 640px, (min-width: 768px) 46vw, 100vw"
                      className="aspect-[4/3]"
                    />
                  </a>
                  <div className="mt-7 flex flex-1 flex-col border-t border-ink/12 pt-6">
                    <span aria-hidden className="font-sans text-[0.6875rem] tracking-[0.22em] text-ink/45 tabular-nums">
                      {pad(i)}
                    </span>
                    <h3 data-reveal className="mt-3 font-display text-[clamp(1.75rem,2.8vw,2.5rem)] leading-[1.08]">
                      {item.title}
                    </h3>
                    <p data-reveal className={`${LEAD} mt-4 max-w-[34rem] text-ink/70`}>
                      {item.body}
                    </p>
                    <div data-reveal className="mt-auto pt-6">
                      <TextLink cta={item.cta} />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 03 — The Conroe garden */}
        <section aria-labelledby="garden-heading" className="bg-linen text-ink">
          <div className={`${SHELL} ${PAD}`}>
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <RevealImage
                  image={garden.image}
                  parallax
                  sizes="(min-width: 1440px) 540px, (min-width: 1024px) 38vw, 100vw"
                  className="aspect-[4/5] sm:aspect-[3/4]"
                />
              </div>
              <div className="lg:col-span-6 lg:col-start-7">
                <Kicker index="03" label={garden.eyebrow} />
                <h2 id="garden-heading" data-reveal className={`${H2} mt-7`}>
                  <Split heading={garden.heading} />
                </h2>
                {garden.paragraphs.map((p, i) => (
                  <p key={i} data-reveal className={`${LEAD} ${i ? "mt-5" : "mt-8"} text-ink/70`}>
                    {p}
                  </p>
                ))}
                <div data-reveal className="mt-8">
                  <TextLink cta={garden.cta} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 04–07 — Featured projects, with their jump links docked above */}
        <div className="relative bg-ink">
          <JumpNav label={jumpLabel} items={featured.map((p) => ({ id: p.id, label: p.short }))} />

          {featured.map((p, i) => {
            const dark = i % 2 === 0;
            const tone = dark ? "dark" : "light";
            return (
              <section
                key={p.id}
                id={p.id}
                aria-labelledby={`${p.id}-heading`}
                className={`scroll-mt-18 md:scroll-mt-32 ${dark ? "bg-ink text-white" : "bg-linen text-ink"}`}
              >
                <div className={`${SHELL} py-24 lg:py-32`}>
                  <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
                    <div className="lg:col-span-5">
                      <Kicker index={pad(i + 3)} label={p.eyebrow} tone={tone} />
                      <h2
                        id={`${p.id}-heading`}
                        data-reveal
                        className="mt-8 font-display text-[clamp(2rem,4.2vw,3.5rem)] leading-[1.04] text-balance"
                      >
                        <Topic text={p.topic} dark={dark} />{" "}
                        <span className="block">{p.headline}</span>
                      </h2>
                    </div>
                    <div className="lg:col-span-6 lg:col-start-7 lg:pt-14">
                      {p.paragraphs.map((para, j) => (
                        <p
                          key={j}
                          data-reveal
                          className={`${LEAD} ${j ? "mt-5" : ""} ${dark ? "text-white/70" : "text-ink/70"}`}
                        >
                          {para}
                        </p>
                      ))}
                      <div data-reveal className="mt-8">
                        <TextLink cta={p.cta} tone={tone} />
                      </div>
                    </div>
                  </div>

                  <div data-reveal className="mt-14 lg:mt-20">
                    <ProjectGallery topic={p.topic} photos={p.photos} portrait={p.portrait} onLight={!dark} />
                  </div>

                  {p.detail ? (
                    <div className="mt-20 grid items-center gap-10 lg:mt-28 lg:grid-cols-12 lg:gap-16">
                      <div className="lg:col-span-5 lg:col-start-2">
                        <p
                          data-reveal
                          className={`flex items-center gap-3 font-sans text-[0.6875rem] tracking-[0.24em] uppercase ${
                            dark ? "text-white/60" : "text-ink/55"
                          }`}
                        >
                          <span aria-hidden className="inline-block size-[0.4rem] bg-sacred" />
                          {p.detail.eyebrow}
                        </p>
                        <h3 data-reveal className="mt-6 font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.08]">
                          {p.detail.title}
                        </h3>
                        <p data-reveal className={`${LEAD} mt-5 ${dark ? "text-white/70" : "text-ink/70"}`}>
                          {p.detail.body}
                        </p>
                      </div>
                      <FilmPlayer
                        film={p.detail.film}
                        className="mx-auto w-full max-w-[22rem] lg:col-span-4 lg:col-start-8 lg:max-w-none"
                      />
                    </div>
                  ) : null}
                </div>
              </section>
            );
          })}
        </div>

        {/* 08 — Walkthrough films */}
        <section id="project-walkthroughs" aria-labelledby="films-heading" className="scroll-mt-20 bg-ink text-white">
          <div className={`${SHELL} ${PAD}`}>
            <Kicker index="08" label={films.eyebrow} tone="dark" />
            <h2 id="films-heading" data-reveal className={`${H2} mt-7`}>
              {films.heading}
            </h2>

            <div className="mt-14 border-t border-white/10 lg:mt-20">
              {films.items.map((f) => {
                const portrait = f.film.poster.height > f.film.poster.width;
                return (
                  <article
                    key={f.id}
                    aria-labelledby={`${f.id}-title`}
                    className="grid items-center gap-10 border-b border-white/10 py-14 lg:grid-cols-12 lg:gap-16 lg:py-20"
                  >
                    <FilmPlayer
                      film={f.film}
                      meta={films.meta}
                      className={
                        portrait
                          ? "mx-auto w-full max-w-[22rem] lg:col-span-4 lg:col-start-2 lg:max-w-none"
                          : "lg:col-span-7"
                      }
                    />
                    <div className={portrait ? "lg:col-span-5 lg:col-start-7" : "lg:col-span-5"}>
                      <p
                        data-reveal
                        className="flex items-center gap-3 font-sans text-[0.6875rem] tracking-[0.24em] text-white/60 uppercase"
                      >
                        <span aria-hidden className="inline-block size-[0.4rem] bg-sacred" />
                        {f.eyebrow}
                      </p>
                      <h3
                        id={`${f.id}-title`}
                        data-reveal
                        className="mt-6 font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.08] text-balance"
                      >
                        {f.title}
                      </h3>
                      <p data-reveal className={`${LEAD} mt-5 text-white/70`}>
                        {f.body}
                      </p>
                      <p data-reveal className="mt-5 border-l border-sacred pl-4 font-sans text-sm text-white/55">
                        {f.note}
                      </p>
                      {f.cta ? (
                        <div data-reveal className="mt-7">
                          <TextLink cta={f.cta} tone="dark" />
                        </div>
                      ) : null}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Case studies */}
        <section aria-label="Case studies" className="bg-paper text-ink">
          <div className={`${SHELL} ${PAD}`}>
            <div className="grid gap-14 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
              {caseStudies.map((c) => (
                <article key={c.title} className="group flex flex-col">
                  <InView className="overflow-hidden bg-[#131211] outline outline-1 -outline-offset-1 outline-transparent transition-[outline-color] duration-500 group-hover:outline-sacred/60">
                    <figure
                      role="img"
                      aria-label={c.drawingLabel}
                      className="m-0 transition-[scale] duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]"
                    >
                      <Drawing id={c.drawing} />
                    </figure>
                  </InView>
                  <h2 data-reveal className="mt-8 font-display text-[clamp(1.625rem,2.4vw,2.125rem)] leading-[1.1] text-balance">
                    {c.title}
                  </h2>
                  <p data-reveal className="mt-4 font-sans text-base leading-relaxed text-pretty text-ink/70">
                    {c.body}
                  </p>
                  <div data-reveal className="mt-auto pt-6">
                    <TextLink cta={c.cta} context={c.title} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 09 — Approach */}
        <section aria-labelledby="approach-heading" className="bg-linen text-ink">
          <div className={`${SHELL} ${PAD}`}>
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <Kicker index="09" label={approach.eyebrow} />
                <h2 id="approach-heading" data-reveal className={`${H2} mt-7`}>
                  <Split heading={approach.heading} />
                </h2>
              </div>
              <div className="lg:col-span-6 lg:col-start-7 lg:pt-14">
                {approach.paragraphs.map((p, i) => (
                  <p key={i} data-reveal className={`${LEAD} ${i ? "mt-5" : ""} text-ink/70`}>
                    {p}
                  </p>
                ))}
                <div data-reveal className="mt-8">
                  <TextLink cta={approach.cta} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 10 — Closing */}
        <section aria-labelledby="closing-heading" className="relative isolate overflow-hidden bg-ink text-white">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(50rem_30rem_at_10%_0%,rgb(227_50_43/0.12),transparent_70%)]"
          />
          <div className={`${SHELL} pt-24 pb-24 lg:pt-36 lg:pb-32`}>
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-7">
                <Kicker index="10" label={closing.eyebrow} tone="dark" />
                <h2
                  id="closing-heading"
                  data-reveal
                  className="mt-8 font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[1.02] text-balance"
                >
                  <Split heading={closing.heading} tone="dark" accent />
                </h2>
              </div>
              <div className="lg:col-span-5 lg:pt-20">
                <p data-reveal className="font-sans text-lg leading-relaxed text-pretty text-white/70">
                  {closing.body}
                </p>
                <div data-reveal className="mt-9">
                  <a
                    href={closing.cta.href}
                    className="group/cta inline-flex h-13 items-center gap-3 bg-sacred px-6 font-sans text-sm font-medium text-white transition-colors duration-300 hover:bg-ember"
                  >
                    {closing.cta.label}
                    <ArrowUpRight className="size-3.5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SacredFooter />
    </>
  );
}
