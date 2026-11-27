"use client";

import {
  BookOpen,
  Bot,
  Check,
  FileText,
  Truck,
  UserCheck,
} from "lucide-react";
import type { Lang } from "@/data/content";
import { LevelHeader } from "@/components/LevelHeader";
import { LevelCards, type LevelCard } from "@/components/LevelCards";

interface AgenticOperationSectionProps {
  lang: Lang;
}

export function AgenticOperationSection({
  lang,
}: AgenticOperationSectionProps) {
  const bn = lang === "bn";

  const cards: LevelCard[] = [
    {
      num: "01",
      icon: BookOpen,
      titleTop: bn ? "আপনার তথ্যে" : "Trained on",
      titleBottom: bn ? "এআই প্রস্তুত" : "Your Shop",
      visual: (
        <div className="flex w-full flex-col gap-1.5 text-[11px]">
          {(bn
            ? ["পণ্য ও স্টক", "ডেলিভারি নিয়ম", "কথা বলার ধরন"]
            : ["Catalog & Stock", "Delivery Rules", "Brand Tone"]
          ).map((row) => (
            <div
              key={row}
              className="flex items-center justify-between rounded-lg border border-black/[0.06] bg-white px-2.5 py-1.5"
            >
              <span className="font-medium text-[#141414]">{row}</span>
              <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#78D400] text-[#0B0D0A]">
                <Check className="h-2.5 w-2.5" strokeWidth={3} />
              </span>
            </div>
          ))}
        </div>
      ),
    },
    {
      num: "02",
      icon: Bot,
      titleTop: bn ? "কমেন্ট ও" : "Comments &",
      titleBottom: bn ? "ইনবক্স সামলানো" : "Inbox Handled",
      visual: (
        <div className="flex w-full flex-col items-center gap-2 text-[11px]">
          <div className="w-full rounded-lg border border-black/[0.06] bg-white px-2.5 py-1.5 text-center font-medium text-[#141414]">
            {bn ? "রাত ২:১৪ · “দাম কত?”" : "2:14 AM · “Price?”"}
          </div>
          <span className="rounded-full bg-[#78D400] px-3 py-1 text-[10px] font-extrabold text-[#0B0D0A]">
            {bn ? "প্রোডাক্ট কার্ড পাঠানো ✓" : "Product Card Sent ✓"}
          </span>
        </div>
      ),
    },
    {
      num: "03",
      icon: FileText,
      titleTop: bn ? "অটো অর্ডার" : "Auto Order",
      titleBottom: bn ? "ও ইনভয়েস" : "& Invoice",
      visual: (
        <div className="w-full rounded-lg bg-[#141414] p-3 text-white">
          <div className="flex items-center justify-between font-latin text-[10px] text-white/65">
            <span>INVOICE</span>
            <span>#1048</span>
          </div>
          <p className="mt-1.5 font-latin text-base font-extrabold text-[#78D400]">
            ৳1,530
          </p>
          <p className="mt-1 text-[10px] font-semibold text-white/80">
            {bn ? "চ্যাটে পাঠানো হয়েছে ✓" : "Sent in chat ✓"}
          </p>
        </div>
      ),
    },
    {
      num: "04",
      icon: Truck,
      titleTop: bn ? "কুরিয়ারে" : "Sent to",
      titleBottom: bn ? "অর্ডার পাঠানো" : "Courier",
      visual: (
        <div className="flex w-full flex-col gap-2 text-[11px]">
          <div className="flex items-center justify-between rounded-lg border border-black/[0.08] bg-white px-2.5 py-2">
            <span className="font-latin font-bold text-[#141414]">
              Steadfast
            </span>
            <span className="font-latin text-[10px] font-extrabold text-[#3F7800]">
              #SF-88240
            </span>
          </div>
          <div className="rounded-lg bg-[#78D400]/20 py-1.5 text-center text-[10px] font-bold text-[#2E5900]">
            {bn ? "প্যাকিং লিস্টে যুক্ত ✓" : "Added to pick list ✓"}
          </div>
        </div>
      ),
    },
    {
      num: "05",
      icon: UserCheck,
      titleTop: bn ? "দরকারে নিজেই" : "Step In",
      titleBottom: bn ? "কথা বলুন" : "Anytime",
      visual: (
        <div className="flex w-full flex-col items-center gap-2.5">
          <div className="inline-flex items-center rounded-full border border-black/10 bg-white p-1 text-[10px] font-bold">
            <span className="rounded-full bg-[#78D400] px-2.5 py-1 text-[#0B0D0A]">
              AI 24/7
            </span>
            <span className="px-2.5 py-1 text-[#141414]">
              {bn ? "আপনি" : "You"}
            </span>
          </div>
          <span className="text-[10px] font-bold text-[#3F7800]">
            {bn ? "১ ক্লিকে দায়িত্ব নিন ✓" : "1-Click Handover ✓"}
          </span>
        </div>
      ),
    },
  ];

  return (
    <section
      id="agentic-operation"
      className="flex min-h-[calc(100svh-64px)] w-full items-center bg-[#FAF9F5] py-20 md:py-24"
    >
      <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20">
        <LevelHeader level={5} lang={lang} className="mb-10 lg:mb-12" />

        <LevelCards cards={cards} connectors />
      </div>
    </section>
  );
}
