"use client";

import {
  ArrowDown,
  BellRing,
  Check,
  Gift,
  MessageSquareHeart,
  MoonStar,
  Repeat,
} from "lucide-react";
import type { Lang } from "@/data/content";
import { LevelHeader } from "@/components/LevelHeader";
import { LevelCards, type LevelCard } from "@/components/LevelCards";

interface SalesGrowthSectionProps {
  lang: Lang;
}

export function SalesGrowthSection({ lang }: SalesGrowthSectionProps) {
  const bn = lang === "bn";

  const cards: LevelCard[] = [
    {
      num: "01",
      icon: MessageSquareHeart,
      titleTop: bn ? "জমে থাকা কমেন্ট" : "Orders from",
      titleBottom: bn ? "থেকেও অর্ডার" : "piled-up comments",
      desc: bn
        ? "পুরোনো ও নতুন কমেন্টের উত্তর দেওয়া, কাস্টমারকে ইনবক্সে নিয়ে আসা এবং কথোপকথন থেকে অর্ডার নেওয়া।"
        : "Replies to old and new comments, brings customers into the inbox and takes the order from the conversation.",
      visual: (
        <div className="flex w-full flex-col items-center gap-1.5 text-[11px]">
          <div className="w-full rounded-lg border border-black/[0.06] bg-white px-2.5 py-1.5 text-center font-medium text-[#141414]">
            {bn ? "৩ দিন আগের কমেন্ট: “দাম কত?”" : "3-day-old comment: “Price?”"}
          </div>
          <ArrowDown className="h-3.5 w-3.5 text-[#468200]" />
          <div className="flex w-full items-center justify-between rounded-lg bg-[#141414] px-3 py-1.5 text-white">
            <span className="font-bold">{bn ? "অর্ডার #1045" : "Order #1045"}</span>
            <span className="font-latin text-[10px] font-extrabold text-[#78D400]">৳1,450 ✓</span>
          </div>
        </div>
      ),
    },
    {
      num: "02",
      icon: MoonStar,
      titleTop: bn ? "অনুপস্থিতিতেও" : "In touch",
      titleBottom: bn ? "কাস্টমারের সঙ্গে যোগাযোগ" : "even when you're away",
      desc: bn
        ? "আপনি ব্যস্ত থাকলে বা ঘুমিয়ে থাকলে কাস্টমারের প্রশ্নের উত্তর দিয়ে তার কেনার আগ্রহ ধরে রাখবে এআই।"
        : "When you're busy or asleep, AI answers customer questions and keeps their interest in buying alive.",
      visual: (
        <div className="flex w-full flex-col gap-2 text-[11px]">
          <div className="flex items-center justify-between rounded-lg border border-black/[0.06] bg-white px-2.5 py-2">
            <span className="font-medium text-[#141414]">
              {bn ? "রাত ২:১৫ · ডেলিভারি হবে?" : "2:15 AM · Delivery?"}
            </span>
            <span className="rounded-full bg-[#78D400] px-2 py-0.5 text-[10px] font-extrabold text-[#0B0D0A]">
              {bn ? "উত্তর ✓" : "Replied ✓"}
            </span>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-black/[0.06] bg-white px-2.5 py-2 text-[#575C54]">
            <span>{bn ? "রাত ২:১৬ · সাইজ চার্ট পাঠানো" : "2:16 AM · Size chart sent"}</span>
            <Check className="h-3.5 w-3.5 text-[#468200]" strokeWidth={3} />
          </div>
        </div>
      ),
    },
    {
      num: "03",
      icon: BellRing,
      titleTop: bn ? "পুরোনো অনুরোধ" : "AI remembers",
      titleBottom: bn ? "মনে রাখবে এআই" : "old requests",
      desc: bn
        ? "কে কোন পণ্য, সাইজ বা রঙ চেয়েছিলেন, মনে রাখবে এআই। পণ্য স্টকে এলে তাদের আবার জানাতে সাহায্য করবে।"
        : "AI remembers who asked for which product, size or colour — and helps you tell them when it's back in stock.",
      visual: (
        <div className="flex w-full flex-col gap-2 text-[11px]">
          <div className="rounded-lg border border-black/[0.06] bg-white px-2.5 py-1.5">
            <p className="text-[10px] text-[#767C73]">{bn ? "নাদিয়া চেয়েছিলেন · ১২ দিন আগে" : "Nadia asked · 12 days ago"}</p>
            <p className="font-semibold text-[#141414]">{bn ? "জলপাই জামদানি · M সাইজ" : "Olive Jamdani · Size M"}</p>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-[#78D400] px-2.5 py-1.5 font-extrabold text-[#0B0D0A]">
            <span>{bn ? "স্টকে এসেছে" : "Back in stock"}</span>
            <span>{bn ? "জানানো হয়েছে ✓" : "Notified ✓"}</span>
          </div>
        </div>
      ),
    },
    {
      num: "04",
      icon: Gift,
      titleTop: bn ? "কেনার আগ্রহ বুঝে" : "Reads buying intent,",
      titleBottom: bn ? "সময়মতো অফার" : "offers on time",
      desc: bn
        ? "দাম জেনেছেন, পণ্য পছন্দ করেছেন, কিন্তু কেনেননি? কেনার আগ্রহ বুঝে এআই ফলোআপ করবে এবং প্রাসঙ্গিক অফার দেবে।"
        : "Asked the price, liked the product, but didn't buy? AI reads the intent, follows up and makes a relevant offer.",
      visual: (
        <div className="flex w-full flex-col gap-2 text-[11px]">
          <div className="flex items-center justify-between rounded-lg border border-black/[0.06] bg-white px-2.5 py-1.5">
            <span className="text-[#575C54]">{bn ? "২ বার দাম দেখেছেন" : "Checked price 2×"}</span>
            <span className="font-bold text-[#3F7800]">{bn ? "আগ্রহী" : "Warm"}</span>
          </div>
          <div className="rounded-lg bg-[#78D400] px-2.5 py-2 text-center font-extrabold text-[#0B0D0A]">
            {bn ? "ফ্রি ডেলিভারি অফার ✓" : "Free Delivery Offer ✓"}
          </div>
        </div>
      ),
    },
    {
      num: "05",
      icon: Repeat,
      titleTop: bn ? "পুরোনো কাস্টমার" : "Past customers,",
      titleBottom: bn ? "নতুন বিক্রির সুযোগ" : "new sales",
      desc: bn
        ? "আগের কেনাকাটার তথ্য কাজে লাগিয়ে কাস্টমারকে নতুন পণ্য সাজেস্ট করা এবং আবার কেনার সুযোগ তৈরি করা।"
        : "Uses past purchases to suggest new products and create a reason to buy again.",
      visual: (
        <div className="flex w-full flex-col items-center gap-1.5 text-[11px]">
          <div className="flex w-full items-center justify-between rounded-lg border border-black/[0.06] bg-white px-2.5 py-1.5">
            <span className="text-[#575C54]">{bn ? "আগে কিনেছেন" : "Bought before"}</span>
            <span className="font-semibold text-[#141414]">{bn ? "জামদানি শাড়ি" : "Jamdani saree"}</span>
          </div>
          <ArrowDown className="h-3.5 w-3.5 text-[#468200]" />
          <div className="flex w-full items-center justify-between rounded-lg bg-[#141414] px-3 py-1.5 text-white">
            <span className="font-bold">{bn ? "নতুন কালেকশন সাজেস্ট" : "New collection suggested"}</span>
            <span className="font-latin text-[10px] font-extrabold text-[#78D400]">✓</span>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section
      id="sales-growth"
      className="flex min-h-[calc(100svh-64px)] w-full items-center bg-[#141414] py-20 md:py-24"
    >
      <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20">
        <LevelHeader level={3} lang={lang} tone="dark" className="mb-10 lg:mb-12" />

        <LevelCards cards={cards} tone="dark" />
      </div>
    </section>
  );
}
