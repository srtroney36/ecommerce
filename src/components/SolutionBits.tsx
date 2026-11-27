"use client";

import {
  Boxes,
  Globe,
  Printer,
  ScanBarcode,
  Target,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { SolutionIcon, SolutionStatus } from "@/data/solutions";
import type { Lang } from "@/data/content";

/* Small shared pieces for solution packs (used by the Solutions pages, the nav and Pricing). */

export const SOLUTION_ICONS: Record<SolutionIcon, LucideIcon> = {
  printer: Printer,
  target: Target,
  globe: Globe,
  wrench: Wrench,
  boxes: Boxes,
  pos: ScanBarcode,
};

const STATUS_LABEL: Record<Lang, Record<SolutionStatus, string>> = {
  bn: { available: "এখনই পাওয়া যাচ্ছে", "on-request": "চাহিদা অনুযায়ী", soon: "শীঘ্রই আসছে" },
  en: { available: "Available now", "on-request": "Built on request", soon: "Coming soon" },
};

export function SolutionStatusChip({
  status,
  lang,
  tone = "light",
}: {
  status: SolutionStatus;
  lang: Lang;
  tone?: "light" | "dark";
}) {
  const dot = status === "available" ? "bg-[#78D400]" : status === "soon" ? "bg-[#F5A524]" : "bg-[#38BDF8]";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-semibold ${
        tone === "dark" ? "bg-white/[0.08] text-white/75" : "bg-black/[0.05] text-[#575C54]"
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
      {STATUS_LABEL[lang][status]}
    </span>
  );
}
