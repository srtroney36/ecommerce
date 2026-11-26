"use client";

import { useState } from "react";
import {
  ArrowRight,
  Bot,
  Flame,
  MessageSquareHeart,
  Send,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import type { Lang } from "@/data/content";

interface SalesGrowthSectionProps {
  lang: Lang;
}

export function SalesGrowthSection({ lang }: SalesGrowthSectionProps) {
  const [smsSent, setSmsSent] = useState(false);
  const [fomoSent, setFomoSent] = useState(false);
  const bn = lang === "bn";

  const flowSteps = bn
    ? [
        "এআই মডারেশন",
        "কাস্টমার গ্রুপ ও বাল্ক SMS",
        "কমেন্ট ফলোআপ",
        "ইন্টেন্ট বুঝে FOMO অফার",
      ]
    : [
        "AI Moderation",
        "Segments & Bulk SMS",
        "Comment Follow-up",
        "Intent FOMO Offers",
      ];

  return (
    <section
      id="sales-growth"
      className="flex min-h-[calc(100svh-64px)] w-full items-center bg-[#141414] py-20 md:py-28 lg:py-32"
    >
      <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20">
        {/* Stage 03 Badge */}
        <div className="mb-2">
          <span className="inline-block rounded-full bg-[#78D400] px-3 py-0.5 text-[11px] font-extrabold tracking-wider text-[#0B0D0A] uppercase">
            {bn ? "ধাপ ০৩ / ০৫" : "STAGE 03 / 05"}
          </span>
        </div>

        {/* Two-Line Bold Heading + Upside Pill */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <h2 className="text-[28px] leading-[1.12] font-extrabold tracking-tight text-white sm:text-[36px] lg:text-[42px]">
            {bn ? (
              <>
                <span className="block">একই ট্রাফিক থেকে</span>
                <span className="mt-0.5 block text-[#78D400]">
                  বিক্রি বাড়ান ১৫–৩০% পর্যন্ত।
                </span>
              </>
            ) : (
              <>
                <span className="block">From the same traffic,</span>
                <span className="mt-0.5 block text-[#78D400]">
                  grow sales by 15–30%.
                </span>
              </>
            )}
          </h2>
          <div className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#78D400]/30 bg-[#78D400]/10 px-4 py-2 text-xs font-bold text-[#A9EC52] sm:text-sm">
            <TrendingUp className="h-4 w-4 text-[#78D400]" />
            <span>
              {bn
                ? "১৫–৩০% অতিরিক্ত সেলস সম্ভাবনা"
                : "15–30% potential revenue lift"}
            </span>
          </div>
        </div>

        {/* Arrowed Flow Line Below Heading */}
        <div className="mt-3 mb-6 flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wide text-white/75 sm:text-sm">
          {flowSteps.map((step, i) => (
            <span key={step} className="inline-flex items-center gap-2">
              <span className={i === 0 ? "text-[#78D400]" : "text-white/80"}>
                {step}
              </span>
              {i < flowSteps.length - 1 && (
                <ArrowRight className="h-3.5 w-3.5 text-[#78D400]" />
              )}
            </span>
          ))}
        </div>

        {/* 2×2 Visual Growth Scope Cards */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* Card 1: Advanced AI Moderation */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#1A1A1A] p-6">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#78D400]">
                  <Bot className="h-4 w-4" />
                  {bn ? "০১ · অ্যাডভান্সড এআই মডারেশন" : "01 · Advanced AI Moderation"}
                </span>
                <h3 className="mt-1.5 text-xl font-bold text-white">
                  {bn
                    ? "রাত-দিন ২৪/৭ ইনবক্স ও কমেন্ট মডারেশন"
                    : "24/7 inbox & comment moderation"}
                </h3>
              </div>
              <span className="rounded-full bg-[#78D400]/15 px-2.5 py-1 text-[11px] font-bold text-[#A9EC52]">
                {bn ? "০ মিসড লিড" : "0 missed leads"}
              </span>
            </div>

            <div className="space-y-2.5 rounded-xl border border-white/[0.08] bg-[#141414] p-4 text-xs">
              <div className="flex items-center justify-between rounded-lg bg-[#1E1E1E] px-3 py-2.5">
                <span className="text-white/85">
                  {bn
                    ? "“রাত ২:১৫ · ঢাকার বাইরে ডেলিভারি হবে?”"
                    : "“2:15 AM · Do you deliver outside Dhaka?”"}
                </span>
                <span className="shrink-0 rounded-full bg-[#78D400]/15 px-2 py-0.5 text-[10px] font-bold text-[#78D400]">
                  {bn ? "অটো রিপ্লাই ✓" : "Auto-replied ✓"}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-[#1E1E1E] px-3 py-2.5">
                <span className="inline-flex items-center gap-1.5 text-white/75">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#78D400]" />
                  {bn
                    ? "স্প্যাম কমেন্ট অটো হাইড · আগ্রহী ক্রেতা পিনড"
                    : "Spam auto-hidden · Warm leads prioritized"}
                </span>
                <span className="font-latin text-[10px] font-bold text-white/50">
                  24/7
                </span>
              </div>
            </div>
          </div>

          {/* Card 2: Old Requests -> Segments & Bulk SMS */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#1A1A1A] p-6">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#78D400]">
                  <Users className="h-4 w-4" />
                  {bn ? "০২ · গ্রুপ ও বাল্ক SMS" : "02 · Segments & Bulk SMS"}
                </span>
                <h3 className="mt-1.5 text-xl font-bold text-white">
                  {bn
                    ? "পুরোনো রিকোয়েস্ট থেকে গ্রুপ করে বাল্ক SMS"
                    : "Group past requests & send bulk SMS"}
                </h3>
              </div>
              <span className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-bold text-white/85">
                {bn ? "৪৮ জন ক্রেতা" : "48 buyers"}
              </span>
            </div>

            <div className="space-y-3 rounded-xl border border-white/[0.08] bg-[#141414] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-white">
                  {bn
                    ? "গ্রুপ: “জামদানি L সাইজ চেয়েছিলেন”"
                    : "Segment: “Requested Jamdani Size L”"}
                </span>
                <span className="rounded-full bg-[#78D400]/15 px-2.5 py-0.5 text-[10px] font-bold text-[#A9EC52]">
                  {bn ? "রিস্টক অ্যালার্ট" : "Restock Alert"}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 rounded-lg bg-[#1E1E1E] px-3 py-2.5 text-xs">
                <span className="truncate text-white/75">
                  {bn
                    ? "“আপনার পছন্দের L সাইজ রিস্টক হয়েছে! আজই অর্ডার করুন...”"
                    : "“Your requested Size L is back in stock! Order today...”"}
                </span>
                <button
                  type="button"
                  onClick={() => setSmsSent((v) => !v)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-bold transition-colors cursor-pointer ${
                    smsSent
                      ? "bg-[#78D400]/20 text-[#A9EC52]"
                      : "bg-[#78D400] text-[#0B0D0A] hover:bg-[#86E600]"
                  }`}
                >
                  <Send className="h-3 w-3" />
                  <span>
                    {smsSent
                      ? bn
                        ? "৪৮ জনে পাঠানো হয়েছে ✓"
                        : "Sent to 48 ✓"
                      : bn
                        ? "বাল্ক SMS পাঠান"
                        : "Send Bulk SMS"}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Card 3: Comment Follow-up -> Order */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#1A1A1A] p-6">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#78D400]">
                  <MessageSquareHeart className="h-4 w-4" />
                  {bn ? "০৩ · কমেন্ট ফলোআপ" : "03 · Comment Follow-up"}
                </span>
                <h3 className="mt-1.5 text-xl font-bold text-white">
                  {bn
                    ? "প্রতিটি পোস্ট কমেন্ট ফলোআপ করে অর্ডার আনুন"
                    : "Turn post comments into confirmed orders"}
                </h3>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-[#141414] p-4 text-xs">
              <div className="rounded-lg bg-[#1E1E1E] px-3 py-2">
                <p className="text-[10px] text-white/45">
                  {bn ? "পোস্ট কমেন্ট" : "Comment"}
                </p>
                <p className="font-bold text-white">
                  {bn ? "“দাম কত আপু?”" : "“Price please?”"}
                </p>
              </div>
              <ArrowRight className="h-4 w-4 text-[#78D400]" />
              <div className="rounded-lg bg-[#1E1E1E] px-3 py-2">
                <p className="text-[10px] text-white/45">
                  {bn ? "অটো ইনবক্স" : "Auto DM"}
                </p>
                <p className="font-bold text-white">
                  {bn ? "ছবি + দাম + ফলোআপ" : "Card + Follow-up"}
                </p>
              </div>
              <ArrowRight className="h-4 w-4 text-[#78D400]" />
              <div className="rounded-lg border border-[#78D400]/35 bg-[#78D400]/12 px-3 py-2">
                <p className="text-[10px] text-[#A9EC52]">
                  {bn ? "কনভার্টেড" : "Converted"}
                </p>
                <p className="font-bold text-[#78D400]">
                  {bn ? "অর্ডার #1045 ✓" : "Order #1045 ✓"}
                </p>
              </div>
            </div>
          </div>

          {/* Card 4: Buying Intent -> Smart FOMO Offer */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#1A1A1A] p-6">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#78D400]">
                  <Flame className="h-4 w-4" />
                  {bn ? "০৪ · বাইং ইন্টেন্ট ও FOMO অফার" : "04 · Intent & FOMO Offers"}
                </span>
                <h3 className="mt-1.5 text-xl font-bold text-white">
                  {bn
                    ? "আগ্রহ বুঝে সময়মতো স্মার্ট FOMO অফার দিন"
                    : "Trigger smart FOMO offers on high buying intent"}
                </h3>
              </div>
              <span className="rounded-full bg-amber-500/15 px-2.5 py-1 font-latin text-[11px] font-bold text-amber-300">
                92% Intent
              </span>
            </div>

            <div className="space-y-3 rounded-xl border border-white/[0.08] bg-[#141414] p-4">
              {/* Intent Progress Bar */}
              <div>
                <div className="mb-1.5 flex items-center justify-between text-[11px]">
                  <span className="text-white/70">
                    {bn
                      ? "নুসরাত · ২ বার দাম ও সাইজ দেখেছেন"
                      : "Nusrat · Checked price & size twice"}
                  </span>
                  <span className="font-bold text-[#78D400]">
                    {bn ? "উচ্চ আগ্রহ" : "High intent"}
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-[92%] rounded-full bg-[#78D400]" />
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-lg border border-[#78D400]/25 bg-[#1F251B] px-3 py-2.5 text-xs">
                <span className="inline-flex items-center gap-1.5 text-[#D5F5A8]">
                  <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#78D400]" />
                  <span>
                    {bn
                      ? "“মাত্র ২টি বাকি! আজ অর্ডার করলে ফ্রি ডেলিভারি”"
                      : "“Only 2 left! Order today for free delivery”"}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => setFomoSent((v) => !v)}
                  className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-bold transition-colors cursor-pointer ${
                    fomoSent
                      ? "bg-[#78D400]/20 text-[#A9EC52]"
                      : "bg-[#78D400] text-[#0B0D0A] hover:bg-[#86E600]"
                  }`}
                >
                  {fomoSent
                    ? bn
                      ? "পাঠানো হয়েছে ✓"
                      : "Sent ✓"
                    : bn
                      ? "অফার দিন"
                      : "Send FOMO"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

