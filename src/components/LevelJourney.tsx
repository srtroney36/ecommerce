"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Check } from "lucide-react";
import type { Lang } from "@/data/content";
import { LEVELS, LEVEL_DIGITS, LEVEL_NUMBERS } from "@/data/features";

/** The five level sections, in order, and whether each sits on a dark background. */
const SECTIONS = [
  { id: "connected-workspace", dark: false },
  { id: "bulk-fulfillment", dark: false },
  { id: "sales-growth", dark: true },
  { id: "scale-web-ads", dark: false },
  { id: "agentic-operation", dark: false },
] as const;

const HEADER_H = 64; // sticky site header height
const BAR_TOP = HEADER_H + 12; // where the tracker floats
const DOT = 28; // dot diameter
const BLOB_PAD = 4; // how far the liquid blob extends past a dot
const PROBE = 0.45; // a level becomes active when its top crosses 45% of the viewport

/** Split text into user-perceived characters so Bangla conjuncts never break while typing. */
function splitGraphemes(text: string, lang: Lang): string[] {
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const seg = new Intl.Segmenter(lang === "bn" ? "bn" : "en", { granularity: "grapheme" });
    return Array.from(seg.segment(text), (x) => x.segment);
  }
  return Array.from(text);
}

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * One floating, sticky journey tracker for the 5 growth levels — driven by normal scrolling.
 * - Drips out from under the header like a water drop once Level 1 reaches the top, spreads
 *   into the pill, and gathers back up the same way before the next section.
 * - A lime "liquid" blob slides to the active level: the leading edge moves first and the
 *   trailing edge catches up, so it stretches and settles like a drop of water.
 * - The line between dots fills continuously with scroll (eased every frame).
 * - The stage name types in, then the text cursor sweeps back highlighting it; completed
 *   dots pop a check.
 * - Over the dark Level 3 the glass bar turns dark.
 */
