"use client";

import { useEffect, useRef, useState } from "react";
import type { Film } from "@/content/projects";

/**
 * A project walkthrough. Until it is played the frame shows the poster and
 * one large play button (nothing of the film is fetched: preload="none");
 * pressing it starts playback inside the same click, so sound is allowed,
 * and hands over to the browser's own controls for everything after.
 *
 * The frame keeps the film's aspect ratio from the first paint, and is
 * unveiled upward the first time it comes into view, like the photographs.
 */
export default function FilmPlayer({ film, meta, className = "" }: { film: Film; meta?: string; className?: string }) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [started, setStarted] = useState(false);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      const t = window.setTimeout(() => setSeen(true), 0);
      return () => window.clearTimeout(t);
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting || e.boundingClientRect.bottom < 0)) {
          setSeen(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const play = () => {
    setStarted(true);
    videoRef.current?.play()?.catch(() => {
      /* Blocked or failed: the native controls are showing now, so the
         visitor can start it from there. */
    });
  };

  // The play button is gone once playing: hand focus to the film itself,
  // whose native controls are now on (it is only focusable with them).
  useEffect(() => {
    if (started) videoRef.current?.focus();
  }, [started]);

  return (
    <div className={className}>
      <div
        ref={frameRef}
        data-inview={seen ? "true" : "false"}
        className="pj-unveil relative overflow-hidden"
        style={{ aspectRatio: `${film.poster.width} / ${film.poster.height}` }}
      >
        <div className="pj-mask absolute inset-0 overflow-hidden bg-ink-700">
          <video
            ref={videoRef}
            controls={started}
            playsInline
            preload="none"
            poster={film.poster.src}
            aria-label={film.label}
            className="pj-unveil-img absolute inset-0 size-full bg-ink object-cover"
          >
            <source src={film.src} type="video/mp4" />
            {film.fallback ?? <a href={film.src}>Watch the project walkthrough</a>}
          </video>
        </div>

        {!started ? (
          <button
            type="button"
            onClick={play}
            aria-label={`Play: ${film.label}`}
            className="group/play absolute inset-0 z-10 flex cursor-pointer items-center justify-center bg-[linear-gradient(to_top,rgb(11_11_11/0.45),transparent_55%)]"
          >
            <span className="relative flex size-[4.5rem] items-center justify-center rounded-full border border-white/40 bg-ink/45 text-white backdrop-blur-md transition-[background-color,border-color,scale] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/play:scale-[1.04] group-hover/play:border-sacred group-hover/play:bg-sacred group-focus-visible/play:border-sacred">
              <svg viewBox="0 0 24 24" aria-hidden className="ml-1 size-6 fill-current">
                <path d="M7 4.5v15l12.5-7.5z" />
              </svg>
            </span>
          </button>
        ) : null}
      </div>

      {meta || film.duration ? (
        <div className="mt-3 flex items-center justify-between gap-4 font-sans text-[0.6875rem] tracking-[0.2em] text-white/50 uppercase">
          <span>{meta}</span>
          {film.duration ? <span className="tabular-nums tracking-[0.12em]">{film.duration}</span> : null}
        </div>
      ) : null}
    </div>
  );
}
