"use client";

import Image from "next/image";
import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import type { GalleryPhoto, Phase } from "@/content/projects";
import { ArrowUpRight } from "./parts";

const PHASES: readonly Phase[] = ["before", "progress", "after"];
const PHASE_LABEL: Record<Phase, string> = { before: "Before", progress: "In progress", after: "After" };
type Filter = "all" | Phase;

const STAGE_SIZES = "(min-width: 1440px) 1300px, (min-width: 1024px) 90vw, 100vw";

type Props = {
  /** The project's name, for the toolbar and the group's accessible name. */
  topic: string;
  photos: readonly GalleryPhoto[];
  /** Mostly portrait photographs: a taller stage on phones. */
  portrait?: boolean;
  /** Sitting on a light section (the viewer itself is always dark). */
  onLight?: boolean;
};

function ChevronIcon({ dir, className = "size-4" }: { dir: "left" | "right"; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" aria-hidden className={className}>
      {dir === "left" ? <path d="M20 12H5M11 6l-6 6 6 6" /> : <path d="M4 12h15M13 6l6 6-6 6" />}
    </svg>
  );
}

/**
 * One photograph on the stage: a soft, blurred wash of the same photo
 * filling the frame behind it (a 96px source, so it costs next to nothing),
 * and the photo itself contained, never cropped. While `ready` is false the
 * layer waits at opacity 0, then fades in as it settles from a 2.5% zoom
 * (.pg-layer in projects.css) — a crossfade, not a slide.
 */
function Layer({
  photo,
  ready,
  sizes,
  onLoad,
}: {
  photo: GalleryPhoto;
  ready: boolean;
  sizes: string;
  onLoad?: () => void;
}) {
  return (
    <div className="pg-layer absolute inset-0" data-ready={ready ? "true" : "false"}>
      <div aria-hidden className="absolute inset-0 overflow-hidden">
        <Image src={photo.src} alt="" fill sizes="96px" className="scale-125 object-cover opacity-35 blur-2xl" />
      </div>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        onLoad={onLoad}
        className="pg-photo object-contain"
      />
    </div>
  );
}

/**
 * A project's photographs, as on the old portfolio page: a toolbar with the
 * project's name and its phase filters (only the phases it has), a stage,
 * a caption with the phase, title and count, previous/next, a filmstrip, and
 * a full-screen view.
 *
 * Accessibility: the filmstrip is a tab list (arrow keys, Home and End move
 * between photos; only the selected one is in the tab order) controlling
 * the stage as its tab panel; filters are toggle buttons; the caption is a
 * polite live region; the larger view is a native modal <dialog>, so focus
 * is trapped while it is open and returns to its trigger on Escape.
 */
