import { Fragment } from "react";
import InView from "../InView";
import { photos as library } from "../photos";
import { SHELL } from "../primitives";
import type { Block, GuideSection } from "./content";
import { body, d, Heading, Marker, Rich, Shell, type Bg, type Copy } from "./parts";
import ReadingFocus from "./ReadingFocus";
import ZoomImage from "./ZoomImage";

/** Sentences of a paragraph, split after . ? or ! followed by a space; joined with spaces they are the paragraph. */
const sentences = (text: string) => text.split(/(?<=[.?!])\s+(?=[A-Z"(])/);

type ListBlock = { intro?: string; list: string[] };

/** The blocks a prose section renders: its paragraphs and bulleted lists, in document order. */
const proseBlocks = (blocks: readonly Block[]) =>
  blocks.filter((b): b is { p: string } | ListBlock => "p" in b || "list" in b);

/**
 * A bulleted list with the line that introduces it: the items are ruled
 * rows (two columns from 640px) that slide in one after another.
 */
function List({ block, bg }: { block: ListBlock; bg: Bg }) {
  return (
    <InView as="div" rootMargin="0px 0px -10% 0px">
      {block.intro ? (
        <p className="gd-wipe font-sans text-base font-medium leading-relaxed text-pretty text-ink sm:text-lg" style={d(80)}>
          {block.intro}
        </p>
      ) : null}
      <ul className={`grid gap-x-8 border-t border-ink/12 sm:grid-cols-2 ${block.intro ? "mt-5" : ""}`}>
        {block.list.map((item, i) => (
          <li key={item} className="gd-slide flex items-start gap-3.5 border-b border-ink/12 py-3.5" style={d(160 + i * 70)}>
            <span aria-hidden className="mt-[0.5rem] block size-1.5 shrink-0 bg-sacred" />
            <span className={`font-sans text-[0.9375rem] leading-snug sm:text-base ${bg === "ink" ? "text-white" : "text-ink"}`}>{item}</span>
          </li>
        ))}
      </ul>
    </InView>
  );
}

/**
 * Paragraphs (and any bulleted list among them) under a heading, in one of
 * two settings so neighbouring prose sections never look alike:
 *
 *  - with a photo: the photo sits beside the copy (sticky from 1024px) and
 *    pulls back from a close crop over the section, the paragraphs wiping
 *    in from the left; `flip` puts the photo on the right;
 *  - without: the first paragraph is set large and read sentence by
 *    sentence as it passes (the others recede), the rest in two columns
 *    (one column when there is a list among them, so it never splits).
 */
export default function Prose({
  section,
  id,
  index,
  total,
  bg,
  copy,
  flip = false,
}: {
  section: GuideSection;
  id: string;
  index: number;
  total: number;
  bg: Bg;
  copy: Copy;
  flip?: boolean;
}) {
  const blocks = proseBlocks(section.blocks);
  const photo = section._images?.[0] ? library[section._images[0]] : null;

  if (!photo) {
    const [first, ...rest] = blocks;
    const lead = first && "p" in first ? first.p : null;
    const others = lead === null ? blocks : rest;
    const hasList = others.some((b) => "list" in b);
    return (
      <Shell id={id} bg={bg}>
        <div className={`${SHELL} py-24 lg:py-36`}>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <Marker index={index} total={total} bg={bg} />
                <Heading id={`${id}-heading`} text={section.heading} bg={bg} className="mt-8" size="text-[clamp(2rem,3.4vw,2.875rem)]" />
              </div>
            </div>
            <div className="lg:col-span-8">
              {lead !== null ? (
                <ReadingFocus className="font-display text-[clamp(1.5rem,2.5vw,2.25rem)] leading-[1.3] text-pretty text-ink">
                  {sentences(lead).map((s, i, all) => (
                    <Fragment key={i}>
                      <span className="gd-sentence">
                        <Rich text={s} copy={copy} />
                      </span>
                      {i < all.length - 1 ? " " : null}
                    </Fragment>
                  ))}
                </ReadingFocus>
              ) : null}
              {others.length && hasList ? (
                <div className="mt-12 border-t border-ink/12 pt-10">
                  {others.map((b, i) =>
                    "list" in b ? (
                      <div key={i} className={i ? "mt-10" : ""}>
                        <List block={b} bg={bg} />
                      </div>
                    ) : (
                      <InView key={i} className={i ? "mt-8" : ""}>
                        <p className={`gd-wipe max-w-[48rem] font-sans text-base leading-relaxed text-pretty sm:text-lg ${body(bg)}`} style={d(100)}>
                          <Rich text={b.p} copy={copy} />
                        </p>
                      </InView>
                    ),
                  )}
                </div>
              ) : others.length ? (
                <InView className="mt-12 gap-10 border-t border-ink/12 pt-10 lg:columns-2">
                  {others.map((b, i) =>
                    "p" in b ? (
                      <p key={i} className={`gd-wipe font-sans text-base leading-relaxed text-pretty sm:text-lg ${body(bg)} ${i ? "mt-6" : ""}`} style={d(100 + i * 140)}>
                        <Rich text={b.p} copy={copy} />
                      </p>
                    ) : null,
                  )}
                </InView>
              ) : null}
            </div>
          </div>
        </div>
      </Shell>
    );
  }

  let paragraph = 0;
  return (
    <Shell id={id} bg={bg}>
      <div className={`${SHELL} py-24 lg:py-36`}>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className={flip ? "lg:order-2 lg:col-span-5 lg:col-start-8 lg:row-start-1" : "lg:col-span-5"}>
            <div className="lg:sticky lg:top-28">
              <ZoomImage photo={photo} sizes="(min-width: 1440px) 520px, (min-width: 1024px) 38vw, 92vw" className="aspect-[5/4] lg:aspect-[4/5]" />
            </div>
          </div>
          <div className={flip ? "lg:order-1 lg:col-span-6 lg:col-start-1 lg:row-start-1" : "lg:col-span-6 lg:col-start-7"}>
            <Marker index={index} total={total} bg={bg} />
            <Heading id={`${id}-heading`} text={section.heading} bg={bg} className="mt-8" size="text-[clamp(2rem,3.8vw,3.125rem)]" />
            {blocks.map((b, i) => {
              if ("list" in b) {
                return (
                  <div key={i} className="mt-10">
                    <List block={b} bg={bg} />
                  </div>
                );
              }
              const first = paragraph++ === 0;
              const afterList = i > 0 && "list" in blocks[i - 1];
              return (
                <InView key={i} className={first || afterList ? "mt-10" : "mt-6"}>
                  <p
                    className={`gd-wipe font-sans leading-relaxed text-pretty ${first ? "text-lg text-ink sm:text-xl" : `text-base sm:text-lg ${body(bg)}`}`}
                    style={d(120)}
                  >
                    <Rich text={b.p} copy={copy} />
                  </p>
                </InView>
              );
            })}
          </div>
        </div>
      </div>
    </Shell>
  );
}
