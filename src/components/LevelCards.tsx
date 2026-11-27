"use client";

import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";

export interface LevelCard {
  num: string;
  icon: LucideIcon;
  titleTop: string;
  titleBottom?: string;
  /** Optional one-line explanation under the title. */
  desc?: string;
  visual: ReactNode;
}

interface LevelCardsProps {
  cards: LevelCard[];
  /** Show arrow connectors between cards (for step-by-step flows). */
  connectors?: boolean;
  tone?: "light" | "dark";
}

/** Card descriptions are hidden for now — flip to true to show them again. */
const SHOW_CARD_DESCRIPTIONS = false;

const COLS: Record<number, string> = {
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
};

/**
 * Shared card row used by every Level. Visual first (it explains faster than words),
 * then a short 2-line title. The visual "screen" stays light in both tones, like the
 * product itself: dark chrome, light workspace.
 */
export function LevelCards({ cards, connectors = false, tone = "light" }: LevelCardsProps) {
  const dark = tone === "dark";

  return (
    <div
      className={`mx-auto grid max-w-[1320px] grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-5 ${
        COLS[cards.length] ?? "lg:grid-cols-4"
      }`}
    >
      {cards.map((card, index) => {
        const Icon = card.icon;
        const desc = SHOW_CARD_DESCRIPTIONS ? card.desc : undefined;
        return (
          <div key={card.num} className="relative flex">
            <article
              className={`group relative flex w-full flex-col rounded-[20px] border p-2.5 transition-all duration-300 hover:-translate-y-1 ${
                dark
                  ? "border-white/10 bg-[#1C1C1C] hover:border-[#78D400]/60"
                  : "border-black/[0.08] bg-white shadow-[0_1px_2px_rgba(20,20,20,0.04),0_8px_24px_-12px_rgba(20,20,20,0.10)] hover:border-[#78D400]/70"
              }`}
            >
              <div
                className="flex h-44 items-center justify-center rounded-[14px] bg-[#F4F3EE] p-4"
              >
                {card.visual}
              </div>

              {/* With a description, stack icon above the text so narrow columns keep full width */}
              <div
                className={`flex px-2.5 pt-4 pb-2.5 ${
                  desc ? "flex-col items-start gap-3" : "items-start gap-3"
                }`}
              >
                <span
                  className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors duration-300 ${
                    dark
                      ? "bg-white/[0.08] text-[#78D400] group-hover:bg-[#78D400] group-hover:text-[#0B0D0A]"
                      : "bg-[#78D400]/15 text-[#3F7800] group-hover:bg-[#78D400] group-hover:text-[#0B0D0A]"
                  }`}
                >
                  <Icon className="h-4 w-4" strokeWidth={2.4} />
                </span>
                <div className="min-w-0">
                  <h3
                    className={`text-[18px] leading-[1.25] font-bold tracking-[-0.01em] xl:text-[20px] ${
                      dark ? "text-white" : "text-[#141414]"
                    }`}
                  >
                    <span className="block">{card.titleTop}</span>
                    {card.titleBottom && (
                      <span className={`block ${dark ? "text-white/60" : "text-[#575C54]"}`}>
                        {card.titleBottom}
                      </span>
                    )}
                  </h3>
                  {desc && (
                    <p
                      className={`mt-2 text-[14px] leading-relaxed sm:text-[15px] ${
                        dark ? "text-white/60" : "text-[#575C54]"
                      }`}
                    >
                      {desc}
                    </p>
                  )}
                </div>
              </div>
            </article>

            {connectors && index < cards.length - 1 && (
              <div className="pointer-events-none absolute top-[100px] -right-3.5 z-10 hidden -translate-y-1/2 lg:flex">
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-full border-2 text-[#0B0D0A] ${
                    dark ? "border-[#141414] bg-[#78D400]" : "border-[#FAF9F5] bg-[#78D400]"
                  }`}
                >
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.75} />
                </span>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
