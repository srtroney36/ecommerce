"use client";

import { useState } from "react";
import {
  Activity,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Globe,
  Radio,
  Server,
  Sparkles,
} from "lucide-react";
import type { Lang } from "@/data/content";

interface ScaleWebAdsSectionProps {
  lang: Lang;
}

export function ScaleWebAdsSection({ lang }: ScaleWebAdsSectionProps) {
  const [siteLive, setSiteLive] = useState(true);
  const [capiOn, setCapiOn] = useState(true);
  const bn = lang === "bn";

  const flowSteps = bn
    ? [
        "১ ক্লিকে ওয়েবসাইট",
        "অ্যাডভান্সড পিক্সেল ও CAPI",
        "সার্ভার-সাইড ট্র্যাকিং",
        "কনটেন্ট শিডিউলিং ও স্ট্র্যাটেজি",
      ]
    : [
        "1-Click Website",
        "Advanced Pixel & CAPI",
        "Server-Side Tracking",
        "Content Scheduling & Strategy",
      ];

  const events = [
    { name: "ViewContent", match: "9.2" },
    { name: "AddToCart", match: "9.4" },
    { name: "Purchase (COD + Paid)", match: "9.8" },
  ];

  const schedule = [
    {
      day: bn ? "রবিবার · ৮:০০ PM" : "Sun · 8:00 PM",
      title: bn ? "নতুন জামদানি রিস্টক রিল" : "New Jamdani Restock Reel",
      tag: bn ? "রিচ ও ট্রাফিক" : "Reach",
    },
    {
      day: bn ? "মঙ্গলবার · ৭:৩০ PM" : "Tue · 7:30 PM",
      title: bn ? "কাস্টমার রিভিউ ক্যারোসেল" : "Customer Review Carousel",
      tag: bn ? "আস্থা ও রিটার্গেট" : "Trust",
    },
    {
      day: bn ? "বৃহস্পতিবার · ৯:০০ PM" : "Thu · 9:00 PM",
      title: bn ? "উইকেন্ড FOMO অফার পোস্ট" : "Weekend FOMO Offer Drop",
      tag: bn ? "সেলস কনভার্সন" : "Conversion",
    },
  ];

  return (
    <section
      id="scale-web-ads"
      className="flex min-h-[calc(100svh-64px)] w-full items-center bg-[#141414] py-20 md:py-28 lg:py-32"
    >
      <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20">
        {/* Stage 04 Badge */}
        <div className="mb-2">
          <span className="inline-block rounded-full bg-[#78D400] px-3 py-0.5 text-[11px] font-extrabold tracking-wider text-[#0B0D0A] uppercase">
            {bn ? "ধাপ ০৪ / ০৫" : "STAGE 04 / 05"}
          </span>
        </div>

        {/* Two-Line Bold Heading */}
        <h2 className="text-[28px] leading-[1.12] font-extrabold tracking-tight text-white sm:text-[36px] lg:text-[42px]">
          {bn ? (
            <>
              <span className="block">ফেসবুকে তো অনেক ব্যবসা হলো,</span>
              <span className="mt-0.5 block text-[#78D400]">
                এবার ওয়েবসাইট আর অ্যাডভান্সড অ্যাডস।
              </span>
            </>
          ) : (
            <>
              <span className="block">Mastered Facebook sales?</span>
              <span className="mt-0.5 block text-[#78D400]">
                Scale with website, CAPI &amp; strategy.
              </span>
            </>
          )}
        </h2>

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

        {/* 3 Visual Interactive Cards */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Module 1: 1-Click Website Launch */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#1A1A1A] p-6 lg:col-span-4">
            <div>
              <div className="mb-4 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#78D400]">
                  <Globe className="h-4 w-4" />
                  {bn ? "১ ক্লিকে ওয়েবসাইট" : "1-Click Storefront"}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    siteLive
                      ? "bg-[#78D400]/15 text-[#A9EC52]"
                      : "bg-white/10 text-white/60"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      siteLive ? "bg-[#78D400]" : "bg-white/40"
                    }`}
                  />
                  {siteLive ? (bn ? "লাইভ" : "Live") : bn ? "ড্রাফট" : "Draft"}
                </span>
              </div>

              <h3 className="text-xl font-bold text-white">
                {bn
                  ? "একই ক্যাটালগ থেকে ১ ক্লিকেই নিজের অনলাইন স্টোর"
                  : "Launch your store from the same catalog"}
              </h3>

              {/* Mini Browser Preview */}
              <div className="mt-5 overflow-hidden rounded-xl border border-white/10 bg-[#141414]">
                <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#1F1F1F] px-3 py-2 text-[11px]">
                  <span className="font-latin text-white/70">
                    lumierebeauty.com
                  </span>
                  <span className="text-[#78D400]">SSL ✓</span>
                </div>
                <div className="space-y-2.5 p-3.5 text-xs">
                  <div className="flex items-center justify-between rounded-lg bg-[#1E1E1E] px-3 py-2">
                    <span className="text-white/80">
                      {bn ? "৪২টি পণ্য অটো সিঙ্কড" : "42 products auto-synced"}
                    </span>
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#78D400]" />
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-[#1E1E1E] px-3 py-2">
                    <span className="text-white/80">
                      {bn
                        ? "ওয়েব + মেসেঞ্জার অর্ডার এক তালিকায়"
                        : "Web + Messenger orders unified"}
                    </span>
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#78D400]" />
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSiteLive((v) => !v)}
              className={`mt-5 w-full rounded-full py-2.5 text-xs font-bold transition-colors cursor-pointer ${
                siteLive
                  ? "border border-[#78D400]/40 bg-[#78D400]/15 text-[#A9EC52]"
                  : "bg-[#78D400] text-[#0B0D0A] hover:bg-[#86E600]"
              }`}
            >
              {siteLive
                ? bn
                  ? "ওয়েবসাইট লাইভ আছে ✓"
                  : "Storefront Live ✓"
                : bn
                  ? "১ ক্লিকে ওয়েবসাইট খুলুন"
                  : "Launch Website in 1 Click"}
            </button>
          </div>

          {/* Module 2: Advanced Pixels & Server-Side CAPI */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#1A1A1A] p-6 lg:col-span-4">
            <div>
              <div className="mb-4 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#78D400]">
                  <Server className="h-4 w-4" />
                  {bn ? "পিক্সেল ও সার্ভার-সাইড CAPI" : "Pixel & Server-Side CAPI"}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#78D400]/15 px-2.5 py-0.5 font-latin text-[11px] font-bold text-[#A9EC52]">
                  <Radio className="h-3 w-3" /> 9.6/10
                </span>
              </div>

              <h3 className="text-xl font-bold text-white">
                {bn
                  ? "সহজেই সেটআপ করুন অ্যাডভান্সড পিক্সেল ও CAPI অ্যাডস"
                  : "Effortless advanced Meta Pixel & CAPI setup"}
              </h3>

              {/* Event Match Monitor */}
              <div className="mt-5 space-y-2 rounded-xl border border-white/10 bg-[#141414] p-3.5">
                {events.map((ev) => (
                  <div
                    key={ev.name}
                    className="flex items-center justify-between rounded-lg bg-[#1E1E1E] px-3 py-2 text-xs"
                  >
                    <span className="inline-flex items-center gap-2 font-latin font-semibold text-white/90">
                      <Activity
                        className={`h-3.5 w-3.5 ${
                          capiOn ? "text-[#78D400]" : "text-white/35"
                        }`}
                      />
                      {ev.name}
                    </span>
                    <span className="font-latin text-[11px] font-bold text-[#78D400]">
                      {capiOn ? `${ev.match}/10` : "—"}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setCapiOn((v) => !v)}
              className={`mt-5 w-full rounded-full py-2.5 text-xs font-bold transition-colors cursor-pointer ${
                capiOn
                  ? "border border-[#78D400]/40 bg-[#78D400]/15 text-[#A9EC52]"
                  : "bg-[#78D400] text-[#0B0D0A] hover:bg-[#86E600]"
              }`}
            >
              {capiOn
                ? bn
                  ? "সার্ভার-সাইড CAPI চালু ✓"
                  : "Server-Side CAPI Active ✓"
                : bn
                  ? "পিক্সেল ও CAPI চালু করুন"
                  : "Enable Pixel & CAPI"}
            </button>
          </div>

          {/* Module 3: Content Scheduling & Strategy */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#1A1A1A] p-6 lg:col-span-4">
            <div>
              <div className="mb-4 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#78D400]">
                  <CalendarDays className="h-4 w-4" />
                  {bn ? "কনটেন্ট ও স্ট্র্যাটেজি" : "Content & Strategy"}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-white/80">
                  <Sparkles className="h-3 w-3 text-[#78D400]" />
                  {bn ? "অটো শিডিউল" : "Auto-scheduled"}
                </span>
              </div>

              <h3 className="text-xl font-bold text-white">
                {bn
                  ? "নিয়মিত কনটেন্ট শিডিউলিং ও সেলস স্ট্র্যাটেজি"
                  : "Consistent content scheduling & campaign strategy"}
              </h3>

              {/* Mini Schedule List */}
              <div className="mt-5 space-y-2 rounded-xl border border-white/10 bg-[#141414] p-3.5">
                {schedule.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-lg bg-[#1E1E1E] px-3 py-2.5"
                  >
                    <div className="flex items-center justify-between gap-2 text-[10px]">
                      <span className="text-white/50">{item.day}</span>
                      <span className="rounded-full bg-[#78D400]/15 px-2 py-0.5 font-bold text-[#A9EC52]">
                        {item.tag}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-bold text-white">
                      {item.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between rounded-full border border-white/10 bg-[#141414] px-4 py-2 text-xs text-white/70">
              <span>{bn ? "সাপ্তাহিক ক্যালেন্ডার প্রস্তুত" : "Weekly calendar ready"}</span>
              <span className="font-bold text-[#78D400]">3/3 ✓</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

