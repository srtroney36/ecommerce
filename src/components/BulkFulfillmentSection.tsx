"use client";

import {
  ArrowRight,
  Check,
  CheckCheck,
  CheckCircle2,
  ClipboardList,
  Printer,
  Send,
  Truck,
} from "lucide-react";
import type { Lang } from "@/data/content";

interface BulkFulfillmentSectionProps {
  lang: Lang;
}

export function BulkFulfillmentSection({ lang }: BulkFulfillmentSectionProps) {
  const bn = lang === "bn";

  const flowSteps = bn
    ? [
        "অর্ডার কনফার্ম",
        "কুরিয়ার বুকিং",
        "প্যাকিং লিস্ট",
        "শিপিং লেবেল",
        "সবার কাছে ট্র্যাকিং",
      ]
    : [
        "Confirm All",
        "Book Courier",
        "Packing List",
        "Print Labels",
        "Send to All",
      ];

  const cards = [
    {
      num: "01",
      icon: CheckCircle2,
      titleTop: bn ? "১ ক্লিকে" : "Confirm",
      titleBottom: bn ? "সব কনফার্ম" : "All Orders",
      visual: (
        <div className="flex w-full flex-col gap-2">
          {[
            { id: "#1042", amt: "৳1,530" },
            { id: "#1041", amt: "৳2,200" },
            { id: "#1040", amt: "৳950" },
          ].map((order) => (
            <div
              key={order.id}
              className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-[#1C1C1C] px-3 py-1.5 text-[11px]"
            >
              <span className="font-latin font-bold text-white">
                {order.id}
              </span>
              <span className="font-latin text-[10px] text-white/45">
                {order.amt}
              </span>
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
      icon: Truck,
      titleTop: bn ? "অটো" : "Book",
      titleBottom: bn ? "কুরিয়ার বুক" : "Courier",
      visual: (
        <div className="flex w-full flex-col gap-2.5">
          <div className="flex items-center justify-center gap-1.5">
            {["Steadfast", "Pathao", "RedX"].map((partner, idx) => (
              <span
                key={partner}
                className={`rounded-md px-2 py-1 font-latin text-[10px] font-bold ${
                  idx === 0
                    ? "bg-[#78D400] text-[#0B0D0A]"
                    : "border border-white/10 bg-[#1C1C1C] text-white/45"
                }`}
              >
                {partner}
              </span>
            ))}
          </div>
          <div className="flex items-center justify-between rounded-lg border border-white/10 bg-[#1C1C1C] px-3 py-2">
            <div className="flex items-center gap-2">
              <Truck className="h-4 w-4 text-[#78D400]" />
              <span className="font-latin text-[11px] font-bold text-white">
                #SF-88219
              </span>
            </div>
            <span className="font-latin text-[10px] font-extrabold text-[#78D400]">
              OK ✓
            </span>
          </div>
        </div>
      ),
    },
    {
      num: "03",
      icon: ClipboardList,
      titleTop: bn ? "রেডি" : "Packing",
      titleBottom: bn ? "প্যাকিং লিস্ট" : "List Ready",
      visual: (
        <div className="flex w-full flex-col gap-1.5 text-[11px]">
          {[
            { item: bn ? "জামদানি M" : "Jamdani M", qty: "×2" },
            { item: bn ? "পাঞ্জাবি L" : "Panjabi L", qty: "×1" },
            { item: bn ? "ওড়না" : "Orna", qty: "×3" },
          ].map((row) => (
            <div
              key={row.item}
              className="flex items-center justify-between rounded-lg bg-[#1C1C1C] px-2.5 py-1.5"
            >
              <span className="flex items-center gap-1.5 text-white/85">
                <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded bg-[#78D400]/20 text-[#78D400]">
                  <Check className="h-2.5 w-2.5" strokeWidth={3} />
                </span>
                {row.item}
              </span>
              <span className="font-latin font-extrabold text-[#78D400]">
                {row.qty}
              </span>
            </div>
          ))}
        </div>
      ),
    },
    {
      num: "04",
      icon: Printer,
      titleTop: bn ? "একসাথে" : "Print",
      titleBottom: bn ? "লেবেল প্রিন্ট" : "All Labels",
      visual: (
        <div className="w-full -rotate-1 rounded-lg bg-[#FBF9F5] p-3 text-[#141414] transition-transform duration-300 group-hover:rotate-0">
          <div className="flex items-center justify-between font-latin text-[10px] font-extrabold">
            <span>#1042</span>
            <span className="rounded bg-[#141414] px-1.5 py-0.5 text-[9px] text-[#78D400]">
              COD ৳1,530
            </span>
          </div>
          <div className="mt-2.5 flex h-6 items-stretch justify-between gap-[2px]">
            {[2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 1, 3, 1, 2, 1].map((w, idx) => (
              <span
                key={idx}
                className="bg-[#141414]"
                style={{ width: `${w * 2}px` }}
              />
            ))}
          </div>
          <div className="mt-1.5 flex items-center justify-between font-latin text-[8px] font-bold text-black/60">
            <span>SF-88219</span>
            <span>4×6 THERMAL</span>
          </div>
        </div>
      ),
    },
    {
      num: "05",
      icon: Send,
      titleTop: bn ? "সবার কাছে" : "Send",
      titleBottom: bn ? "ট্র্যাকিং লিংক" : "To Everyone",
      visual: (
        <div className="flex w-full flex-col items-center gap-3">
          <div className="flex -space-x-2">
            {(bn ? ["না", "ই", "শি", "আ"] : ["N", "I", "S", "A"]).map(
              (init) => (
                <span
                  key={init}
                  className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#141414] bg-[#242A20] text-[11px] font-extrabold text-[#A9EC52]"
                >
                  {init}
                </span>
              )
            )}
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#78D400] px-3 py-1 text-[11px] font-extrabold text-[#0B0D0A]">
            <CheckCheck className="h-3.5 w-3.5" strokeWidth={2.5} />
            <span>{bn ? "৪/৪ পাঠানো হয়েছে" : "4/4 Delivered"}</span>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section
      id="bulk-fulfillment"
      className="flex min-h-[calc(100svh-64px)] w-full items-center bg-[#141414] py-20 md:py-28 lg:py-32"
    >
      <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20">
        {/* Stage 02 Badge */}
        <div className="mb-2">
          <span className="inline-block rounded-full bg-[#78D400] px-3 py-0.5 text-[11px] font-extrabold tracking-wider text-[#0B0D0A] uppercase">
            {bn ? "ধাপ ০২ / ০৫" : "STAGE 02 / 05"}
          </span>
        </div>

        {/* Two-Line Bold Heading */}
        <h2 className="text-[28px] leading-[1.12] font-extrabold tracking-tight text-white sm:text-[36px] lg:text-[44px]">
          {bn ? (
            <>
              <span className="block">অর্ডার নেওয়া শেষ?</span>
              <span className="mt-0.5 block text-[#78D400]">
                এবার এক ক্লিকেই সব ডিসপ্যাচ।
              </span>
            </>
          ) : (
            <>
              <span className="block">Orders taken?</span>
              <span className="mt-0.5 block text-[#78D400]">
                Dispatch everything in one click.
              </span>
            </>
          )}
        </h2>

        {/* Arrowed Flow Line Below Heading */}
        <div className="mt-3 mb-10 flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wide text-white/75 sm:text-sm">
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

        {/* 5-Card Connected Pipeline: Prominent Display Titles + Dedicated Visual Space */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <div key={card.num} className="relative flex">
                <div className="group relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#1B1B1B] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#78D400]/55">
                  {/* Subtle top accent bar on hover */}
                  <div className="absolute inset-x-0 top-0 h-[3px] bg-white/10 transition-colors duration-300 group-hover:bg-[#78D400]" />

                  {/* Header: Icon + Oversized Ghost Step Number + Bold Prominent 2-Line Title */}
                  <div className="relative">
                    <div className="mb-4 flex items-start justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#78D400] text-[#0B0D0A] transition-transform duration-300 group-hover:scale-105">
                        <Icon className="h-5 w-5" strokeWidth={2.4} />
                      </span>
                      <span className="font-latin text-[34px] leading-none font-black tracking-tighter text-white/[0.08] select-none transition-colors duration-300 group-hover:text-[#78D400]/25">
                        {card.num}
                      </span>
                    </div>

                    <h3 className="text-[22px] leading-[1.08] font-extrabold tracking-tight text-white xl:text-[25px]">
                      <span className="block">{card.titleTop}</span>
                      <span className="block text-[#78D400]">
                        {card.titleBottom}
                      </span>
                    </h3>
                  </div>

                  {/* Dedicated Visual Frame */}
                  <div className="mt-6 flex h-40 items-center justify-center rounded-xl border border-white/[0.07] bg-[#141414] p-3.5">
                    {card.visual}
                  </div>
                </div>

                {/* Desktop Pipeline Arrow Connector between Cards */}
                {index < cards.length - 1 && (
                  <div className="pointer-events-none absolute top-1/2 -right-3.5 z-10 hidden -translate-y-1/2 lg:flex">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#78D400]/40 bg-[#141414] text-[#78D400]">
                      <ArrowRight className="h-3 w-3" strokeWidth={2.75} />
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
