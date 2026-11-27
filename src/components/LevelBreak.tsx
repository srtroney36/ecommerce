"use client";

import type { Lang } from "@/data/content";

interface LevelBreakProps {
  level: 1 | 2 | 3 | 4 | 5;
  lang: Lang;
}

const BN_DIGITS = ["০১", "০২", "০৩", "০৪", "০৫"] as const;
const EN_DIGITS = ["01", "02", "03", "04", "05"] as const;

/** Oversized outlined typography tucked tightly between sections with minimal vertical height. */
export function LevelBreak({ level, lang }: LevelBreakProps) {
  const bn = lang === "bn";
  const num = bn ? BN_DIGITS[level - 1] : EN_DIGITS[level - 1];

  return (
    <div
      aria-label={bn ? `লেভেল ${num}` : `Level ${num}`}
      className="pointer-events-none flex w-full items-center justify-center overflow-x-clip bg-[#FAF9F5] py-1 select-none"
    >
      <p
        className="text-center text-[78px] leading-[0.95] font-black tracking-[0.08em] whitespace-nowrap uppercase sm:text-[120px] lg:text-[164px] xl:text-[188px]"
        style={{
          color: "#FAF9F5",
          WebkitTextStroke: "2.4px rgba(20, 20, 20, 0.13)",
          paintOrder: "stroke fill",
        }}
      >
        {bn ? `লেভেল ${num}` : `LEVEL ${num}`}
      </p>
    </div>
  );
}
