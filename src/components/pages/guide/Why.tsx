import { splitLabel } from "@/lib/page-copy";
import InView from "../InView";
import { SHELL } from "../primitives";
import { partition, type Block, type GuideSection } from "./content";
import { d, Heading, Marker, Rich, Shell, type Bg, type Copy } from "./parts";
import TiltCard from "./TiltCard";

/** Bento spans for up to six cards at lg (six columns). */
const SPANS = ["lg:col-span-3", "lg:col-span-3", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-6"];

type Card = { key: string; title: string; paragraphs: string[]; label: boolean };

/** The cards: the section's H3s with their copy, or its "Label: text" paragraphs. */
function cardsOf(blocks: readonly Block[]) {
  const { before, subs, after } = partition(blocks);
  if (subs.length) {
    const cards: Card[] = subs.map((s) => ({
      key: s.sub,
      title: s.sub,
      paragraphs: s.blocks.filter((b): b is { p: string } => "p" in b).map((b) => b.p),
      label: false,
    }));
    return { before, cards, after };
  }
  const at = blocks.findIndex((b) => "defs" in b);
  if (at < 0) return { before: [...blocks], cards: [] as Card[], after: [] as Block[] };
  const defs = (blocks[at] as { defs: string[] }).defs;
  return {
    before: blocks.slice(0, at),
    cards: defs.map((text) => ({ key: text, title: text, paragraphs: [], label: true }) as Card),
    after: blocks.slice(at + 1),
  };
}

/**
 * Reasons as a dark bento: the cards flip up into place from below like
 * panels being raised, one after another, and lean toward the pointer once
 * they are there. Copy after the cards closes the section beneath them.
 */
export default function Why({
  section,
  id,
  index,
  total,
  bg,
  copy,
}: {
  section: GuideSection;
  id: string;
  index: number;
  total: number;
  bg: Bg;
  copy: Copy;
}) {
  const { before, cards, after } = cardsOf(section.blocks);
  return (
    <Shell id={id} bg={bg}>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(56rem_32rem_at_100%_0%,rgb(227_50_43/0.14),transparent_70%)]" />
      <div className={`${SHELL} py-24 lg:py-36`}>
        <Marker index={index} total={total} bg={bg} />
        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Heading id={`${id}-heading`} text={section.heading} bg={bg} className="lg:col-span-7" />
          <div className="lg:col-span-5 lg:pt-3">
            {before.map((b, i) =>
              "p" in b ? (
                <InView key={i}>
                  <p className={`gd-curtain font-sans text-base leading-relaxed text-pretty text-white/70 sm:text-lg ${i ? "mt-5" : ""}`} style={d(160 + i * 120)}>
                    <Rich text={b.p} copy={copy} tone="dark" />
                  </p>
                </InView>
              ) : null,
            )}
          </div>
        </div>

        <div className="mt-16 grid gap-3 sm:grid-cols-2 lg:mt-20 lg:grid-cols-6 [perspective:1600px]">
          {cards.map((c, i) => {
            const label = c.label ? splitLabel(c.title) : null;
            return (
              <InView key={c.key} className={`${SPANS[i] ?? "lg:col-span-2"} ${i === cards.length - 1 && cards.length % 2 ? "sm:col-span-2 lg:col-span-2" : ""}`}>
                <div className="gd-flip h-full" style={d((i % 3) * 120)}>
                  <TiltCard className="flex h-full flex-col border border-white/10 bg-white/[0.035] p-8 transition-colors duration-500 hover:border-white/25 sm:p-10">
                    <span aria-hidden className="flex items-center justify-between">
                      <span className="font-sans text-[0.6875rem] tracking-[0.26em] text-white/45 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                      <span className="block size-2 bg-sacred transition-transform duration-500 group-hover:rotate-45" />
                    </span>
                    {label ? (
                      <p className="mt-12 font-sans text-base leading-relaxed text-pretty text-white/65">
                        <strong className="mb-4 block font-display text-[clamp(1.5rem,2.2vw,1.875rem)] leading-tight font-normal text-balance text-white">
                          {label.label}
                          <span className="text-sacred">:</span>
                        </strong>
                        <Rich text={label.rest} copy={copy} tone="dark" />
                      </p>
                    ) : (
                      <>
                        <h3 className="mt-12 font-display text-[clamp(1.5rem,2.2vw,1.875rem)] leading-tight text-balance text-white">{c.title}</h3>
                        {c.paragraphs.map((p, k) => (
                          <p key={k} className="mt-4 font-sans text-base leading-relaxed text-pretty text-white/65">
                            <Rich text={p} copy={copy} tone="dark" />
                          </p>
                        ))}
                      </>
                    )}
                  </TiltCard>
                </div>
              </InView>
            );
          })}
        </div>

        {after.map((b, i) =>
          "p" in b ? (
            <InView key={i} className="mt-12 max-w-[48rem] lg:mt-16">
              <p className="gd-slide flex gap-5 font-sans text-base leading-relaxed text-pretty text-white sm:text-lg" style={d(80)}>
                <span aria-hidden className="mt-3 block h-px w-10 shrink-0 bg-sacred" />
                <span>
                  <Rich text={b.p} copy={copy} tone="dark" />
                </span>
              </p>
            </InView>
          ) : null,
        )}
      </div>
    </Shell>
  );
}
