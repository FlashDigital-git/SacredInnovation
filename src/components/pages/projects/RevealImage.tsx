"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Img } from "@/content/projects";

type Props = {
  image: Img;
  sizes: string;
  /** Frame sizing; defaults to the photograph's own aspect ratio. */
  className?: string;
  /** Delay before the unveil, in ms (to follow a heading). */
  delay?: number;
  /** Let the photo drift a few percent against the scroll inside its frame. */
  parallax?: boolean;
  /** Scale the photo slightly while a parent `.group` is hovered. */
  hoverZoom?: boolean;
  objectPosition?: string;
};

/**
 * A photograph that is unveiled the first time it comes into view: a mask
 * inside the frame opens upward from its bottom edge while the photo
 * settles from a slight zoom (.pj-unveil in projects.css). The observer
 * watches the outer frame, which is never clipped: an element clipped to
 * nothing never counts as intersecting. Optionally the photo then
 * drifts against the scroll for a little depth; the drifting layer is 12%
 * taller than the frame and moves at most ±5%, so no edge is ever exposed.
 *
 * Transforms and clip-path only, so the frame's box never changes. Without
 * JavaScript, or with reduced motion, the photo is simply there.
 */
export default function RevealImage({
  image,
  sizes,
  className,
  delay = 0,
  parallax = false,
  hoverZoom = false,
  objectPosition = "50% 50%",
}: Props) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const driftRef = useRef<HTMLDivElement | null>(null);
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
        // In view, or already scrolled past (deep link / restored scroll).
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

  useEffect(() => {
    const frame = frameRef.current;
    const layer = driftRef.current;
    if (!parallax || !frame || !layer) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        layer,
        { yPercent: -5 },
        {
          yPercent: 5,
          ease: "none",
          scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    });
    return () => ctx.revert();
  }, [parallax]);

  return (
    <div
      ref={frameRef}
      data-inview={seen ? "true" : "false"}
      className={`pj-unveil relative overflow-hidden ${className ?? ""}`}
      style={
        {
          "--d": `${delay}ms`,
          ...(className?.includes("aspect-") ? {} : { aspectRatio: `${image.width} / ${image.height}` }),
        } as CSSProperties
      }
    >
      <div className="pj-mask absolute inset-0 overflow-hidden bg-ink-700">
        <div
          ref={driftRef}
          className={parallax ? "absolute inset-x-0 -top-[6%] -bottom-[6%] will-change-transform" : "absolute inset-0"}
        >
          <div
            className={`absolute inset-0 ${
              hoverZoom ? "transition-[scale] duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]" : ""
            }`}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes={sizes}
              className="pj-unveil-img object-cover"
              style={{ objectPosition }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
