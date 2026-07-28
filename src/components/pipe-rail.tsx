"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

/**
 * Scroll rail: the page read as a single run of pipe, with a camera head
 * descending it.
 *
 * It is a progress indicator first and a section jump second. Each section is
 * a junction on the line, and the depth readout turns raw scroll position into
 * the unit this trade actually speaks in.
 */

/** Junctions on the line, in page order. */
const STOPS = [
  { id: "insurance", label: "Insurance" },
  { id: "services", label: "Services" },
  { id: "how-we-work", label: "How We Work" },
  { id: "documentation", label: "Documentation" },
  { id: "references", label: "References" },
  { id: "contact", label: "Contact" },
] as const;

/**
 * Matches `html { scroll-padding-top }` in globals.css. Measuring a stop from
 * where the sticky header leaves it means the fill reaches a marker at the
 * same moment clicking that marker would land — otherwise the two disagree by
 * the height of the header.
 */
const HEADER_OFFSET = 88;

/** Full run of the readout. Arbitrary, but in the range of a real lateral. */
const TOTAL_DEPTH_FT = 96;

export function PipeRail() {
  const rootRef = useRef<HTMLDivElement>(null);
  const readoutRef = useRef<HTMLSpanElement>(null);
  /** Stop positions as a fraction of total scroll. Mirrored in state for
   *  render; the ref is what the scroll loop reads, to stay off the render
   *  path entirely. */
  const stopFractionsRef = useRef<number[]>([]);
  const activeRef = useRef(-1);
  const [stopFractions, setStopFractions] = useState<number[]>([]);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    let frame = 0;

    const maxScroll = () =>
      document.documentElement.scrollHeight - window.innerHeight;

    const clamp = (value: number) => Math.min(Math.max(value, 0), 1);

    /** Layout reads happen here only — on mount and on resize, never per frame. */
    const measure = () => {
      const range = maxScroll();
      root.style.setProperty("--pipe-rail-h", `${root.clientHeight}px`);

      const next = STOPS.map(({ id }) => {
        const section = document.getElementById(id);
        if (!section || range <= 0) return 0;
        const top =
          section.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
        return clamp(top / range);
      });

      stopFractionsRef.current = next;
      setStopFractions(next);
    };

    const paint = () => {
      frame = 0;
      const range = maxScroll();
      const progress = range > 0 ? clamp(window.scrollY / range) : 0;

      root.style.setProperty("--pipe-progress", String(progress));
      if (readoutRef.current) {
        readoutRef.current.textContent = `${(progress * TOTAL_DEPTH_FT).toFixed(1)} FT`;
      }

      // The last stop the head has reached. Re-rendering only when the index
      // changes keeps this to a handful of renders per full-page scroll.
      const fractions = stopFractionsRef.current;
      let reached = -1;
      for (let i = 0; i < fractions.length; i += 1) {
        if (progress + 0.002 >= fractions[i]) reached = i;
      }
      if (reached !== activeRef.current) {
        activeRef.current = reached;
        setActive(reached);
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };

    const onResize = () => {
      measure();
      onScroll();
    };

    measure();
    paint();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      // Hidden below xl: at narrower desktop widths the page gutter is thinner
      // than the rail, so it would sit on top of the content it is measuring.
      className="pointer-events-none fixed top-1/2 right-3 z-30 hidden h-[60vh] max-h-[560px] min-h-[360px] w-12 -translate-y-1/2 xl:block 2xl:right-8"
      style={
        { "--pipe-progress": 0, "--pipe-rail-h": "0px" } as CSSProperties
      }
    >
      {/* Casing: hairline walls, paper bore, oxide fill. */}
      <div
        aria-hidden="true"
        className="absolute top-0 bottom-0 left-1/2 w-2 -translate-x-1/2 overflow-hidden rounded-full border border-ink-900/25 bg-paper"
      >
        <div
          className="h-full w-full origin-top bg-oxide-600"
          style={{ transform: "scaleY(var(--pipe-progress))" }}
        />
      </div>

      <nav aria-label="Page sections" className="absolute inset-0">
        <ul>
          {STOPS.map((stop, index) => (
            <li
              key={stop.id}
              className="absolute inset-x-0 -translate-y-1/2"
              style={{ top: `${(stopFractions[index] ?? 0) * 100}%` }}
            >
              <Link
                href={`/#${stop.id}`}
                aria-current={active === index ? "true" : undefined}
                className="group pointer-events-auto flex h-5 items-center justify-center"
              >
                {/* Kept in the accessibility tree at all times — this is the
                    link's only name — but out of the way until hovered, since
                    it reaches over the page content to be readable. */}
                <span className="spec-label pointer-events-none absolute right-full mr-2 rounded border border-ink-900/15 bg-paper px-2 py-1 text-[0.625rem] whitespace-nowrap text-ink-700 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  {stop.label}
                </span>
                <span
                  aria-hidden="true"
                  className={`transition-colors ${
                    active === index
                      ? "h-0.5 w-5 bg-oxide-700"
                      : "h-px w-4 bg-ink-900/40"
                  }`}
                />
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Camera head. Rides the top of the fill; `--pipe-rail-h` is what lets
          this be a transform rather than a per-frame `top` write. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -mt-[7px] h-3.5"
        style={{
          transform:
            "translateY(calc(var(--pipe-progress) * var(--pipe-rail-h)))",
        }}
      >
        <span className="pipe-head-ring absolute top-1/2 left-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-oxide-600" />
        <span className="absolute top-1/2 left-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-oxide-700 bg-oxide-600" />
        <span
          ref={readoutRef}
          // Two things are load-bearing here. `leading-none`: in a vertical
          // writing mode the line height becomes the block's width, and
          // spec-label's leading is wide enough to push the readout off the
          // edge of the viewport. The paper backing: the rail crosses the dark
          // documentation band, where ink-coloured text on ink is unreadable —
          // over the paper sections the fill is the same colour as the page and
          // disappears.
          className="spec-label absolute top-1/2 right-[calc(50%+0.75rem)] -translate-y-1/2 rounded-sm bg-paper/90 px-1 py-1.5 text-[0.625rem] leading-none whitespace-nowrap text-ink-600 [writing-mode:vertical-rl]"
        >
          0.0 FT
        </span>
      </div>
    </div>
  );
}
