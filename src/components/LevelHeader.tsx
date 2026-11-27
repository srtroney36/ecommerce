"use client";

import type { Lang } from "@/data/content";
import { LEVELS, type LevelNumber } from "@/data/features";

export type { LevelNumber };

type Tone = "light" | "dark";

/** Section descriptions (and the "সমস্যা ছিল" line) are hidden for now — flip to true to show them. */
const SHOW_LEVEL_DESCRIPTIONS = false;

interface LevelHeaderProps {
  level: LevelNumber;
  lang: Lang;
  tone?: Tone;
  /** Tighter spacing for the sticky Level 1 workspace screen. */
  compact?: boolean;
  className?: string;
}

/**
 * Level header used by all 5 growth levels:
 *   The headline        ← what Open Commerce does about it
 *   Description/problem ← hidden for now (SHOW_LEVEL_DESCRIPTIONS)
 * (Where you are in the journey is shown by the floating <LevelJourney> tracker.)
 */
export function LevelHeader({
  level,
  lang,
  tone = "light",
  compact = false,
  className = "",
}: LevelHeaderProps) {
  const bn = lang === "bn";
  const dark = tone === "dark";
  const copy = LEVELS[lang][level];

  return (
    <header className={`mx-auto flex w-full flex-col items-center text-center ${className}`}>
      <div className={`flex flex-col items-center ${compact ? "gap-1.5" : "gap-2.5 sm:gap-3"}`}>
        {/* Solution */}
        <h2
          className={`max-w-4xl font-bold tracking-[-0.025em] text-balance ${
            compact
              ? "text-[24px] leading-[1.15] sm:text-[30px] lg:text-[34px]"
              : "text-[28px] leading-[1.12] sm:text-[38px] lg:text-[46px]"
          } ${dark ? "text-white" : "text-[#141414]"}`}
        >
          <span className="block">{copy.solutionTop}</span>
          <span className={`oc-light block ${dark ? "text-[#78D400]" : "text-[#4D9100]"}`}>
            {copy.solutionBottom}
          </span>
        </h2>

        {SHOW_LEVEL_DESCRIPTIONS &&
          (copy.description ? (
          /* A fuller story (problem → what changes), when the level has one */
          <p
            className={`max-w-3xl leading-relaxed text-pretty ${
              compact ? "text-[14px] sm:text-[15px]" : "mt-1 text-[15px] sm:text-[17px]"
            } ${
              dark ? "text-white/60" : "text-[#575C54]"
            }`}
          >
            {copy.description}
          </p>
        ) : (
          /* The problem it replaces, as a quiet description */
          <p
            className={`max-w-2xl ${compact ? "text-[14px] sm:text-[15px]" : "text-[15px] sm:text-[17px]"} ${
              dark ? "text-white/55" : "text-[#767C73]"
            }`}
          >
            <span className={`font-semibold ${dark ? "text-[#FF7A66]" : "text-[#C93A28]"}`}>
              {bn ? "সমস্যা ছিল: " : "The problem: "}
            </span>
            {copy.problem}
          </p>
        ))}
      </div>
    </header>
  );
}
