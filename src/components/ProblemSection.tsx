"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowDownRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  MessageCircle,
  NotebookPen,
  Truck,
} from "lucide-react";
import { PROBLEM_BANK, type Lang, type ProblemCategory } from "@/data/content";

interface ProblemSectionProps {
  lang: Lang;
}

export function ProblemSection({ lang }: ProblemSectionProps) {
  const [filter, setFilter] = useState<ProblemCategory>("all");
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const bn = lang === "bn";

  const problems = PROBLEM_BANK[lang];
  const filtered = problems.filter(
    (item) => filter === "all" || item.category === filter
  );
  const activeProblem =
    filtered.find((item) => problems.indexOf(item) === selectedIdx) ??
    filtered[0] ??
    problems[0];

  const filterTabs: { key: ProblemCategory; label: string }[] = [
    { key: "all", label: bn ? "সব সমস্যা" : "All Problems" },
    { key: "inbox", label: bn ? "ইনবক্স ও মেসেজ" : "Inbox & Messages" },
    { key: "order", label: bn ? "অর্ডার ও কুরিয়ার" : "Orders & Courier" },
    { key: "growth", label: bn ? "কাস্টমার ও ফলোআপ" : "Customers & Follow-ups" },
  ];

  const painScenes = [
    {
      icon: NotebookPen,
      title: bn ? "অর্ডার খাতায়।" : "Orders in notebooks.",
      desc: bn
        ? "প্রতিটি অর্ডার খাতায় বা আলাদা নোটে লিখে রাখতে হচ্ছে। পরে কাস্টমার ফোন করলে পাতা উল্টে খুঁজতে হয়।"
        : "Writing every order by hand or in scattered notes—then flipping through pages whenever a buyer calls.",
      meta: bn ? "সমস্যা ০৩ · ম্যানুয়াল অর্ডার নোট" : "Problem 03 · Manual order notes",
    },
    {
      icon: MessageCircle,
      title: bn ? "ঠিকানা মেসেঞ্জারে।" : "Addresses in Messenger.",
      desc: bn
        ? "কে কোন সাইজ চেয়েছিলেন, ঠিকানা আর ফোন নম্বর কী ছিল—সব শত শত মেসেজের ভিড়ে চাপা পড়ে যায়।"
        : "Sizes, delivery addresses, and phone numbers get buried under hundreds of incoming chats.",
      meta: bn ? "সমস্যা ০২ · হারিয়ে যাওয়া তথ্য" : "Problem 02 · Buried details",
    },
    {
      icon: Truck,
      title: bn ? "ডেলিভারির খবর কুরিয়ারে।" : "Tracking in courier portals.",
      desc: bn
        ? "কুরিয়ার ড্যাশবোর্ডে আলাদা এন্ট্রি, তারপর ডেলিভারি হলো কি না দেখে আবার চ্যাট খুঁজে কাস্টমারকে জানানো।"
        : "Retyping every parcel into courier dashboards, then hunting down the chat again to send status updates.",
      meta: bn ? "সমস্যা ০৪ ও ১০ · আলাদা ট্র্যাকিং" : "Problems 04 & 10 · Disconnected tracking",
    },
    {
      icon: Clock,
      title: bn ? "ফলোআপ? মনে থাকলে!" : "Follow-ups? If you remember!",
      desc: bn
        ? "“দেখে পরে জানাচ্ছি” বলে আর জানানো হয় না। আগ্রহী কাস্টমার অপেক্ষা করে অন্য পেজ থেকে কিনে ফেলেন।"
        : "“I'll check and reply” turns into silence—and warm buyers end up purchasing from another page.",
      meta: bn ? "সমস্যা ০১ ও ১৩ · ভুলে যাওয়া ফলোআপ" : "Problems 01 & 13 · Missed follow-ups",
    },
  ];

  return (
    <section id="solutions" className="w-full bg-[#FAF9F5] py-16 md:py-24">
      <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20">
        <div className="mb-10 max-w-3xl md:mb-14">
          <p className="mb-2 font-latin text-xs font-bold tracking-widest text-[#3F7800] uppercase">
            EVERYDAY CHALLENGES
          </p>
          <h2 className="text-[28px] leading-[1.25] font-extrabold text-[#141414] sm:text-[36px] md:text-[42px]">
            {bn
              ? "ব্যবসা করবেন, নাকি সব খুঁজে বেড়াবেন?"
              : "Run your business—or spend all day searching for details?"}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#575C54] md:text-lg">
            {bn
              ? "ফেসবুকে ব্যবসা শুরু করা সহজ, কিন্তু মেসেজ আর অর্ডার বাড়লেই চারপাশ এলোমেলো হতে থাকে। দেখুন তো, নিচের দৃশ্যগুলো পরিচিত লাগে কি না—"
              : "Starting on Facebook is easy, but once messages and orders grow, everything scatters. See if these daily scenes sound familiar—"}
          </p>
        </div>

        {/* 4 Pain Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {painScenes.map((scene) => {
            const Icon = scene.icon;
            return (
              <article
                key={scene.title}
                className="flex flex-col justify-between rounded-2xl border border-black/10 bg-white p-6 shadow-2xs transition-colors hover:border-black/20"
              >
                <div>
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-[#78D400]/45 bg-[#78D400]/20 text-[#3F7800]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-[#141414]">{scene.title}</h3>
                  <p className="text-sm leading-relaxed text-[#575C54]">{scene.desc}</p>
                </div>
                <div className="mt-5 border-t border-black/10 pt-3 text-xs font-medium text-[#767C73]">
                  {scene.meta}
                </div>
              </article>
            );
          })}
        </div>

        {/* Callout Banner */}
        <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-2xl border border-[#78D400]/55 bg-[#F2FAE6] p-6 md:mt-10 md:flex-row md:items-center md:p-8">
          <div>
            <p className="text-xl leading-snug font-bold text-[#141414] md:text-2xl">
              {bn
                ? "এত কিছু আলাদা করে সামলাতে গিয়ে ব্যবসা বড় করার সময় পাবেন কখন?"
                : "If you spend all day juggling tools, when do you grow your business?"}
            </p>
            <p className="mt-1.5 text-sm text-[#575C54] md:text-base">
              {bn
                ? "ওপেন কমার্স আপনার প্রতিদিনের বাস্তব সমস্যাগুলোর সমাধান তৈরি করেছে—একটি সহজ প্ল্যাটফর্মে।"
                : "Open Commerce solves these everyday merchant headaches inside one calm platform."}
            </p>
          </div>
          <a
            href="#problem-checker"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#78D400] px-5 py-3 text-sm font-bold text-[#0B0D0A] transition-colors hover:bg-[#69BE00]"
          >
            <span>
              {bn ? "আপনার সমস্যাগুলো মিলিয়ে দেখুন" : "Match Your Challenges"}
            </span>
            <ChevronDown className="h-4 w-4" />
          </a>
        </div>

        {/* Interactive Problem Bank */}
        <div
          id="problem-checker"
          className="mt-10 rounded-2xl border border-black/10 bg-white p-5 shadow-2xs sm:p-7 md:mt-12"
        >
          <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h3 className="text-xl font-bold text-[#141414] sm:text-2xl">
                {bn
                  ? "আপনার ব্যবসায় কোন ঝামেলাগুলো রোজ হচ্ছে?"
                  : "Which of these slow down your shop every day?"}
              </h3>
              <p className="mt-1 text-sm text-[#575C54]">
                {bn
                  ? "যেকোনো সমস্যায় ক্লিক করুন—ওপেন কমার্স ঠিক কীভাবে সেটি সহজ করে, পাশেই দেখে নিন।"
                  : "Click any challenge to see exactly how Open Commerce simplifies it."}
              </p>
            </div>
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label={bn ? "সমস্যার ধরন" : "Problem categories"}
            >
              {filterTabs.map((tab) => {
                const active = filter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setFilter(tab.key)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer sm:text-sm ${
                      active
                        ? "bg-[#78D400] text-[#0B0D0A]"
                        : "border border-black/12 bg-[#FAF9F5] text-[#575C54] hover:border-black/25 hover:text-[#141414]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:col-span-7">
              {filtered.map((item) => {
                const idx = problems.indexOf(item);
                const isSelected = item.id === activeProblem.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                      isSelected
                        ? "border-[#78D400] bg-[#F2FAE6] text-[#141414]"
                        : "border-black/10 bg-[#FAF9F5] text-[#141414]/80 hover:border-black/25"
                    }`}
                  >
                    <span
                      className={`mt-0.5 shrink-0 rounded-md px-2 py-0.5 text-[11px] font-bold ${
                        isSelected
                          ? "bg-[#78D400] text-[#0B0D0A]"
                          : "bg-black/10 text-[#575C54]"
                      }`}
                    >
                      {item.num}
                    </span>
                    <span className="text-xs leading-snug font-semibold sm:text-sm">
                      {item.shortTitle}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="sticky top-24 rounded-2xl border border-black/12 bg-[#FAF9F5] p-5 sm:p-6 lg:col-span-5">
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-full border border-red-500/30 bg-red-500/10 px-2.5 py-0.5 text-xs font-bold text-red-700">
                  {activeProblem.id}
                </span>
                <span className="text-xs font-medium text-[#575C54]">
                  {activeProblem.catLabel}
                </span>
              </div>
              <h4 className="text-lg leading-snug font-bold text-[#141414] sm:text-xl">
                {activeProblem.title}
              </h4>

              <div className="mt-4 rounded-xl border border-black/10 bg-white p-3.5">
                <p className="mb-1 text-xs font-bold text-[#767C73]">
                  {bn ? "আগে যা হতো:" : "Before:"}
                </p>
                <p className="text-sm leading-relaxed text-[#575C54]">
                  {activeProblem.pain}
                </p>
              </div>

              <div className="mt-3 rounded-xl border border-[#78D400]/55 bg-[#F2FAE6] p-3.5">
                <p className="mb-1 flex items-center gap-1.5 text-xs font-bold text-[#2E5900]">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#468200]" />{" "}
                  {bn ? "ওপেন কমার্সে সমাধান:" : "With Open Commerce:"}
                </p>
                <p className="text-sm leading-relaxed font-medium text-[#141414]">
                  {activeProblem.solution}
                </p>
              </div>

              <Link
                href={activeProblem.jump}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#3F7800] hover:underline"
              >
                <span>{bn ? "এই সমাধানটি দেখুন" : "Explore this solution"}</span>
                <ArrowDownRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
