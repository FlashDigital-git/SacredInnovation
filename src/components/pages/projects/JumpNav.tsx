"use client";

import { useEffect, useState } from "react";

type Item = { id: string; label: string };

/**
 * "Explore the details": jump links to the four featured projects. From md
 * up the bar stays docked under the site's navigation while those projects
 * scroll past, and the one being read is marked (aria-current plus a red
 * rule drawn under it). On phones it is a plain block of links in the flow.
 */
export default function JumpNav({ label, items }: { label: string; items: readonly Item[] }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter((el): el is HTMLElement => !!el);
    if (!els.length || typeof IntersectionObserver === "undefined") return;
    const visible = new Map<string, boolean>();
    // A project counts as "being read" while it crosses the band from 35% to
    // 45% down the screen; above the first or below the last, none is.
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => visible.set(e.target.id, e.isIntersecting));
        const hit = items.find((i) => visible.get(i.id));
        setActive(hit ? hit.id : null);
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  return (
    <nav
      aria-label="Featured project collection"
      className="z-40 border-y border-white/10 bg-ink/90 text-white backdrop-blur-md md:sticky md:top-18"
    >
      <div className="mx-auto flex w-full max-w-[90rem] flex-col gap-3 px-6 py-4 sm:px-10 md:flex-row md:items-center md:gap-10 md:py-0 lg:px-14">
        <p className="shrink-0 font-sans text-[0.6875rem] tracking-[0.24em] text-white/55 uppercase">
          <span aria-hidden className="mr-3 inline-block size-[0.4rem] translate-y-[-0.1rem] bg-sacred" />
          {label}
        </p>
        <ul className="grid grid-cols-2 gap-x-6 md:flex md:gap-8">
          {items.map((item) => {
            const on = active === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={on ? "location" : undefined}
                  className={[
                    "group/j relative flex min-h-11 items-center font-sans text-sm whitespace-nowrap transition-colors duration-300 md:h-14",
                    on ? "text-white" : "text-white/60 hover:text-white",
                  ].join(" ")}
                >
                  {item.label}
                  <span
                    aria-hidden
                    className={[
                      "absolute inset-x-0 bottom-2 h-px origin-left bg-sacred transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:bottom-0",
                      on ? "scale-x-100" : "scale-x-0 group-hover/j:scale-x-100",
                    ].join(" ")}
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
