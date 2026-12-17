import raw from "@/content/home.json";
import Checklist from "../guide/Checklist";
import Closing from "../guide/Closing";
import { partition, sectionId, type Block, type ClosingBlock, type GuideSection, type ScopedRule } from "../guide/content";
import Faq from "../guide/Faq";
import { layout } from "../guide/GuidePage";
import Lead from "../guide/Lead";
import type { Bg, Copy } from "../guide/parts";
import Prose from "../guide/Prose";
import Stack from "../guide/Stack";
import Steps from "../guide/Steps";
import Why from "../guide/Why";
import { photos } from "../photos";
import type { PhotoKey } from "../service/content";

/*
 * The home page's copy, read from src/content/home.json. That file is the
 * client's PDF ("Reliable Home Builder worldwide"), word for word, checked
 * against it by scripts/verify-home.mjs; keys starting with "_" are
 * presentation (layout, photos, bold) and carry no copy.
 */
export type HomeCopy = {
  _lead: PhotoKey;
  _links: ScopedRule[];
  _emphasis: ScopedRule[];
  /** The document's own fields: its primary keyword, target audience, meta title and meta description. */
  meta: { keyword: string; audience: string; title: string; description: string };
  hero: { h1: string };
  /** The opening paragraphs after the H1. */
  lead: Block[];
  sections: GuideSection[];
  closing: { heading: string; blocks: ClosingBlock[] };
};

export const home = raw as unknown as HomeCopy;

/** The FAQ section's questions and answers, for the page's FAQPage structured data. */
export function homeFaq() {
  const section = home.sections.find((s) => s._kind === "faq");
  if (!section) return [];
  return partition(section.blocks).subs.map((s) => ({
    q: s.sub,
    a: s.blocks.map((b) => ("p" in b ? b.p : "")).join(" "),
  }));
}

type Props = { section: GuideSection; id: string; index: number; total: number; bg: Bg; copy: Copy; flip: boolean };

/**
 * Only the section kinds that render every block the document gives them
 * (paragraphs, lists, "Label: text" lines, sub-headings) are used here.
 */
function Section({ section, id, index, total, bg, copy, flip }: Props) {
  const common = { section, id, index, total, bg, copy };
  switch (section._kind) {
    case "checklist":
      return <Checklist {...common} />;
    case "stack":
      return <Stack {...common} />;
    case "prose":
      return <Prose {...common} flip={flip} />;
    case "why":
      return <Why {...common} />;
    case "steps":
      return <Steps {...common} />;
    case "faq":
      return <Faq {...common} />;
    default:
      throw new Error(`Home page: section kind "${section._kind}" is not set up for the home page.`);
  }
}

/**
 * Everything on the home page below the hero (which carries the H1): the
 * opening paragraphs, each of the document's sections in its own order and
 * in the layout that suits its kind, and the closing band. No words but the
 * document's; section numbers are decorative and hidden from screen readers.
 */
export default function HomeContent() {
  const copy: Copy = { _links: home._links, _emphasis: home._emphasis };
  const sections = layout(home.sections);
  const closingId = sectionId(home.closing.heading);
  // 01 hero, 02 opening copy, then the sections, then the close.
  const total = sections.length + 3;

  return (
    <>
      <Lead blocks={home.lead} photo={photos[home._lead]} copy={copy} total={total} />

      {sections.map((s, i) => (
        <Section key={s.id} section={s.section} id={s.id} index={i + 3} total={total} bg={s.bg} copy={copy} flip={s.flip} />
      ))}

      <Closing heading={home.closing.heading} blocks={home.closing.blocks} id={closingId} index={total} total={total} copy={copy} />
    </>
  );
}
