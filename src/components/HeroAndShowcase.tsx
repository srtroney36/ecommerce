"use client";

import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { Lang } from "@/data/content";
import { HeroFlowConsole } from "@/components/HeroFlowVisual";

interface HeroAndShowcaseProps {
  lang: Lang;
  onOpenSignup: () => void;
  id?: string;
  /** h1 when it opens a page; h2 when it closes one (above the footer). */
  headingAs?: "h1" | "h2";
  /** Hide the live console (e.g. on a page that already shows it). */
  showConsole?: boolean;
}

/**
 * Light hero with the dark live console as its centrepiece — the same dark/light
 * pairing as the product. One headline, one action, and the story told by motion.
 * Used as the closing section above the footer on every page.
 */
export function HeroAndShowcase({
  lang,
  onOpenSignup,
  id = "start",
  headingAs: Heading = "h2",
  showConsole = true,
}: HeroAndShowcaseProps) {
  const bn = lang === "bn";

  return (
    <section
      id={id}
      className={`relative flex w-full flex-col items-center justify-center overflow-hidden bg-[#FAF9F5] ${
        showConsole ? "min-h-[calc(100svh-64px)]" : "py-16"
      }`}
    >
      <div className="relative w-full px-5 pt-12 pb-10 sm:px-8 md:pt-14 lg:px-14 xl:px-20">
        <div className="mx-auto max-w-4xl text-center">
          <Heading
            className={`font-bold text-[#141414] ${
              bn
                ? "text-[38px] sm:text-[54px] lg:text-[64px] xl:text-[70px]"
                : "text-[40px] leading-[1.04] tracking-[-0.04em] sm:text-[58px] lg:text-[68px] xl:text-[76px]"
            }`}
          >
            {bn ? (
              <>
                মেসেজ থেকে ডেলিভারি,
                <span className="oc-light block text-[#4D9100]">সব এক জায়গায়।</span>
              </>
            ) : (
              <>
                Every order, every channel,
                <span className="oc-light block text-[#4D9100]">one calm place.</span>
              </>
            )}
          </Heading>

          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-5">
            <button
              type="button"
              onClick={onOpenSignup}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#141414] px-8 py-3.5 text-base font-bold text-white transition-colors hover:bg-[#2A2A2A] sm:w-auto"
            >
              <span>{bn ? "স্টোর তৈরি করুন" : "Create Store"}</span>
              <ArrowRight className="h-4 w-4 text-[#78D400]" />
            </button>
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#575C54]">
              <CheckCircle2 className="h-4 w-4 text-[#4D9100]" />
              {bn ? "ওয়েবসাইট ছাড়াই শুরু করা যায়" : "No website needed to start"}
            </span>
          </div>
        </div>

        {showConsole && (
          <div className="mx-auto mt-10 w-full max-w-[1100px] md:mt-12 lg:[zoom:0.84]">
            <HeroFlowConsole lang={lang} />
          </div>
        )}
      </div>
    </section>
  );
}
