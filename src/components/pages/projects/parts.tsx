import Link from "next/link";
import type { Cta, Heading } from "@/content/projects";

type Tone = "dark" | "light";

/**
 * Section marker for /projects: the site's red square and section number
 * (as on every other page), then the old portfolio's own eyebrow label.
 * The number is decorative; the label is part of the copy, so it is read.
 */
export function Kicker({
  index,
  label,
  tone = "light",
  className = "",
}: {
  index: string;
  label: string;
  tone?: Tone;
  className?: string;
}) {
  return (
    <p
      data-reveal
      className={[
        "flex flex-wrap items-center gap-x-3 gap-y-1 font-sans text-[0.6875rem] leading-relaxed tracking-[0.24em] uppercase",
        tone === "dark" ? "text-white/60" : "text-ink/55",
        className,
      ].join(" ")}
    >
      <span aria-hidden className="inline-block size-[0.4rem] shrink-0 bg-sacred" />
      <span aria-hidden className="tabular-nums">
        {index}
      </span>
      <span aria-hidden className={`h-px w-6 ${tone === "dark" ? "bg-white/25" : "bg-ink/20"}`} />
      <span>{label}</span>
    </p>
  );
}

/**
 * A two-line heading as the old page set it: the first line, a break, then
 * the second line in <em>. The emphasis is carried by tone, not a slanted
 * face (the display serif ships upright only).
 */
export function Split({ heading, tone = "light", accent = false }: { heading: Heading; tone?: Tone; accent?: boolean }) {
  const em = accent ? "text-sacred" : tone === "dark" ? "text-white/45" : "text-ink/50";
  return (
    <>
      {heading.lead}
      <br />
      <em className={`not-italic ${em}`}>{heading.tail}</em>
    </>
  );
}

/** The old page's "↗": an arrow pointing up and out. */
export function ArrowUpRight({ className = "size-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      aria-hidden
      className={className}
    >
      <path d="M5 11L11 5" />
      <path d="M6 5h5v5" />
    </svg>
  );
}

const linkTone: Record<Tone, { text: string; rule: string }> = {
  light: { text: "text-ink", rule: "bg-ink/20" },
  dark: { text: "text-white", rule: "bg-white/25" },
};

/**
 * The text link used across the page: label, a hairline rule that the brand
 * red draws across on hover or focus, and the arrow easing up and out.
 * Internal paths use client navigation; a partner site opens in a new tab.
 */
export function TextLink({
  cta,
  tone = "light",
  className = "",
  context,
}: {
  cta: Cta;
  tone?: Tone;
  className?: string;
  /** Read after the label, for links whose label repeats on the page. */
  context?: string;
}) {
  const t = linkTone[tone];
  const inner = (
    <>
      <span className="relative pb-1.5">
        {cta.label}
        <span aria-hidden className={`absolute inset-x-0 bottom-0 h-px ${t.rule}`} />
        <span
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-sacred transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/tl:scale-x-100 group-focus-visible/tl:scale-x-100"
        />
      </span>
      <ArrowUpRight className="size-3.5 shrink-0 -translate-y-px text-sacred transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/tl:translate-x-0.5 group-hover/tl:-translate-y-0.5" />
      {context ? <span className="sr-only">: {context}</span> : null}
      {cta.external ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </>
  );
  const cls = `group/tl inline-flex min-h-11 items-center gap-2 font-sans text-sm font-medium ${t.text} ${className}`;
  if (cta.href.startsWith("/")) {
    return (
      <Link href={cta.href} className={cls}>
        {inner}
      </Link>
    );
  }
  return (
    <a
      href={cta.href}
      className={cls}
      {...(cta.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {inner}
    </a>
  );
}
