"use client";

import { useRef } from "react";
import type { Lang } from "@/data/content";
import { LevelHeader } from "@/components/LevelHeader";
import { MobileWorkspaceTour } from "@/components/MobileWorkspaceTour";
import { WorkspaceDemo } from "@/components/WorkspaceDemo";

/**
 * Level 1 — everything in one place.
 * Phones: the self-playing mobile app tour.
 * Desktop: the web workspace playing one real conversation by itself (cursor-driven), with the
 * mobile app beside it at the same height.
 */
export function ConnectedWorkspaceSection({ lang }: { lang: Lang }) {
  const windowRef = useRef<HTMLDivElement | null>(null);

  return (
    <section
      id="connected-workspace"
      className="relative w-full bg-[#FAF9F5] px-4 pt-24 pb-14 sm:px-8 lg:px-12 lg:pt-[84px] lg:pb-20 xl:px-16"
    >
      <LevelHeader level={1} lang={lang} compact className="mb-5 lg:mb-6" />

      <div className="lg:hidden">
        <MobileWorkspaceTour lang={lang} />
      </div>

      <div className="mx-auto hidden w-full max-w-[1080px] flex-row-reverse items-start gap-6 lg:flex">
        <MobileWorkspaceTour lang={lang} bare matchRef={windowRef} />
        <WorkspaceDemo lang={lang} frameRef={windowRef} />
      </div>
    </section>
  );
}
