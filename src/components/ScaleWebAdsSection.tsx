"use client";

import { Activity, CalendarDays, Check, Crosshair, Globe } from "lucide-react";
import type { Lang } from "@/data/content";
import { LevelHeader } from "@/components/LevelHeader";
import { LevelCards, type LevelCard } from "@/components/LevelCards";

interface ScaleWebAdsSectionProps {
  lang: Lang;
}

export function ScaleWebAdsSection({ lang }: ScaleWebAdsSectionProps) {
  const bn = lang === "bn";

  const cards: LevelCard[] = [
    {
      num: "01",
      icon: Globe,
      titleTop: bn ? "এক ক্লিকে নিজের ওয়েবসাইট।" : "Your own website in one click.",
      desc: bn
        ? "নতুন করে পণ্য যোগ করার ঝামেলা ছাড়াই নিজের অনলাইন স্টোর তৈরি করুন। খুলে দিন অ্যাডভান্সড মার্কেটিংয়ের নতুন সুযোগ।"
        : "Launch your own online store without adding products all over again — and open the door to advanced marketing.",
      visual: (
        <div className="w-full overflow-hidden rounded-lg border border-black/10 bg-white text-[11px]">
          <div className="flex items-center justify-between border-b border-black/[0.07] bg-[#ECEAE2] px-2.5 py-1.5">
            <span className="font-latin text-[10px] font-semibold text-[#141414]">
              lumierebeauty.com
            </span>
            <span className="rounded bg-[#78D400] px-1.5 py-0.5 font-latin text-[9px] font-extrabold text-[#0B0D0A]">
              LIVE
            </span>
          </div>
          <div className="flex items-center justify-between px-2.5 py-2.5">
            <span className="font-medium text-[#141414]">
              {bn ? "৪২টি পণ্য যুক্ত" : "42 items synced"}
            </span>
            <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#78D400] text-[#0B0D0A]">
              <Check className="h-2.5 w-2.5" strokeWidth={3} />
            </span>
          </div>
        </div>
      ),
    },
    {
      num: "02",
      icon: Activity,
      titleTop: bn ? "বিজ্ঞাপনের ফলাফল বুঝুন আরও ভালোভাবে।" : "Understand your ad results better.",
      desc: bn
        ? "পিক্সেল, CAPI ও সার্ভার-সাইড ট্র্যাকিংয়ের মাধ্যমে বুঝুন কোন বিজ্ঞাপন থেকে কতটা বিক্রি আসছে। তথ্যের ভিত্তিতে বিজ্ঞাপন পরিচালনা করুন।"
        : "With Pixel, CAPI and server-side tracking, see how many sales each ad brings — and run your ads on data.",
      visual: (
        <div className="flex w-full flex-col gap-1.5 text-[11px]">
          <div className="flex items-center justify-between rounded-lg bg-[#141414] px-3 py-2 text-white">
            <span className="font-semibold">{bn ? "রিল অ্যাড" : "Reel ad"}</span>
            <span className="font-latin text-[11px] font-extrabold text-[#78D400]">
              {bn ? "৪৮টি বিক্রি" : "48 sales"}
            </span>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-black/[0.06] bg-white px-3 py-2">
            <span className="text-[#575C54]">{bn ? "ছবি অ্যাড" : "Image ad"}</span>
            <span className="font-latin text-[11px] font-bold text-[#141414]">{bn ? "৯টি বিক্রি" : "9 sales"}</span>
          </div>
          <div className="flex justify-center gap-1 font-latin text-[9.5px] font-bold">
            {["Pixel ✓", "CAPI ✓", "Server ✓"].map((t) => (
              <span key={t} className="rounded-full bg-[#78D400]/20 px-2 py-0.5 text-[#2E5900]">
                {t}
              </span>
            ))}
          </div>
        </div>
      ),
    },
    {
      num: "03",
      icon: Crosshair,
      titleTop: bn ? "সঠিক বিজ্ঞাপন, সঠিক মানুষের কাছে।" : "The right ad, to the right people.",
      desc: bn
        ? "অ্যাডভান্সড টার্গেটিং, রিটার্গেটিং ও লুকঅ্যালাইক অডিয়েন্সের মাধ্যমে আগ্রহী ক্রেতাদের আবার ফিরিয়ে আনুন এবং পৌঁছে যান নতুন সম্ভাবনাময় ক্রেতাদের কাছে।"
        : "With advanced targeting, retargeting and lookalike audiences, bring interested buyers back and reach promising new ones.",
      visual: (
        <div className="flex w-full flex-col gap-1.5 text-[11px]">
          {[
            { label: bn ? "রিটার্গেটিং · কার্টে রেখেছেন" : "Retarget · Added to cart", size: bn ? "১,২৪০ জন" : "1,240" },
            { label: bn ? "লুকঅ্যালাইক · আগের ক্রেতা" : "Lookalike · Past buyers", size: bn ? "২.১ লাখ" : "210K" },
          ].map((row) => (
            <div key={row.label} className="flex items-center justify-between rounded-lg border border-black/[0.06] bg-white px-2.5 py-1.5">
              <span className="text-[#141414]">{row.label}</span>
              <span className="font-latin text-[10px] font-bold text-[#3F7800]">{row.size}</span>
            </div>
          ))}
          <div className="rounded-lg bg-[#78D400] px-2.5 py-1.5 text-center font-extrabold text-[#0B0D0A]">
            {bn ? "অডিয়েন্স তৈরি ✓" : "Audiences ready ✓"}
          </div>
        </div>
      ),
    },
    {
      num: "04",
      icon: CalendarDays,
      titleTop: bn ? "মার্কেটিং হোক পরিকল্পনা অনুযায়ী।" : "Marketing that follows a plan.",
      desc: bn
        ? "এআইয়ের সাহায্যে মার্কেটিং স্ট্র্যাটেজি তৈরি করুন, কনটেন্ট সাজান এবং আগে থেকেই পোস্ট শিডিউল করে রাখুন।"
        : "Build your marketing strategy with AI, organise your content and schedule posts in advance.",
      visual: (
        <div className="flex w-full flex-col gap-1.5 text-[11px]">
          {[
            {
              day: bn ? "রবি ৮ PM" : "Sun 8 PM",
              label: bn ? "রিস্টক রিল" : "Restock Reel",
            },
            {
              day: bn ? "মঙ্গল ৭ PM" : "Tue 7 PM",
              label: bn ? "ক্রেতার রিভিউ" : "Buyer Review",
            },
            {
              day: bn ? "বৃহস্পতি ৯ PM" : "Thu 9 PM",
              label: bn ? "বিশেষ অফার" : "Special Offer",
            },
          ].map((item) => (
            <div
              key={item.day}
              className="flex items-center justify-between rounded-lg border border-black/[0.06] bg-white px-2.5 py-1.5"
            >
              <span className="font-medium text-[#141414]">{item.label}</span>
              <span className="text-[10px] font-bold text-[#3F7800]">
                {item.day}
              </span>
            </div>
          ))}
        </div>
      ),
    },
  ];

  return (
    <section
      id="scale-web-ads"
      className="flex min-h-[calc(100svh-64px)] w-full items-center bg-[#FAF9F5] py-20 md:py-24"
    >
      <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20">
        <LevelHeader level={4} lang={lang} className="mb-10 lg:mb-12" />

        <LevelCards cards={cards} />
      </div>
    </section>
  );
}
