"use client";

import { BarChart3, Check, Sparkles } from "lucide-react";
import { useSite } from "@/components/SiteContext";

export function PricingCards() {
  const { lang, openSignup } = useSite();
  const bn = lang === "bn";

  const freeFeatures = bn
    ? [
        "অর্ডার ম্যানেজমেন্ট",
        "কুরিয়ারে অর্ডার পাঠানো",
        "সেলস ইনসাইটস ও রিপোর্ট",
      ]
    : [
        "Order Management",
        "Send Orders to Courier",
        "Sales Insights included",
      ];

  const starterFeatures = bn
    ? [
        "অর্ডার ম্যানেজমেন্ট",
        "এক ইনবক্সে সব চ্যাট (ফেসবুক ও মেসেঞ্জার)",
        "কুরিয়ারে অর্ডার পাঠানো ও প্রিন্টিং সলিউশন (প্যাকিং লিস্ট + লেবেল)",
        "এআই দিয়ে ইনবক্স সামলানোর জন্য ১,০০০ ফ্রি এআই ক্রেডিট",
        "সেলস ইনসাইটস ও রিপোর্ট",
      ]
    : [
        "Order Management",
        "Unified Inbox (Facebook & Messenger)",
        "Send Orders to Courier & Printing (Pick list + Labels)",
        "1,000 Free AI Credits to handle inbox with AI",
        "Sales Insights included",
      ];

  const growthFeatures = bn
    ? [
        "স্টার্টার প্ল্যানের সব সুবিধা",
        "প্রতি মাসে ৫,০০০ ফ্রি এআই ক্রেডিট",
        "এআই দিয়ে কমেন্ট ও ইনবক্স সামলানো",
        "ফ্রি ফার্স্ট-টিয়ার ওয়েবসাইট",
        "কনটেন্ট শিডিউলিং ও কনটেন্ট প্ল্যানার",
        "উন্নত মেটা বিজ্ঞাপন ট্র্যাকিং",
        "মার্কেটিং রোডম্যাপ বিল্ডার ও সেলস ইনসাইটস",
      ]
    : [
        "Everything in Starter",
        "5,000 Free AI Credits / month",
        "AI Comment & Inbox Handling",
        "Free First-Tier Website included",
        "Content Scheduling & Content Planner",
        "Smart Meta Ad Tracking",
        "Marketing Roadmap Builder + Sales Insights",
      ];

  return (
    <div className="space-y-4">
      {/* Main 3-Column Row: Forever Free | Starter | Growth */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* 1. Forever Free */}
        <div className="flex flex-col justify-between rounded-2xl border border-white/12 bg-[#1A1A1A] p-5 sm:p-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-[22px] font-bold text-white">
                {bn ? "চিরকাল ফ্রি" : "Forever Free"}
              </h3>
              <span className="rounded-full border border-[#78D400]/30 bg-[#78D400]/10 px-3 py-1 text-xs font-semibold text-[#A9EC52]">
                {bn ? "কোনো কার্ড লাগবে না" : "No card needed"}
              </span>
            </div>
            <p className="mt-1.5 text-sm text-[#9AA396]">
              {bn
                ? "বিনা খরচে অর্ডার ও কুরিয়ার শুরু করার জন্য"
                : "Get started with orders and auto courier for free"}
            </p>

            <div className="my-4 border-y border-white/10 py-4">
              <div className="flex items-baseline gap-2">
                <span className="font-latin text-[34px] font-extrabold text-white">
                  {bn ? "৳০" : "৳0"}
                </span>
                <span className="text-sm text-[#9AA396]">
                  {bn ? "/ চিরকাল ফ্রি" : "/ forever"}
                </span>
              </div>
              <p className="mt-2 text-xs font-medium text-[#A8B0A4]">
                {bn
                  ? "অর্ডার ম্যানেজমেন্ট ও কুরিয়ারে অর্ডার পাঠানো দিয়ে শুরু করুন"
                  : "Start with Order Management & sending orders to courier"}
              </p>
            </div>

            <ul className="space-y-2 text-[13.5px] text-[#D0D5CE]">
              {freeFeatures.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#78D400]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={() => openSignup(bn ? "চিরকাল ফ্রি" : "Forever Free")}
            className="mt-6 w-full rounded-full border border-white/25 py-3 text-sm font-bold text-white transition-colors hover:border-[#78D400] hover:text-[#78D400] cursor-pointer"
          >
            {bn ? "ফ্রি শুরু করুন" : "Start Forever Free"}
          </button>
        </div>

        {/* 2. Starter */}
        <div className="flex flex-col justify-between rounded-2xl border border-white/12 bg-[#1A1A1A] p-5 sm:p-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-[22px] font-bold text-white">
                {bn ? "স্টার্টার" : "Starter"}
              </h3>
              <span className="rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 text-xs font-semibold text-white/85">
                {bn ? "১ মাস ফ্রি ট্রায়াল" : "1-Month Free Trial"}
              </span>
            </div>
            <p className="mt-1.5 text-sm text-[#9AA396]">
              {bn
                ? "ইনবক্স, অর্ডার ও অটো কুরিয়ারে দৈনন্দিন ব্যবসার জন্য"
                : "For shops automating inbox, orders, courier & printing"}
            </p>

            <div className="my-4 border-y border-white/10 py-4">
              <div className="flex items-baseline gap-2">
                <span className="font-latin text-[34px] font-extrabold text-white">
                  {bn ? "৳২,০০০" : "৳2,000"}
                </span>
                <span className="text-sm text-[#9AA396]">
                  {bn ? "/ প্রতি মাসে" : "/ month"}
                </span>
              </div>
              <p className="mt-2 text-xs font-medium text-[#A9EC52]">
                {bn
                  ? "১ মাস ফ্রি ট্রায়াল · ১,০০০ ফ্রি এআই ক্রেডিট (ইনবক্স)"
                  : "1-month free trial · 1,000 free AI credits (inbox only)"}
              </p>
            </div>

            <ul className="space-y-2 text-[13.5px] text-[#D0D5CE]">
              {starterFeatures.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#78D400]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={() =>
              openSignup(bn ? "স্টার্টার (৳২,০০০/মাস)" : "Starter (৳2,000/mo)")
            }
            className="mt-6 w-full rounded-full border border-white/25 py-3 text-sm font-bold text-white transition-colors hover:border-[#78D400] hover:bg-[#78D400] hover:text-[#0B0D0A] cursor-pointer"
          >
            {bn ? "১ মাস ফ্রি ট্রায়াল শুরু করুন" : "Start 1-Month Free Trial"}
          </button>
        </div>

        {/* 3. Growth (Highlighted) */}
        <div className="flex flex-col justify-between rounded-2xl border-2 border-[#78D400]/65 bg-[#1D221A] p-5 sm:p-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <h3 className="text-[22px] font-bold text-white">
                  {bn ? "গ্রোথ" : "Growth"}
                </h3>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#78D400] px-2.5 py-0.5 text-[11px] font-extrabold text-[#0B0D0A]">
                  <Sparkles className="h-3 w-3" />
                  {bn ? "জনপ্রিয়" : "Popular"}
                </span>
              </div>
              <span className="rounded-full border border-[#78D400]/35 bg-[#78D400]/12 px-3 py-1 text-xs font-semibold text-[#A9EC52]">
                {bn ? "১ মাস ফ্রি ট্রায়াল" : "1-Month Free Trial"}
              </span>
            </div>
            <p className="mt-1.5 text-sm text-[#B2BAB0]">
              {bn
                ? "ওয়েবসাইট, এআই দিয়ে কমেন্ট ও ইনবক্স সামলানো এবং বিজ্ঞাপনে বিক্রি বাড়াতে"
                : "Grow faster with AI comment & inbox handling, free website & ad tracking"}
            </p>

            <div className="my-4 border-y border-white/10 py-4">
              <div className="flex items-baseline gap-2">
                <span className="font-latin text-[34px] font-extrabold text-white">
                  {bn ? "৳৫,০০০" : "৳5,000"}
                </span>
                <span className="text-sm text-[#B2BAB0]">
                  {bn ? "/ প্রতি মাসে" : "/ month"}
                </span>
              </div>
              <p className="mt-2 text-xs font-medium text-[#A9EC52]">
                {bn
                  ? "৫,০০০ এআই ক্রেডিট + ফ্রি ওয়েবসাইট + মার্কেটিং রোডম্যাপ"
                  : "5,000 AI credits + Free website + Marketing roadmap"}
              </p>
            </div>

            <ul className="space-y-2 text-[13.5px] text-white/90">
              {growthFeatures.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#78D400]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={() =>
              openSignup(bn ? "গ্রোথ (৳৫,০০০/মাস)" : "Growth (৳5,000/mo)")
            }
            className="mt-6 w-full rounded-full bg-[#78D400] py-3 text-sm font-extrabold text-[#0B0D0A] transition-colors hover:bg-[#86E600] cursor-pointer"
          >
            {bn ? "গ্রোথ ফ্রি ট্রায়াল শুরু করুন" : "Start Growth Free Trial"}
          </button>
        </div>
      </div>

      {/* All Plans Include Sales Insights Note */}
      <div className="flex items-center justify-center gap-2 pt-1 text-center text-xs text-[#9AA396] sm:text-sm">
        <BarChart3 className="h-4 w-4 shrink-0 text-[#78D400]" />
        <span>
          {bn
            ? "প্রতিটি প্ল্যানেই সম্পূর্ণ সেলস ইনসাইটস ও রিপোর্ট অন্তর্ভুক্ত।"
            : "Every plan includes live Sales Insights."}
        </span>
      </div>
    </div>
  );
}
