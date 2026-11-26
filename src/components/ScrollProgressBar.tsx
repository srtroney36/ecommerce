"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import type { Lang } from "@/data/content";

interface ScrollProgressBarProps {
  lang?: Lang;
}

export function ScrollProgressBar({ lang = "bn" }: ScrollProgressBarProps) {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setProgress(ratio);
      setShowTop(scrollTop > 380);
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Circular progress ring math for the back-to-top button
  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress);

  return (
    <>
      {/* Top Video-Timeline Scroll Completion Bar */}
      <div
        className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[3px] bg-white/[0.06]"
        aria-hidden="true"
      >
        <div
          className="h-full w-full origin-left bg-[#78D400] transition-transform duration-75 ease-out will-change-transform"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {/* Sleek Floating Back-to-Top Button with Lime Progress Ring */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label={lang === "bn" ? "উপরে ফিরে যান" : "Back to top"}
        title={lang === "bn" ? "উপরে ফিরে যান" : "Back to top"}
        className={`group fixed right-6 bottom-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#141713]/90 text-white shadow-[0_8px_30px_rgba(0,0,0,0.55)] backdrop-blur-md transition-all duration-200 hover:scale-105 hover:bg-[#1B2118] cursor-pointer ${
          showTop
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
          viewBox="0 0 48 48"
          aria-hidden="true"
        >
          <circle
            cx="24"
            cy="24"
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="2.5"
          />
          <circle
            cx="24"
            cy="24"
            r={radius}
            fill="none"
            stroke="#78D400"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
          />
        </svg>
        <ArrowUp className="relative h-4 w-4 text-[#78D400] transition-transform duration-200 group-hover:-translate-y-0.5" />
      </button>
    </>
  );
}