export function LevelJourney({ lang, children }: { lang: Lang; children: ReactNode }) {
  const bn = lang === "bn";
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const blobRef = useRef<HTMLSpanElement | null>(null);
  const fillRef = useRef<HTMLSpanElement | null>(null);
  const dotRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const centers = useRef<number[]>([]);
  const activeRef = useRef(0);

  const [active, setActive] = useState(0);
  const [dark, setDark] = useState(false);
  /** hidden (never shown yet) → in (drips down & spreads) → out (gathers & rises back) */
  const [drip, setDrip] = useState<"hidden" | "in" | "out">("hidden");

  /* Stage-name micro animation: typing → select (cursor sweeps back, highlighting) → done */
  const stageText = LEVELS[lang][LEVEL_NUMBERS[active]].stage;
  const stageGraphemes = splitGraphemes(stageText, lang);
  const dripIn = drip === "in";
  const animKey = `${active}|${lang}`;
  const [run, setRun] = useState<{ key: string; typed: number; phase: "typing" | "select" | "done" }>({
    key: "",
    typed: 0,
    phase: "done",
  });
  const animating = dripIn && !prefersReducedMotion();
  // A new label starts empty until its timers run; with no animation it's shown whole
  const fresh = run.key !== animKey;
  const typed = !animating ? stageGraphemes.length : fresh ? 0 : run.typed;
  const typePhase = !animating ? "done" : fresh ? "typing" : run.phase;

  useEffect(() => {
    if (!dripIn || prefersReducedMotion()) return;
    const total = splitGraphemes(stageText, lang).length;
    const key = animKey;
    const timers: number[] = [];
    // Start once the bar has spread open, then type one letter at a time
    const startAt = 380;
    for (let k = 1; k <= total; k++) {
      timers.push(window.setTimeout(() => setRun({ key, typed: k, phase: "typing" }), startAt + k * 55));
    }
    const typedAt = startAt + total * 55;
    timers.push(window.setTimeout(() => setRun({ key, typed: total, phase: "select" }), typedAt + 260));
    timers.push(window.setTimeout(() => setRun({ key, typed: total, phase: "done" }), typedAt + 260 + 1100));
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      setRun((r) => (r.key === key ? { ...r, key: "" } : r)); // replay if this label returns
    };
  }, [stageText, lang, dripIn, animKey]);

  /* Place the blob around the active dot. Direction decides which edge leads. */
  const placeBlob = useCallback((index: number, from: number | null) => {
    const blob = blobRef.current;
    const track = trackRef.current;
    const c = centers.current[index];
    if (!blob || !track || c === undefined) return;

    const half = DOT / 2 + BLOB_PAD;
    const left = c - half;
    const right = track.offsetWidth - (c + half);

    if (from === null || prefersReducedMotion()) {
      blob.style.transition = "none";
    } else {
      const lead = "0.36s cubic-bezier(0.3, 0.9, 0.3, 1)";
      const trail = "0.62s cubic-bezier(0.7, 0, 0.2, 1) 0.06s";
      blob.style.transition =
        index > from ? `right ${lead}, left ${trail}` : `left ${lead}, right ${trail}`;
      // A soft squash-and-settle as the drop lands
      blob.animate(
        [
          { transform: "scaleY(1)" },
          { transform: "scaleY(0.78)", offset: 0.35 },
          { transform: "scaleY(1.06)", offset: 0.72 },
          { transform: "scaleY(1)" },
        ],
        { duration: 620, easing: "ease-out" }
      );
    }
    blob.style.left = `${left}px`;
    blob.style.right = `${right}px`;
  }, []);

  /* Measure dot centres (layout is fixed-width, so only on mount and resize). */
  useEffect(() => {
    const measure = () => {
      centers.current = dotRefs.current.map((d) => (d ? d.offsetLeft + d.offsetWidth / 2 : 0));
      placeBlob(activeRef.current, null);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [placeBlob, lang]);

  /* Scroll → active level, tone under the bar, visibility, and an eased progress fill. */
  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id));
    let fillCur = 0;
    let fillTarget = 0;
    let loopId = 0;
    let scheduled = 0;

    const tick = () => {
      fillCur += (fillTarget - fillCur) * 0.14; // water-like easing toward the target
      if (Math.abs(fillTarget - fillCur) < 0.25) fillCur = fillTarget;
      if (fillRef.current) fillRef.current.style.width = `${fillCur}px`;
      loopId = fillCur === fillTarget ? 0 : requestAnimationFrame(tick);
    };

    const compute = () => {
      scheduled = 0;
      const vh = window.innerHeight;
      const probe = vh * PROBE;
      const barY = BAR_TOP + 20;
      let idx = 0;
      let frac = 0;
      let toneDark = false;

      els.forEach((el, i) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        if (r.top <= probe) {
          idx = i;
          frac = Math.min(1, Math.max(0, (probe - r.top) / r.height));
        }
        if (r.top <= barY && r.bottom > barY) toneDark = SECTIONS[i].dark;
      });

      const wrap = wrapRef.current?.getBoundingClientRect();
      // Only once Level 1 has reached the header; gone before the section after Level 5
      const visible = !!wrap && wrap.top <= HEADER_H + 2 && wrap.bottom > BAR_TOP + 160;

      if (idx !== activeRef.current) {
        const from = activeRef.current;
        activeRef.current = idx;
        setActive(idx);
        placeBlob(idx, from);
      }
      setDark(toneDark);
      setDrip((prev) => (visible ? "in" : prev === "hidden" ? "hidden" : "out"));

      const c = centers.current;
      if (c.length === SECTIONS.length) {
        const a = c[idx];
        const b = c[Math.min(idx + 1, c.length - 1)];
        fillTarget = Math.max(0, (idx === c.length - 1 ? a : a + (b - a) * frac) - c[0]);
        if (prefersReducedMotion()) {
          fillCur = fillTarget;
          if (fillRef.current) fillRef.current.style.width = `${fillCur}px`;
        } else if (!loopId) {
          loopId = requestAnimationFrame(tick);
        }
      }
    };

    const onScroll = () => {
      if (!scheduled) scheduled = requestAnimationFrame(compute);
    };

    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (scheduled) cancelAnimationFrame(scheduled);
      if (loopId) cancelAnimationFrame(loopId);
    };
  }, [placeBlob]);

  const jumpTo = (i: number) => {
    const el = document.getElementById(SECTIONS[i].id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - HEADER_H;
    window.scrollTo({ top, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  return (
    <div ref={wrapRef} className="relative isolate">
      {/* Zero-height sticky rail: the bar floats over the sections without taking space */}
      <div className="pointer-events-none sticky z-30 h-0" style={{ top: BAR_TOP }}>
        <div className="flex justify-center px-4 pt-3">
          <nav
            aria-label={bn ? "ব্যবসার ৫টি লেভেল" : "5 levels of business growth"}
            className={`oc-drip oc-drip-${drip} pointer-events-auto flex items-center gap-3 rounded-full border py-1.5 pr-4 pl-1.5 backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-500 sm:gap-4 ${
              dark
                ? "border-white/10 bg-[#1C1C1C]/80 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.6)]"
                : "border-black/[0.07] bg-white/80 shadow-[0_10px_30px_-14px_rgba(20,20,20,0.25)]"
            }`}
          >
            {/* Track */}
            <div ref={trackRef} className="relative flex items-center gap-2.5 sm:gap-4">
              <span
                aria-hidden="true"
                className={`absolute top-1/2 h-[2px] -translate-y-1/2 rounded-full transition-colors duration-500 ${
                  dark ? "bg-white/12" : "bg-black/10"
                }`}
                style={{ left: DOT / 2, right: DOT / 2 }}
              />
              <span
                ref={fillRef}
                aria-hidden="true"
                className="absolute top-1/2 h-[2px] -translate-y-1/2 rounded-full bg-[#78D400]"
                style={{ left: DOT / 2, width: 0 }}
              />
              {/* The liquid drop */}
              <span
                ref={blobRef}
                aria-hidden="true"
                className="oc-blob absolute rounded-full bg-[#78D400]"
                style={{ top: `calc(50% - ${DOT / 2 + BLOB_PAD}px)`, height: DOT + BLOB_PAD * 2 }}
              />

              {LEVEL_NUMBERS.map((n, i) => {
                const isActive = i === active;
                const done = i < active;
                return (
                  <button
                    key={n}
                    ref={(el) => {
                      dotRefs.current[i] = el;
                    }}
                    type="button"
                    onClick={() => jumpTo(i)}
                    aria-current={isActive ? "step" : undefined}
                    aria-label={`${bn ? "লেভেল" : "Level"} ${LEVEL_DIGITS[lang][i]} — ${LEVELS[lang][n].stage}`}
                    className={`relative z-10 flex shrink-0 cursor-pointer items-center justify-center rounded-full font-latin text-[11px] font-bold transition-[color,background-color,border-color,transform] duration-300 hover:scale-110 active:scale-95 ${
                      isActive
                        ? "border border-transparent text-[#0B0D0A]"
                        : done
                          ? dark
                            ? "border border-transparent bg-white text-[#141414]"
                            : "border border-transparent bg-[#141414] text-white"
                          : dark
                            ? "border border-white/20 bg-[#1C1C1C] text-white/45"
                            : "border border-black/15 bg-white text-black/40"
                    }`}
                    style={{ width: DOT, height: DOT }}
                  >
                    {done ? (
                      <Check key="done" className="oc-pop h-3.5 w-3.5" strokeWidth={3} />
                    ) : (
                      <span key="num">{LEVEL_DIGITS[lang][i]}</span>
                    )}
                  </button>
                );
              })}
            </div>

            <span aria-hidden="true" className={`h-5 w-px ${dark ? "bg-white/15" : "bg-black/10"}`} />

            {/* Stage name — typed in, then "selected" by the text cursor, then settles */}
            <div className="relative grid py-0.5">
              {/* Invisible sizers keep the bar as wide as the longest stage name */}
              {LEVEL_NUMBERS.map((n) => (
                <span
                  key={n}
                  aria-hidden="true"
                  className="invisible text-[13px] font-semibold whitespace-nowrap sm:text-[14px]"
                  style={{ gridArea: "1 / 1" }}
                >
                  {LEVELS[lang][n].stage}
                </span>
              ))}
              <span className="sr-only" aria-live="polite">
                {LEVELS[lang][LEVEL_NUMBERS[active]].stage}
              </span>
              <span
                aria-hidden="true"
                className={`flex items-center text-[13px] font-semibold whitespace-nowrap sm:text-[14px] ${
                  dark ? "text-white" : "text-[#141414]"
                }`}
                style={{ gridArea: "1 / 1" }}
              >
                <span className="relative isolate">
                  {stageGraphemes.slice(0, typed).join("")}
                  {typePhase !== "typing" && (
                    <span
                      key={`sel-${active}-${lang}`}
                      className={`oc-select absolute -inset-y-0.5 right-0 -z-10 rounded-[4px] ${
                        dark ? "bg-[#78D400]/35" : "bg-[#78D400]/40"
                      } ${typePhase === "done" ? "oc-select-done" : ""}`}
                    >
                      {typePhase === "select" && (
                        <span className={`absolute top-0 bottom-0 -left-px w-[1.5px] ${dark ? "bg-white" : "bg-[#141414]"}`} />
                      )}
                    </span>
                  )}
                </span>
                {typePhase === "typing" && (
                  <span className={`oc-caret ml-px inline-block h-[1.05em] w-[1.5px] ${dark ? "bg-white" : "bg-[#141414]"}`} />
                )}
              </span>
            </div>
          </nav>
        </div>
      </div>

      {children}
    </div>
  );
}
