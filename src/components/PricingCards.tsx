"use client";

import { ArrowRight, BarChart3, Building2, Check, Sparkles } from "lucide-react";
import { useSite } from "@/components/SiteContext";

export function PricingCards() {
  const { lang, openSignup } = useSite();
  const bn = lang === "bn";

  const freeFeatures = bn
    ? [
        "অর্ডার ম্যানেজমেন্ট সিস্টেম (Order MS)",
        "অটো কুরিয়ার বুকিং",
        "সেলস ইনসাইটস ও রিপোর্ট",
      ]
    : [
        "Order Management System (Order MS)",
        "Auto Courier Booking",
        "Sales Insights included",
      ];

  const starterFeatures = bn
    ? [
        "অর্ডার ম্যানেজমেন্ট সিস্টেম (Order MS)",
        "ইউনিফায়েড ইনবক্স (ফেসবুক ও মেসেঞ্জার)",
        "অটো কুরিয়ার বুকিং ও প্রিন্টিং সলিউশন (প্যাকিং লিস্ট + লেবেল)",
        "এজেন্টিক ইনবক্স হ্যান্ডলিংয়ের জন্য ১,০০০ ফ্রি এআই ক্রেডিট",
        "সেলস ইনসাইটস ও রিপোর্ট",
      ]
    : [
        "Order Management System (Order MS)",
        "Unified Inbox (Facebook & Messenger)",
        "Auto Courier Booking & Printing Solution (Pick list + Labels)",
        "1,000 Free AI Credits for agentic inbox handling",
        "Sales Insights included",
      ];

  const growthFeatures = bn
    ? [
        "স্টার্টার প্ল্যানের সব সুবিধা",
        "প্রতি মাসে ৫,০০০ ফ্রি এআই ক্রেডিট",
        "অ্যাডভান্সড এআই মডারেশন",
        "ফ্রি ফার্স্ট-টিয়ার ওয়েবসাইট",
        "কনটেন্ট শিডিউলিং ও কনটেন্ট প্ল্যানার",
        "অ্যাডভান্সড মেটা অ্যাডস (পিক্সেল ও CAPI)",
        "মার্কেটিং রোডম্যাপ বিল্ডার ও সেলস ইনসাইটস",
      ]
    : [
        "Everything in Starter",
        "5,000 Free AI Credits / month",
        "Advanced AI Moderation",
        "Free First-Tier Website included",
        "Content Scheduling & Content Planner",
        "Advanced Meta Ads (Pixel & CAPI)",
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
              <h3 className="text-2xl font-extrabold text-white">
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

            <div className="my-6 border-y border-white/10 py-5">
              <div className="flex items-baseline gap-2">
                <span className="font-latin text-4xl font-extrabold text-white">
                  {bn ? "৳০" : "৳0"}
                </span>
                <span className="text-sm text-[#9AA396]">
                  {bn ? "/ চিরকাল ফ্রি" : "/ forever"}
                </span>
              </div>
              <p className="mt-2 text-xs font-medium text-[#A8B0A4]">
                {bn
                  ? "অর্ডার MS ও অটো কুরিয়ার বুকিং দিয়ে শুরু করুন"
                  : "Order MS & Auto Courier booking out of the box"}
              </p>
            </div>

            <ul className="space-y-3 text-sm text-[#D0D5CE]">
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
            className="mt-8 w-full rounded-full border border-white/25 py-3 text-sm font-bold text-white transition-colors hover:border-[#78D400] hover:text-[#78D400] cursor-pointer"
          >
            {bn ? "ফ্রি শুরু করুন" : "Start Forever Free"}
          </button>
        </div>

        {/* 2. Starter */}
        <div className="flex flex-col justify-between rounded-2xl border border-white/12 bg-[#1A1A1A] p-5 sm:p-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-2xl font-extrabold text-white">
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

            <div className="my-6 border-y border-white/10 py-5">
              <div className="flex items-baseline gap-2">
                <span className="font-latin text-4xl font-extrabold text-white">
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

            <ul className="space-y-3 text-sm text-[#D0D5CE]">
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
            className="mt-8 w-full rounded-full border border-white/25 py-3 text-sm font-bold text-white transition-colors hover:border-[#78D400] hover:bg-[#78D400] hover:text-[#0B0D0A] cursor-pointer"
          >
            {bn ? "১ মাস ফ্রি ট্রায়াল শুরু করুন" : "Start 1-Month Free Trial"}
          </button>
        </div>

        {/* 3. Growth (Highlighted) */}
        <div className="flex flex-col justify-between rounded-2xl border-2 border-[#78D400]/65 bg-[#1D221A] p-5 sm:p-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <h3 className="text-2xl font-extrabold text-white">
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
                ? "ওয়েবসাইট, এআই মডারেশন ও অ্যাডভান্সড অ্যাডসে বিক্রি বাড়াতে"
                : "Full growth stack with AI moderation, free website & CAPI ads"}
            </p>

            <div className="my-6 border-y border-white/10 py-5">
              <div className="flex items-baseline gap-2">
                <span className="font-latin text-4xl font-extrabold text-white">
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

            <ul className="space-y-3 text-sm text-white/90">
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
            className="mt-8 w-full rounded-full bg-[#78D400] py-3 text-sm font-extrabold text-[#0B0D0A] transition-colors hover:bg-[#86E600] cursor-pointer"
          >
            {bn ? "গ্রোথ ফ্রি ট্রায়াল শুরু করুন" : "Start Growth Free Trial"}
          </button>
        </div>
      </div>

      {/* Separate Dedicated Section Below: Business / Custom Plan */}
      <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/10 bg-[#1A1A1A] p-6 sm:p-7 lg:flex-row lg:items-center">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-0.5 text-xs font-bold text-white">
              <Building2 className="h-3.5 w-3.5 text-[#78D400]" />
              {bn ? "বিজনেস / কাস্টম প্ল্যান" : "Business / Custom Plan"}
            </span>
            <span className="text-xs font-semibold text-[#78D400]">
              {bn ? "ওয়ান-টাইম সিস্টেম · কাস্টম" : "One-Time System · Custom"}
            </span>
          </div>
          <h3 className="text-xl font-extrabold text-white">
            {bn
              ? "আপনার ব্র্যান্ডের জন্য সম্পূর্ণ নিজস্ব সিস্টেম চান?"
              : "Own a dedicated one-time system for your brand."}
          </h3>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 pt-0.5 text-xs text-[#A8B0A4] sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-[#78D400]" />
              {bn ? "ওয়ান-টাইম সিস্টেম সেল" : "One-time system purchase"}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-[#78D400]" />
              {bn ? "রিকারিং মেইনটেন্যান্স সাপোর্ট" : "Recurring maintenance"}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-[#78D400]" />
              {bn ? "ব্যবহার অনুযায়ী এআই ক্রেডিট" : "Pay-as-you-use AI credits"}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-[#78D400]" />
              {bn ? "সেলস ইনসাইটস" : "Sales Insights"}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() =>
            openSignup(
              bn ? "বিজনেস / কাস্টম প্ল্যান (ওয়ান-টাইম)" : "Business / Custom Plan"
            )
          }
          className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/20 bg-[#141414] px-6 py-3 text-sm font-bold text-white transition-colors hover:border-[#78D400] hover:text-[#78D400] cursor-pointer"
        >
          <span>{bn ? "সেলস টিমের সাথে কথা বলুন" : "Talk to Sales"}</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      {/* All Plans Include Sales Insights Note */}
      <div className="flex items-center justify-center gap-2 pt-1 text-center text-xs text-[#9AA396] sm:text-sm">
        <BarChart3 className="h-4 w-4 shrink-0 text-[#78D400]" />
        <span>
          {bn
            ? "প্রতিটি প্ল্যানেই (ফ্রি থেকে বিজনেস) সম্পূর্ণ সেলস ইনসাইটস ও রিপোর্ট অন্তর্ভুক্ত।"
            : "Every plan—from Forever Free to Business—includes live Sales Insights."}
        </span>
      </div>
    </div>
  );
}
