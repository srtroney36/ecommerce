"use client";

import { useEffect, useId, useState } from "react";
import Image from "next/image";
import { Check, FileText, Globe, Repeat, Star, Truck } from "lucide-react";
import type { Lang } from "@/data/content";

export type ChannelId = "fb" | "ig" | "wa" | "web";

export function ChannelAppIcon({ id }: { id: ChannelId }) {
  // Unique per instance: a shared gradient id breaks when another copy is hidden (display: none)
  const igGrad = `ig-${useId().replace(/:/g, "")}`;
  switch (id) {
    case "fb":
      return (
        <svg className="h-6 w-6 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="10.5" fill="#1877F2" />
          <path
            d="M15.4 15.1l.45-2.9h-2.78v-1.88c0-.79.39-1.56 1.63-1.56h1.26V6.29s-1.14-.2-2.24-.2c-2.29 0-3.78 1.39-3.78 3.9v2.21H7.4v2.9h2.54v7.02a10.2 10.2 0 0 0 3.13 0V15.1h2.33z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "ig":
      return (
        <svg className="h-6 w-6 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
          <defs>
            <radialGradient id={igGrad} cx="30%" cy="107%" r="150%">
              <stop offset="0%" stopColor="#fdf497" />
              <stop offset="45%" stopColor="#fd5949" />
              <stop offset="60%" stopColor="#d6249f" />
              <stop offset="90%" stopColor="#285AEB" />
            </radialGradient>
          </defs>
          <rect width="24" height="24" rx="6" fill={`url(#${igGrad})`} />
          <rect x="5.5" y="5.5" width="13" height="13" rx="4" fill="none" stroke="#FFFFFF" strokeWidth="1.7" />
          <circle cx="12" cy="12" r="3.2" fill="none" stroke="#FFFFFF" strokeWidth="1.7" />
          <circle cx="15.8" cy="8.2" r="1" fill="#FFFFFF" />
        </svg>
      );
    case "wa":
      return (
        <svg className="h-6 w-6 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-8.66 15l-1.3 4.74 4.86-1.27A10 10 0 1 0 12 2z" fill="#25D366" />
          <path
            d="M16.95 14.37c-.25-.13-1.48-.73-1.71-.81-.23-.08-.4-.13-.57.12-.17.25-.65.81-.79.98-.15.17-.29.19-.54.06-.25-.12-1.06-.39-2.02-1.24-.75-.67-1.25-1.49-1.4-1.74-.15-.25-.02-.38.11-.51.11-.11.25-.29.38-.44.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.12-.57-1.36-.78-1.87-.2-.49-.41-.42-.57-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.09s.9 2.42 1.03 2.59c.12.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.48-.6 1.69-1.19.21-.59.21-1.09.15-1.19-.07-.11-.23-.17-.48-.3z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "web":
      return (
        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0EA5E9] text-white">
          <Globe className="h-4 w-4" strokeWidth={2.2} />
        </span>
      );
  }
}

const BN_NUM = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
const toBn = (n: number) =>
  n
    .toLocaleString("en-US")
    .replace(/\d/g, (d) => BN_NUM[Number(d)]);

/* 4 slim rows: 56px tall + 12px gap → centers at 28 / 96 / 164 / 232, hub at 130 */
const ROW_YS = [28, 96, 164, 232];
const CENTER_Y = 130;
const STEP_MS = 2600;

/**
 * Hero "live console": a message lands from a channel → Open Commerce handles it →
 * an outcome is done. One step at a time so the eye can follow the whole story.
 */
export function HeroFlowConsole({ lang }: { lang: Lang }) {
  const bn = lang === "bn";
  const [step, setStep] = useState(0);
  const [orders, setOrders] = useState(128);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = window.setInterval(() => {
      setStep((s) => (s + 1) % 4);
      setOrders((o) => o + 1);
    }, STEP_MS);
    return () => window.clearInterval(id);
  }, []);

  const inputs: { id: ChannelId; label: string; msg: string }[] = [
    { id: "fb", label: bn ? "ফেসবুক কমেন্ট" : "Facebook", msg: bn ? "“দাম কত আপু?”" : "“Price please?”" },
    { id: "ig", label: bn ? "ইনস্টাগ্রাম" : "Instagram", msg: bn ? "“M সাইজ আছে?”" : "“Size M available?”" },
    { id: "wa", label: bn ? "হোয়াটসঅ্যাপ" : "WhatsApp", msg: bn ? "“ডেলিভারি কবে?”" : "“When's delivery?”" },
    { id: "web", label: bn ? "ওয়েবসাইট" : "Website", msg: bn ? "নতুন অর্ডার ৳১,৪৫০" : "New order ৳1,450" },
  ];

  /* Step i: input i arrives → hub does processes[i] → outputs[i] is done */
  const processes = bn
    ? ["অর্ডার ও ইনভয়েস তৈরি", "কুরিয়ারে বুকিং হচ্ছে", "রিভিউ চাওয়া হচ্ছে", "ফলোআপ সেট হচ্ছে"]
    : ["Creating order & invoice", "Booking courier", "Asking for a review", "Scheduling follow-up"];

  const outputs = [
    { label: bn ? "ইনভয়েস ও ট্র্যাকিং লিংক" : "Invoice & tracking link", icon: FileText },
    { label: bn ? "কুরিয়ার ও প্যাকিং স্লিপ" : "Courier & packing slip", icon: Truck },
    { label: bn ? "কাস্টমার রিভিউ" : "Customer review", icon: Star },
    { label: bn ? "স্মার্ট ফলোআপ" : "Smart follow-up", icon: Repeat },
  ];

  const hub = (
    <div className="relative flex w-full flex-col items-center rounded-[20px] border border-[#78D400]/45 bg-[#1A1F16] px-4 py-5 text-center shadow-[0_0_60px_-10px_rgba(120,212,0,0.35)]">
      <div className="relative">
        <span key={`ping-${step}`} className="oc-hero-ping absolute inset-0 rounded-2xl border-2 border-[#78D400]" aria-hidden="true" />
        <div className="relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#141414]">
          <Image src="/images/brand/icon-dark.png" alt="" width={56} height={56} className="h-12 w-12 object-contain" />
        </div>
      </div>
      <p className="mt-3 font-latin text-[13px] font-bold tracking-wide text-white">Open Commerce</p>
      <p
        key={`proc-${step}`}
        className="oc-hero-fade mt-2.5 inline-flex min-h-[28px] items-center gap-1.5 rounded-full bg-[#78D400] px-3 py-1 text-[12px] font-bold text-[#0B0D0A]"
        aria-live="polite"
      >
        {processes[step]}
      </p>
      <p className="mt-3 text-[11px] text-white/50">
        {bn ? "আজকের অর্ডার" : "Orders today"}{" "}
        <span className="font-latin font-bold text-white tabular-nums">{bn ? toBn(orders) : orders}</span>
      </p>
    </div>
  );

  return (
    <div
      className="relative w-full rounded-[28px] border border-black/10 bg-[#141414] p-4 sm:p-6 md:p-8"
      role="img"
      aria-label={
        bn
          ? "ফেসবুক, ইনস্টাগ্রাম, হোয়াটসঅ্যাপ ও ওয়েবসাইটের মেসেজ ওপেন কমার্সে এসে অর্ডার, কুরিয়ার, ইনভয়েস, রিভিউ ও ফলোআপ হয়ে যায়"
          : "Messages from Facebook, Instagram, WhatsApp and your website flow into Open Commerce and become orders, courier bookings, invoices, reviews and follow-ups"
      }
    >
      {/* Column captions */}
      <div className="mb-4 hidden grid-cols-[220px_1fr_220px_1fr_230px] font-latin text-[12px] font-bold tracking-[0.16em] text-white/45 uppercase md:grid">
        <span className="font-sans tracking-[0.08em]">{bn ? "মেসেজ আসে" : "Comes in"}</span>
        <span />
        <span />
        <span />
        <span className="font-sans tracking-[0.08em]">{bn ? "কাজ হয়ে যায়" : "Gets done"}</span>
      </div>

      {/* Desktop / tablet: 4 → 1 → 4 */}
      <div className="hidden md:grid md:grid-cols-[220px_1fr_220px_1fr_230px] md:items-center">
        <div className="flex flex-col gap-3">
          {inputs.map((item, i) => {
            const active = i === step;
            return (
              <div
                key={item.id}
                className={`flex h-14 items-center gap-3 rounded-2xl border px-3.5 transition-all duration-500 ${
                  active ? "border-[#78D400]/70 bg-[#20261A]" : "border-white/[0.08] bg-[#1C1C1C]"
                }`}
              >
                <ChannelAppIcon id={item.id} />
                <div className="min-w-0 leading-tight">
                  <p className={`truncate text-[11px] ${active ? "text-white/60" : "text-white/40"}`}>{item.label}</p>
                  <p className={`truncate text-[13px] font-semibold ${active ? "text-white" : "text-white/70"}`}>{item.msg}</p>
                </div>
              </div>
            );
          })}
        </div>

        <svg viewBox="0 0 160 260" preserveAspectRatio="none" className="h-[260px] w-full overflow-visible" aria-hidden="true">
          {ROW_YS.map((y, i) => {
            const d = `M 0 ${y} C 85 ${y}, 75 ${CENTER_Y}, 160 ${CENTER_Y}`;
            return (
              <g key={`in-${i}`}>
                <path d={d} fill="none" stroke={i === step ? "rgba(120,212,0,0.35)" : "rgba(255,255,255,0.10)"} strokeWidth="1.5" />
                {i === step && (
                  <path key={`beam-in-${step}`} d={d} pathLength={100} fill="none" stroke="#9BEA2E" strokeWidth="2.5" strokeLinecap="round" className="oc-hero-beam" />
                )}
              </g>
            );
          })}
        </svg>

        {hub}

        <svg viewBox="0 0 160 260" preserveAspectRatio="none" className="h-[260px] w-full overflow-visible" aria-hidden="true">
          {ROW_YS.map((y, i) => {
            const d = `M 0 ${CENTER_Y} C 85 ${CENTER_Y}, 75 ${y}, 160 ${y}`;
            return (
              <g key={`out-${i}`}>
                <path d={d} fill="none" stroke={i === step ? "rgba(120,212,0,0.35)" : "rgba(255,255,255,0.10)"} strokeWidth="1.5" />
                {i === step && (
                  <path key={`beam-out-${step}`} d={d} pathLength={100} fill="none" stroke="#9BEA2E" strokeWidth="2.5" strokeLinecap="round" className="oc-hero-beam oc-hero-beam-late" />
                )}
              </g>
            );
          })}
        </svg>

        <div className="flex flex-col gap-3">
          {outputs.map((item, i) => {
            const Icon = item.icon;
            const active = i === step;
            return (
              <div key={item.label} className="relative flex h-14 items-center gap-3 rounded-2xl border border-white/[0.08] bg-[#1C1C1C] px-3.5">
                {active && (
                  <span key={`done-${step}`} className="oc-hero-done absolute inset-0 rounded-2xl border border-[#78D400]/70 bg-[#20261A]" aria-hidden="true" />
                )}
                <span className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${active ? "oc-hero-done bg-[#78D400] text-[#0B0D0A]" : "bg-white/[0.06] text-[#78D400]"}`}>
                  <Icon className="h-4 w-4" strokeWidth={2.3} />
                </span>
                <span className="relative min-w-0 flex-1 truncate text-[13px] font-semibold text-white/85">{item.label}</span>
                {active && (
                  <span key={`chk-${step}`} className="oc-hero-done relative flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#78D400] text-[#0B0D0A]">
                    <Check className="h-3 w-3" strokeWidth={3.5} />
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile: stacked in → hub → out */}
      <div className="flex flex-col items-stretch gap-3 md:hidden">
        <div className="flex items-center gap-3 rounded-2xl border border-[#78D400]/60 bg-[#20261A] px-3.5 py-3">
          <ChannelAppIcon id={inputs[step].id} />
          <div key={`m-in-${step}`} className="oc-hero-fade min-w-0 leading-tight">
            <p className="truncate text-[11px] text-white/55">{inputs[step].label}</p>
            <p className="truncate text-[14px] font-semibold text-white">{inputs[step].msg}</p>
          </div>
        </div>
        <span className="mx-auto h-5 w-[2px] rounded-full bg-[#78D400]/60" aria-hidden="true" />
        {hub}
        <span className="mx-auto h-5 w-[2px] rounded-full bg-[#78D400]/60" aria-hidden="true" />
        <div className="grid grid-cols-2 gap-2">
          {outputs.map((item, i) => {
            const Icon = item.icon;
            const active = i === step;
            return (
              <div
                key={item.label}
                className={`flex items-center gap-2 rounded-xl border px-2.5 py-2.5 transition-colors duration-500 ${
                  active ? "border-[#78D400]/70 bg-[#20261A]" : "border-white/[0.08] bg-[#1C1C1C]"
                }`}
              >
                <Icon className={`h-4 w-4 shrink-0 ${active ? "text-[#9BEA2E]" : "text-white/40"}`} />
                <span className={`text-[11.5px] leading-tight font-semibold ${active ? "text-white" : "text-white/60"}`}>{item.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
