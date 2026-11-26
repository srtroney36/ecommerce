"use client";

import { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Bot,
  CheckCircle2,
  FileText,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Truck,
  UserCheck,
} from "lucide-react";
import type { Lang } from "@/data/content";

interface AgenticOperationSectionProps {
  lang: Lang;
}

type SkillKey = "moderation" | "chat" | "order" | "courier" | "followup";

export function AgenticOperationSection({
  lang,
}: AgenticOperationSectionProps) {
  const [enabled, setEnabled] = useState<Record<SkillKey, boolean>>({
    moderation: true,
    chat: true,
    order: true,
    courier: true,
    followup: true,
  });
  const bn = lang === "bn";

  const toggleSkill = (key: SkillKey) => {
    setEnabled((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const flowSteps = bn
    ? [
        "নলেজ বেস ও ট্রেনিং",
        "কমেন্ট ও ইনবক্স মডারেশন",
        "অটো চ্যাট ও অর্ডার",
        "কুরিয়ার বুকিং",
        "ট্র্যাকিং ও ফলোআপ",
      ]
    : [
        "Knowledge Base & Training",
        "Comment & Inbox Moderation",
        "Auto Chat & Order",
        "Courier Booking",
        "Tracking & Follow-up",
      ];

  const kbSources = bn
    ? [
        "পণ্য, দাম ও স্টক",
        "ডেলিভারি ও রিটার্ন পলিসি",
        "ব্র্যান্ডের কথা বলার ধরন",
        "অফার ও সাধারণ প্রশ্ন (FAQ)",
      ]
    : [
        "Products, Prices & Stock",
        "Delivery & Return Policy",
        "Brand Tone & Style",
        "Offers & Shop FAQs",
      ];

  const skills: { key: SkillKey; icon: typeof Bot; label: string }[] = [
    {
      key: "moderation",
      icon: ShieldCheck,
      label: bn
        ? "ফেসবুক কমেন্ট ও ইনবক্স মডারেশন"
        : "FB Comment & Inbox Moderation",
    },
    {
      key: "chat",
      icon: MessageSquare,
      label: bn
        ? "কাস্টমার চ্যাট ও প্রোডাক্ট সাজেশন"
        : "Customer Chat & Product Suggestions",
    },
    {
      key: "order",
      icon: FileText,
      label: bn
        ? "অটো অর্ডার গ্রহণ ও ইনভয়েস পাঠানো"
        : "Auto Order Capture & Invoicing",
    },
    {
      key: "courier",
      icon: Truck,
      label: bn
        ? "অটো কুরিয়ার বুকিং ও ট্র্যাকিং"
        : "Auto Courier Booking & Tracking",
    },
    {
      key: "followup",
      icon: Sparkles,
      label: bn
        ? "ফলোআপ, FOMO অফার ও রিভিউ সংগ্রহ"
        : "Follow-ups, FOMO Offers & Reviews",
    },
  ];

  const feedItems: {
    skill: SkillKey;
    time: string;
    tag: string;
    text: string;
    accent?: boolean;
  }[] = [
    {
      skill: "moderation",
      time: bn ? "রাত ২:১৪" : "02:14 AM",
      tag: bn ? "কমেন্ট মডারেশন" : "Comment Moderated",
      text: bn
        ? "পোস্টের “দাম কত?” কমেন্টে রিপ্লাই দিয়ে ইনবক্সে প্রোডাক্ট কার্ড পাঠানো হয়েছে।"
        : "Replied to “Price please?” comment and sent live product card in DM.",
    },
    {
      skill: "chat",
      time: bn ? "রাত ২:১৫" : "02:15 AM",
      tag: bn ? "অটো চ্যাট" : "Chat Handled",
      text: bn
        ? "সাইজ M স্টক যাচাই ও ঢাকার ডেলিভারি চার্জ জানিয়ে ঠিকানা সংগ্রহ সম্পন্ন।"
        : "Verified size M stock, shared Dhaka delivery fee, and collected address.",
    },
    {
      skill: "order",
      time: bn ? "রাত ২:১৬" : "02:16 AM",
      tag: bn ? "অর্ডার #1048" : "Order #1048 Placed",
      text: bn
        ? "অর্ডার কনফার্ম, স্টক আপডেট এবং অটো ইনভয়েস (৳১,৫৩০) পাঠানো হয়েছে।"
        : "Confirmed order, updated stock, and sent auto-invoice (৳1,530).",
      accent: true,
    },
    {
      skill: "courier",
      time: bn ? "রাত ২:১৬" : "02:16 AM",
      tag: bn ? "কুরিয়ার বুকড" : "Courier Booked",
      text: bn
        ? "Steadfast #SF-88240 বুকিং সম্পন্ন এবং প্যাকিং লিস্টে যুক্ত হয়েছে।"
        : "Booked Steadfast #SF-88240 and added parcel to morning pick list.",
    },
    {
      skill: "followup",
      time: bn ? "রাত ২:১৮" : "02:18 AM",
      tag: bn ? "ফলোআপ ও রিভিউ" : "Follow-up & Review",
      text: bn
        ? "আগ্রহী ক্রেতাকে FOMO অফার এবং ডেলিভার্ড অর্ডারে রিভিউ রিকোয়েস্ট সিডিউল করা হয়েছে।"
        : "Triggered FOMO nudge for warm lead and scheduled post-delivery review.",
    },
  ];

  const activeCount = Object.values(enabled).filter(Boolean).length;

  return (
    <section
      id="agentic-operation"
      className="flex min-h-[calc(100svh-64px)] w-full items-center bg-[#141414] py-20 md:py-28 lg:py-32"
    >
      <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20">
        {/* Stage 05 Badge */}
        <div className="mb-2">
          <span className="inline-block rounded-full bg-[#78D400] px-3 py-0.5 text-[11px] font-extrabold tracking-wider text-[#0B0D0A] uppercase">
            {bn ? "ধাপ ০৫ / ০৫" : "STAGE 05 / 05"}
          </span>
        </div>

        {/* Two-Line Bold Heading */}
        <h2 className="text-[28px] leading-[1.12] font-extrabold tracking-tight text-white sm:text-[36px] lg:text-[42px]">
          {bn ? (
            <>
              <span className="block">পুরো ব্যবসা চলুক অটোপাইলটে,</span>
              <span className="mt-0.5 block text-[#78D400]">
                এজেন্টিক অপারেশনে।
              </span>
            </>
          ) : (
            <>
              <span className="block">Run your entire business</span>
              <span className="mt-0.5 block text-[#78D400]">
                on Agentic autopilot.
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

        {/* 2-Pane Agentic Autopilot Command Center */}
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#1A1A1A]">
          {/* Knowledge Base & Training Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#1F1F1F] px-5 py-3.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#78D400]">
                <BookOpen className="h-4 w-4" />
                <span>
                  {bn ? "নলেজ বেস ও এআই ট্রেনিং:" : "Knowledge Base & Training:"}
                </span>
              </span>
              {kbSources.map((src) => (
                <span
                  key={src}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#141414] px-3 py-1 text-[11px] font-medium text-white/85"
                >
                  <CheckCircle2 className="h-3 w-3 text-[#78D400]" />
                  <span>{src}</span>
                </span>
              ))}
            </div>
            <span className="rounded-full bg-[#78D400]/15 px-3 py-1 text-[11px] font-bold text-[#A9EC52]">
              {bn ? "ট্রেইনড ও সিঙ্কড ✓" : "Trained & Synced ✓"}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* LEFT: Toggleable Autonomous Skills */}
            <div className="flex flex-col justify-between border-b border-white/[0.08] bg-[#171717] p-5 sm:p-6 lg:col-span-5 lg:border-r lg:border-b-0">
              <div>
                <div className="mb-5 flex items-center justify-between border-b border-white/[0.08] pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#78D400] text-[#0B0D0A]">
                      <Bot className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-white">
                        {bn ? "ওপেন কমার্স এআই এজেন্ট" : "Open Commerce AI Agent"}
                      </p>
                      <p className="text-[11px] text-[#78D400]">
                        {bn
                          ? `${activeCount}/৫টি অটোমেশন চালু · ২৪/৭ সক্রিয়`
                          : `${activeCount}/5 automations active · 24/7`}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5">
                  {skills.map((skill) => {
                    const Icon = skill.icon;
                    const isOn = enabled[skill.key];
                    return (
                      <button
                        key={skill.key}
                        type="button"
                        onClick={() => toggleSkill(skill.key)}
                        aria-pressed={isOn}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-all cursor-pointer ${
                          isOn
                            ? "border-[#78D400]/35 bg-[#1F241C] text-white"
                            : "border-white/[0.07] bg-[#141414] text-white/50 hover:border-white/20"
                        }`}
                      >
                        <span className="inline-flex items-center gap-2.5 text-xs font-semibold sm:text-sm">
                          <Icon
                            className={`h-4 w-4 shrink-0 ${
                              isOn ? "text-[#78D400]" : "text-white/35"
                            }`}
                          />
                          <span>{skill.label}</span>
                        </span>
                        <span
                          className={`inline-flex h-5 w-9 shrink-0 items-center rounded-full p-0.5 transition-colors ${
                            isOn ? "bg-[#78D400]" : "bg-white/15"
                          }`}
                        >
                          <span
                            className={`h-4 w-4 rounded-full bg-[#0B0D0A] transition-transform ${
                              isOn ? "translate-x-4" : "translate-x-0"
                            }`}
                          />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 flex items-center gap-2 rounded-xl border border-white/[0.08] bg-[#141414] px-4 py-3 text-xs text-white/70">
                <UserCheck className="h-4 w-4 shrink-0 text-[#78D400]" />
                <span>
                  {bn
                    ? "বিশেষ অনুরোধে এজেন্ট আপনাকে জানাবে—১ ক্লিকেই নিজে দায়িত্ব নিন।"
                    : "Edge cases escalate to you—step in personally with 1 click anytime."}
                </span>
              </div>
            </div>

            {/* RIGHT: Live Autonomous Activity Stream */}
            <div className="bg-[#151515] p-5 sm:p-6 lg:col-span-7">
              <div className="mb-5 flex items-center justify-between border-b border-white/[0.08] pb-4">
                <span className="text-xs font-bold tracking-wider text-white/75 uppercase">
                  {bn ? "লাইভ অটোপাইলট অ্যাক্টিভিটি" : "Live Autopilot Activity"}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#78D400]/15 px-3 py-0.5 text-[11px] font-bold text-[#A9EC52]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#78D400]" />
                  {bn ? "চলমান" : "Running"}
                </span>
              </div>

              <div className="space-y-3">
                {feedItems.map((item) => {
                  const isOn = enabled[item.skill];
                  return (
                    <div
                      key={item.tag}
                      className={`flex items-start justify-between gap-4 rounded-xl border p-4 transition-all ${
                        !isOn
                          ? "border-white/[0.05] bg-[#191919]/40 opacity-35"
                          : item.accent
                            ? "border-[#78D400]/40 bg-[#1F251B]"
                            : "border-white/[0.08] bg-[#1B1B1B]"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isOn ? "text-[#78D400]" : "text-white/30"
                          }`}
                        />
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-bold text-white">
                              {item.tag}
                            </span>
                            <span className="text-[11px] text-white/40">
                              · {item.time}
                            </span>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-white/75">
                            {item.text}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

