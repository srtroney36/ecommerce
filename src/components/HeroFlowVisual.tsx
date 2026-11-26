"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  FileText,
  Globe,
  Repeat,
  Star,
  Truck,
} from "lucide-react";
import type { Lang } from "@/data/content";

interface HeroFlowVisualProps {
  lang: Lang;
}

function ChannelAppIcon({ id }: { id: "fb" | "ig" | "wa" | "web" }) {
  switch (id) {
    case "fb":
      return (
        <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="10.5" fill="#1877F2" />
          <path
            d="M15.4 15.1l.45-2.9h-2.78v-1.88c0-.79.39-1.56 1.63-1.56h1.26V6.29s-1.14-.2-2.24-.2c-2.29 0-3.78 1.39-3.78 3.9v2.21H7.4v2.9h2.54v7.02a10.2 10.2 0 0 0 3.13 0V15.1h2.33z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "ig":
      return (
        <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
          <defs>
            <radialGradient id="flowIgGrad" cx="30%" cy="107%" r="150%">
              <stop offset="0%" stopColor="#fdf497" />
              <stop offset="45%" stopColor="#fd5949" />
              <stop offset="60%" stopColor="#d6249f" />
              <stop offset="90%" stopColor="#285AEB" />
            </radialGradient>
          </defs>
          <rect width="24" height="24" rx="6" fill="url(#flowIgGrad)" />
          <rect
            x="5.5"
            y="5.5"
            width="13"
            height="13"
            rx="4"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.7"
          />
          <circle
            cx="12"
            cy="12"
            r="3.2"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.7"
          />
          <circle cx="15.8" cy="8.2" r="1" fill="#FFFFFF" />
        </svg>
      );
    case "wa":
      return (
        <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M12 2a10 10 0 0 0-8.66 15l-1.3 4.74 4.86-1.27A10 10 0 1 0 12 2z"
            fill="#25D366"
          />
          <path
            d="M16.95 14.37c-.25-.13-1.48-.73-1.71-.81-.23-.08-.4-.13-.57.12-.17.25-.65.81-.79.98-.15.17-.29.19-.54.06-.25-.12-1.06-.39-2.02-1.24-.75-.67-1.25-1.49-1.4-1.74-.15-.25-.02-.38.11-.51.11-.11.25-.29.38-.44.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.12-.57-1.36-.78-1.87-.2-.49-.41-.42-.57-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.09s.9 2.42 1.03 2.59c.12.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.48-.6 1.69-1.19.21-.59.21-1.09.15-1.19-.07-.11-.23-.17-.48-.3z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "web":
      return (
        <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0EA5E9] text-white">
          <Globe className="h-3.5 w-3.5" strokeWidth={2.2} />
        </span>
      );
  }
}

export function HeroFlowVisual({ lang }: HeroFlowVisualProps) {
  const [procIdx, setProcIdx] = useState(0);
  const bn = lang === "bn";

  const processes = bn
    ? [
        "ইউনিফায়েড ইনবক্স",
        "এআই মডারেশন ও চ্যাট",
        "অর্ডার ও স্টক সিঙ্ক",
        "অটো কুরিয়ার ও লেবেল",
        "রিভিউ ও ফলোআপ",
      ]
    : [
        "Unified Inbox",
        "AI Chat & Moderation",
        "Order & Stock Sync",
        "Auto Courier & Labels",
        "Reviews & Follow-up",
      ];

  useEffect(() => {
    const id = window.setInterval(() => {
      setProcIdx((prev) => (prev + 1) % processes.length);
    }, 2200);
    return () => window.clearInterval(id);
  }, [processes.length]);

  const inputs: { id: "fb" | "ig" | "wa" | "web"; label: string }[] = [
    { id: "fb", label: bn ? "ফেসবুক" : "Facebook" },
    { id: "ig", label: bn ? "ইনস্টাগ্রাম" : "Instagram" },
    { id: "wa", label: bn ? "হোয়াটসঅ্যাপ" : "WhatsApp" },
    { id: "web", label: bn ? "ওয়েবসাইট" : "Website" },
  ];

  const outputs = [
    {
      id: "courier",
      label: bn ? "কুরিয়ার ও প্যাকিং স্লিপ" : "Courier & Packing Slip",
      icon: Truck,
    },
    {
      id: "inv",
      label: bn ? "ইনভয়েস ও ট্র্যাকিং লিংক" : "Invoice & Tracking Link",
      icon: FileText,
    },
    { id: "rev", label: bn ? "কাস্টমার রিভিউ" : "Get Review", icon: Star },
    { id: "fup", label: bn ? "স্মার্ট ফলোআপ" : "Follow-up", icon: Repeat },
  ];

  // Exact Y centers for 4 slim rows (height 44px + gap 12px => total 212px)
  const rowYs = [22, 78, 134, 190];
  const centerY = 106;

  return (
    <section className="flex min-h-[calc(100svh-64px)] w-full items-center bg-[#141414] py-20 md:py-28 lg:py-32">
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-8">
      {/* Desktop / Tablet Sleek 4-to-1-to-4 Curved Flow */}
      <div className="hidden md:grid md:grid-cols-[190px_1fr_188px_1fr_210px] md:items-center">
        {/* LEFT: 4 Channel Inputs with Official App Icons */}
        <div className="flex flex-col gap-3">
          {inputs.map((item) => (
            <div
              key={item.id}
              className="flex h-[44px] items-center gap-3 rounded-xl border border-white/10 bg-[#1A1A1A] px-3.5 text-xs font-semibold text-white/90"
            >
              <ChannelAppIcon id={item.id} />
              <span className="truncate">{item.label}</span>
            </div>
          ))}
        </div>

        {/* LEFT GREYED PATHS + GREEN PULSES MOVING IN (LEFT -> CENTER) */}
        <svg
          viewBox="0 0 180 212"
          preserveAspectRatio="none"
          className="h-[212px] w-full overflow-visible"
          aria-hidden="true"
        >
          {rowYs.map((y, idx) => {
            const d = `M 0 ${y} C 95 ${y}, 85 ${centerY}, 180 ${centerY}`;
            return (
              <g key={`in-${idx}`}>
                <path
                  d={d}
                  fill="none"
                  stroke="rgba(255,255,255,0.14)"
                  strokeWidth="1.4"
                />
                <path
                  d={d}
                  pathLength={100}
                  fill="none"
                  stroke="#78D400"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="oc-beam-in"
                  style={{ animationDelay: `${idx * 0.55}s` }}
                />
              </g>
            );
          })}
        </svg>

        {/* CENTER: Open Commerce Hub + Cycling Process */}
        <div className="relative flex flex-col items-center">
          <div className="flex w-full flex-col items-center rounded-2xl border border-[#78D400]/40 bg-[#1B1F19] px-4 py-4 text-center">
            <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#141414]">
              <Image
                src="/images/brand/icon-dark.png"
                alt="Open Commerce"
                width={48}
                height={48}
                className="h-11 w-11 object-contain"
              />
            </div>
            <p className="mt-2.5 font-latin text-xs font-bold tracking-wide text-white">
              Open Commerce
            </p>
            <div className="mt-2 flex min-h-[24px] items-center justify-center rounded-full border border-[#78D400]/30 bg-[#78D400]/12 px-2.5 py-0.5 text-[10.5px] font-semibold text-[#A9EC52]">
              {processes[procIdx]}
            </div>
          </div>
        </div>

        {/* RIGHT GREYED PATHS + GREEN PULSES MOVING OUT (CENTER -> RIGHT) */}
        <svg
          viewBox="0 0 180 212"
          preserveAspectRatio="none"
          className="h-[212px] w-full overflow-visible"
          aria-hidden="true"
        >
          {rowYs.map((y, idx) => {
            const d = `M 0 ${centerY} C 95 ${centerY}, 85 ${y}, 180 ${y}`;
            return (
              <g key={`out-${idx}`}>
                <path
                  d={d}
                  fill="none"
                  stroke="rgba(255,255,255,0.14)"
                  strokeWidth="1.4"
                />
                <path
                  d={d}
                  pathLength={100}
                  fill="none"
                  stroke="#78D400"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="oc-beam-out"
                  style={{ animationDelay: `${1.15 + idx * 0.55}s` }}
                />
              </g>
            );
          })}
        </svg>

        {/* RIGHT: 4 Automated Outputs */}
        <div className="flex flex-col gap-3">
          {outputs.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="flex h-[44px] items-center gap-2.5 rounded-xl border border-white/10 bg-[#1A1A1A] px-3.5 text-xs font-semibold text-white/90"
              >
                <Icon className="h-4 w-4 shrink-0 text-[#78D400]" />
                <span className="truncate">{item.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile Compact Flow */}
      <div className="flex flex-col items-center gap-3 md:hidden">
        <div className="flex flex-wrap justify-center gap-2">
          {inputs.map((item) => (
            <span
              key={item.id}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#1A1A1A] px-3 py-1.5 text-xs font-semibold text-white/90"
            >
              <ChannelAppIcon id={item.id} />
              {item.label}
            </span>
          ))}
        </div>
        <div className="h-5 w-[1.5px] bg-[#78D400]/50" />
        <div className="inline-flex items-center gap-2.5 rounded-2xl border border-[#78D400]/40 bg-[#1B1F19] px-4 py-2.5">
          <Image
            src="/images/brand/icon-dark.png"
            alt="Open Commerce"
            width={28}
            height={28}
            className="h-7 w-7 rounded-lg"
          />
          <span className="text-xs font-bold text-[#A9EC52]">
            {processes[procIdx]}
          </span>
        </div>
        <div className="h-5 w-[1.5px] bg-[#78D400]/50" />
        <div className="flex flex-wrap justify-center gap-2">
          {outputs.map((item) => (
            <span
              key={item.id}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#1A1A1A] px-3 py-1.5 text-xs font-semibold text-white/90"
            >
              <item.icon className="h-3.5 w-3.5 text-[#78D400]" />
              {item.label}
            </span>
          ))}
        </div>
      </div>
      </div>
    </section>
  );
}