export default function ProjectGallery({ topic, photos, portrait = false, onLight = false }: Props) {
  const uid = useId().replace(/:/g, "");
  const filters = useMemo<Filter[]>(
    () => ["all", ...PHASES.filter((p) => photos.some((ph) => ph.phase === p))],
    [photos],
  );
  const [filter, setFilter] = useState<Filter>("all");
  const [pos, setPos] = useState(0);
  // Animate the filmstrip only after the visitor changes the filter.
  const [refiltered, setRefiltered] = useState(false);

  const items = useMemo(
    () => (filter === "all" ? photos : photos.filter((p) => p.phase === filter)),
    [filter, photos],
  );
  const index = Math.min(pos, items.length - 1);
  const current = items[index];

  // Crossfade bookkeeping. `settled` is the photo fully on show; `ready` the
  // last one that finished loading. The caption and count follow `current`
  // at once — only the pictures wait for their pixels.
  const [settled, setSettled] = useState(photos[0].src);
  const [ready, setReady] = useState(photos[0].src);
  const showing = ready === current.src || settled === current.src;

  useEffect(() => {
    if (!showing || settled === current.src) return;
    const t = window.setTimeout(() => setSettled(current.src), 800);
    return () => window.clearTimeout(t);
  }, [showing, settled, current.src]);

  const base = settled !== current.src ? photos.find((p) => p.src === settled) : undefined;

  const step = (d: number) => setPos((p) => (Math.min(p, items.length - 1) + d + items.length) % items.length);

  // Filmstrip: roving focus.
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const onTabKey = (e: KeyboardEvent<HTMLDivElement>) => {
    let next = index;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (index + 1) % items.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (index - 1 + items.length) % items.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = items.length - 1;
    else return;
    e.preventDefault();
    setPos(next);
    tabRefs.current[next]?.focus();
  };

  // Full-screen view.
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [open, setOpen] = useState(false);
  const [bigReady, setBigReady] = useState<string | null>(null);
  const openDialog = () => {
    dialogRef.current?.showModal();
    setOpen(true);
  };
  const closeDialog = () => dialogRef.current?.close();

  const label = `${topic} / The transformation`;
  const multi = items.length > 1;
  const stageAspect = portrait ? "aspect-[4/5] sm:aspect-[4/3] lg:aspect-[16/10]" : "aspect-[4/3] lg:aspect-[16/10]";
  const panelId = `${uid}-panel`;

  return (
    <div
      role="group"
      aria-label={`${topic} project photographs`}
      className={[
        "relative text-white",
        onLight ? "bg-ink" : "border border-white/10 bg-ink-800",
      ].join(" ")}
    >
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-4 sm:px-6">
        <span className="font-sans text-[0.6875rem] tracking-[0.22em] text-white/60 uppercase">{label}</span>
        {filters.length > 1 ? (
          <div role="group" aria-label="Filter photographs" className="flex flex-wrap gap-1.5">
            {filters.map((f) => {
              const on = f === filter;
              return (
                <button
                  key={f}
                  type="button"
                  aria-pressed={on}
                  onClick={() => {
                    if (on) return;
                    setFilter(f);
                    setPos(0);
                    setRefiltered(true);
                  }}
                  className={[
                    "inline-flex h-11 cursor-pointer items-center border px-4 font-sans text-[0.8125rem] transition-colors duration-300",
                    on
                      ? "border-white bg-white text-ink"
                      : "border-white/15 text-white/70 hover:border-white/45 hover:text-white",
                  ].join(" ")}
                >
                  {f === "all" ? "All" : PHASE_LABEL[f]}
                </button>
              );
            })}
          </div>
        ) : null}
      </div>

      {/* Stage */}
      <div
        id={panelId}
        role="tabpanel"
        aria-labelledby={`${uid}-tab-${index}`}
        className={`relative isolate max-h-[76svh] w-full overflow-hidden bg-ink ${stageAspect}`}
      >
        {base ? <Layer photo={base} ready sizes={STAGE_SIZES} /> : null}
        <Layer
          key={current.src}
          photo={current}
          ready={showing}
          sizes={STAGE_SIZES}
          onLoad={() => setReady(current.src)}
        />
        <button
          type="button"
          onClick={openDialog}
          aria-label="Enlarge selected photograph"
          className="group/vl absolute inset-0 z-10 flex cursor-zoom-in items-end justify-end p-3 sm:p-4"
        >
          <span className="inline-flex h-10 items-center gap-2 border border-white/15 bg-ink/70 px-3.5 font-sans text-xs text-white/85 backdrop-blur-sm transition-colors duration-300 group-hover/vl:border-white/40 group-hover/vl:text-white">
            View larger
            <ArrowUpRight className="size-3 text-sacred transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/vl:translate-x-0.5 group-hover/vl:-translate-y-0.5" />
          </span>
        </button>
      </div>

      {/* Caption */}
      <div className="flex items-center justify-between gap-4 border-t border-white/10 px-4 py-3 sm:px-6">
        <div aria-live="polite" aria-atomic="true" className="flex min-w-0 flex-wrap items-baseline gap-x-4 gap-y-1">
          <span className="inline-flex items-center gap-2 font-sans text-[0.6875rem] tracking-[0.22em] text-white/80 uppercase">
            <span aria-hidden className="size-1.5 bg-sacred" />
            {PHASE_LABEL[current.phase]}
          </span>
          <strong className="font-display text-lg leading-snug font-normal text-white sm:text-xl">{current.title}</strong>
          <span className="font-sans text-xs text-white/50 tabular-nums">
            {index + 1} / {items.length}
          </span>
        </div>
        <div className="flex shrink-0 gap-1.5">
          <button
            type="button"
            aria-label="Previous photograph"
            disabled={!multi}
            onClick={() => step(-1)}
            className="inline-flex size-11 cursor-pointer items-center justify-center border border-white/15 text-white/80 transition-colors duration-300 hover:border-white/45 hover:text-white disabled:cursor-default disabled:opacity-30 disabled:hover:border-white/15"
          >
            <ChevronIcon dir="left" />
          </button>
          <button
            type="button"
            aria-label="Next photograph"
            disabled={!multi}
            onClick={() => step(1)}
            className="inline-flex size-11 cursor-pointer items-center justify-center border border-white/15 text-white/80 transition-colors duration-300 hover:border-white/45 hover:text-white disabled:cursor-default disabled:opacity-30 disabled:hover:border-white/15"
          >
            <ChevronIcon dir="right" />
          </button>
        </div>
      </div>

      {/* Filmstrip */}
      <div
        role="tablist"
        aria-label="Select a photograph"
        onKeyDown={onTabKey}
        className="flex flex-wrap gap-2 border-t border-white/10 px-4 py-4 sm:gap-3 sm:px-6"
      >
        {items.map((p, i) => {
          const on = i === index;
          return (
            <button
              key={`${filter}-${p.src}`}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              id={`${uid}-tab-${i}`}
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls={panelId}
              aria-label={`${PHASE_LABEL[p.phase]}: ${p.title}`}
              tabIndex={on ? 0 : -1}
              onClick={() => setPos(i)}
              data-animate={refiltered ? "true" : undefined}
              style={{ "--i": i } as CSSProperties}
              className="pg-thumb group/th w-[calc(25%-0.375rem)] max-w-32 min-w-[4.5rem] cursor-pointer text-left sm:w-28"
            >
              <span
                className={[
                  "relative block aspect-[4/3] overflow-hidden bg-ink outline outline-1 -outline-offset-1 transition-[outline-color,opacity] duration-300",
                  on ? "opacity-100 outline-white" : "opacity-55 outline-transparent group-hover/th:opacity-90",
                ].join(" ")}
              >
                <Image src={p.src} alt="" fill sizes="128px" className="object-cover" />
              </span>
              <span
                className={`mt-2 block font-sans text-[0.625rem] tracking-[0.2em] uppercase transition-colors duration-300 ${
                  on ? "text-white" : "text-white/55"
                }`}
              >
                {PHASE_LABEL[p.phase]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Full-screen view */}
      <dialog
        ref={dialogRef}
        aria-label="Enlarged project photograph"
        onClose={() => setOpen(false)}
        onKeyDown={(e) => {
          if (!multi) return;
          if (e.key === "ArrowRight") {
            e.preventDefault();
            step(1);
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            step(-1);
          }
        }}
        className="pg-dialog fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none border-0 bg-transparent p-0 text-white"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-8 sm:py-4">
            <p className="min-w-0 font-sans text-sm text-white/80">
              <span className="mr-2 text-[0.6875rem] tracking-[0.22em] text-white uppercase">{PHASE_LABEL[current.phase]}</span>
              <span className="text-white/35" aria-hidden>
                ·{" "}
              </span>
              {current.title}
              <span className="ml-3 text-xs text-white/45 tabular-nums">
                {index + 1} / {items.length}
              </span>
            </p>
            <button
              type="button"
              onClick={closeDialog}
              aria-label="Close enlarged photograph"
              className="inline-flex h-11 shrink-0 cursor-pointer items-center gap-2 border border-white/20 px-4 font-sans text-sm text-white transition-colors duration-300 hover:border-white/60"
            >
              Close <span aria-hidden>×</span>
            </button>
          </div>

          <div className="relative min-h-0 flex-1">
            {open ? (
              <div
                key={current.src}
                className="pg-big absolute inset-2 sm:inset-x-8 sm:inset-y-2"
                data-ready={bigReady === current.src ? "true" : "false"}
              >
                <Image
                  src={current.src}
                  alt={current.alt}
                  fill
                  sizes="100vw"
                  onLoad={() => setBigReady(current.src)}
                  className="object-contain"
                />
              </div>
            ) : null}
          </div>

          <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-8 sm:py-4">
            <button
              type="button"
              disabled={!multi}
              onClick={() => step(-1)}
              aria-label="Previous enlarged photograph"
              className="inline-flex h-11 cursor-pointer items-center gap-2 border border-white/20 px-4 font-sans text-sm transition-colors duration-300 hover:border-white/60 disabled:cursor-default disabled:opacity-30"
            >
              <ChevronIcon dir="left" /> <span className="hidden sm:inline">Previous</span>
            </button>
            <span className="hidden text-center font-sans text-xs text-white/45 md:block">
              Use ← → to explore · Esc to close
            </span>
            <button
              type="button"
              disabled={!multi}
              onClick={() => step(1)}
              aria-label="Next enlarged photograph"
              className="inline-flex h-11 cursor-pointer items-center gap-2 border border-white/20 px-4 font-sans text-sm transition-colors duration-300 hover:border-white/60 disabled:cursor-default disabled:opacity-30"
            >
              <span className="hidden sm:inline">Next</span> <ChevronIcon dir="right" />
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
