"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Bot,
  Check,
  CheckCircle2,
  Package,
  Plus,
  Search,
  Send,
  ShoppingBag,
  Sparkles,
  Tag,
  Truck,
} from "lucide-react";
import type { Lang } from "@/data/content";
import { LevelHeader } from "@/components/LevelHeader";

interface ConnectedWorkspaceSectionProps {
  lang: Lang;
}

type TopSegment = "all" | "leads" | "marked" | "issues" | "vip";
type LabelSort = "all" | "ready" | "lead" | "followup";
/** 0 = Full Clean Workspace (First Screen), 1 = Focus Left (Inbox), 2 = Focus Center (Chat + AI), 3 = Focus Right (3 Widgets) */
type SpotlightStep = 0 | 1 | 2 | 3;

function MiniChannelBadge({
  channel,
}: {
  channel: "messenger" | "whatsapp" | "facebook";
}) {
  if (channel === "messenger") {
    return (
      <span
        title="Messenger"
        className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#0084FF] text-white ring-2 ring-white"
      >
        <svg
          className="h-2.5 w-2.5"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2C6.36 2 2 6.13 2 11.7c0 2.91 1.19 5.44 3.14 7.17l.05 1.78c.02.57.61.94 1.13.71l1.98-.87c.91.25 1.88.38 2.89.38 5.64 0 10-4.13 10-9.7C22 6.13 17.64 2 12 2zm1.1 12.9l-2.45-2.6-4.75 2.6 5.22-5.55 2.5 2.6 4.7-2.6-5.22 5.55z" />
        </svg>
      </span>
    );
  }
  if (channel === "whatsapp") {
    return (
      <span
        title="WhatsApp"
        className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#25D366] text-white ring-2 ring-white"
      >
        <svg
          className="h-2.5 w-2.5"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2a10 10 0 0 0-8.66 15l-1.3 4.74 4.86-1.27A10 10 0 1 0 12 2zm4.95 14.37c-.21.59-1.21 1.12-1.69 1.19-.43.06-.98.09-1.58-.1-2.52-.9-4.17-3.42-4.29-3.59-.13-.17-1.03-1.36-1.03-2.59s.65-1.84.88-2.09c.23-.25.5-.31.67-.31h.48c.16.01.37-.06.57.43.21.51.72 1.75.78 1.87.06.13.1.27.02.44-.08.17-.12.27-.25.42-.13.15-.27.33-.38.44-.13.13-.26.26-.11.51.15.25.65 1.07 1.4 1.74.96.85 1.77 1.12 2.02 1.24.25.13.39.11.54-.06.14-.17.62-.73.79-.98.17-.25.34-.2.57-.12.23.08 1.46.68 1.71.81.25.13.41.19.48.3.06.1.06.6-.15 1.19z" />
        </svg>
      </span>
    );
  }
  return (
    <span
      title="Facebook"
      className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#1877F2] text-white ring-2 ring-white"
    >
      <svg
        className="h-2.5 w-2.5"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M15.4 15.1l.45-2.9h-2.78v-1.88c0-.79.39-1.56 1.63-1.56h1.26V6.29s-1.14-.2-2.24-.2c-2.29 0-3.78 1.39-3.78 3.9v2.21H7.4v2.9h2.54v6.9h3.13v-6.9h2.33z" />
      </svg>
    </span>
  );
}

export function ConnectedWorkspaceSection({
  lang,
}: ConnectedWorkspaceSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [step, setStep] = useState<SpotlightStep>(0);
  const [topSeg, setTopSeg] = useState<TopSegment>("all");
  const [labelSort, setLabelSort] = useState<LabelSort>("all");
  const [productSent, setProductSent] = useState(false);
  const [aiReplySent, setAiReplySent] = useState(false);
  const [orderCreated, setOrderCreated] = useState(true);
  const [dispatched, setDispatched] = useState(false);
  const bn = lang === "bn";

  const callouts = [
    {
      num: "01",
      tag: bn ? "মাল্টি-চ্যানেল ইনবক্স" : "Multi-Channel Inbox",
      title: bn
        ? "মেসেঞ্জার, হোয়াটসঅ্যাপ ও ফেসবুক এক ইনবক্সে"
        : "Messenger, WhatsApp & Facebook in one inbox",
      desc: bn
        ? "লিড সেন্টার, মার্কড ও ইস্যু সেগমেন্ট এবং লেবেল দিয়ে সব কাস্টমার সাজিয়ে রাখুন।"
        : "Sort every conversation by Lead Center, Marked, Issues, and custom labels.",
    },
    {
      num: "02",
      tag: bn ? "এআই মেসেজ ও পণ্য সাজেশন" : "AI Reply & Product Match",
      title: bn
        ? "কাস্টমারের প্রশ্ন বুঝে রেডি মেসেজ ও পণ্য সাজেশন"
        : "Instant AI reply & product suggestions",
      desc: bn
        ? "কাস্টমারের প্রশ্নের নিচেই এআই রেডি উত্তর ও সঠিক পণ্যের কার্ড সাজেস্ট করবে।"
        : "Get ready-to-send AI replies and matching catalog products right inside chat.",
    },
    {
      num: "03",
      tag: bn
        ? "পণ্য, অর্ডার ও কুরিয়ার উইজেট"
        : "Product, Order & Courier Widgets",
      title: bn
        ? "পণ্য পাঠানো, অর্ডার তৈরি ও ১ ক্লিকে কুরিয়ার-ট্র্যাকিং"
        : "Search products, create orders & book courier in 1 click",
      desc: bn
        ? "ডান পাশের ৩টি উইজেট থেকেই পণ্য পাঠান, অর্ডার তৈরি করুন আর ১ ক্লিকে ট্র্যাকিং দিন।"
        : "Send products, build the order, and confirm courier + tracking from one side panel.",
    },
  ];

  // Scroll-driven 4-beat 2D spotlight walkthrough on desktop (lg+)
  useEffect(() => {
    let rafId = 0;

    const updateFromScroll = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el || window.innerWidth < 1024) return;

      const rect = el.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      if (scrollable <= 0) return;

      const progress = Math.min(1, Math.max(0, -rect.top / scrollable));

      let nextStep: SpotlightStep = 0;
      if (progress < 0.22) {
        nextStep = 0;
      } else if (progress < 0.48) {
        nextStep = 1;
      } else if (progress < 0.74) {
        nextStep = 2;
      } else {
        nextStep = 3;
      }

      setStep((prev) => (prev === nextStep ? prev : nextStep));
    };

    const onScroll = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(updateFromScroll);
      }
    };

    updateFromScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Jump to any beat via titlebar step pills (smooth scroll on desktop, direct switch on mobile)
  const jumpToStep = (target: SpotlightStep) => {
    setStep(target);
    const el = sectionRef.current;
    if (!el || typeof window === "undefined" || window.innerWidth < 1024) return;

    const rect = el.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollable = rect.height - window.innerHeight;
    if (scrollable <= 0) return;

    const anchors: Record<SpotlightStep, number> = {
      0: 0.05,
      1: 0.35,
      2: 0.61,
      3: 0.88,
    };

    window.scrollTo({
      top: sectionTop + scrollable * anchors[target],
      behavior: "smooth",
    });
  };

  const threads = [
    {
      id: "t1",
      initials: bn ? "না" : "NR",
      name: bn ? "নাদিয়া রহমান" : "Nadia Rahman",
      channel: "messenger" as const,
      preview: bn
        ? "জলপাই জামদানি M সাইজ স্টকে আছে?"
        : "Is Olive Jamdani size M in stock?",
      time: bn ? "২ মি." : "2m",
      label: bn ? "অর্ডার প্রস্তুত" : "Ready to Order",
      labelKey: "ready" as LabelSort,
      segKey: "leads" as TopSegment,
      tone: "lime" as const,
      active: true,
    },
    {
      id: "t2",
      initials: bn ? "তা" : "TA",
      name: bn ? "তানভীর আহমেদ" : "Tanvir Ahmed",
      channel: "whatsapp" as const,
      preview: bn
        ? "পাঞ্জাবি L সাইজের ছবি পাঠাবেন?"
        : "Can you share Panjabi size L photo?",
      time: bn ? "৯ মি." : "9m",
      label: bn ? "নতুন লিড" : "New Lead",
      labelKey: "lead" as LabelSort,
      segKey: "leads" as TopSegment,
      tone: "sky" as const,
      active: false,
    },
    {
      id: "t3",
      initials: bn ? "শি" : "SS",
      name: bn ? "শিরিন সুলতানা" : "Shirin Sultana",
      channel: "facebook" as const,
      preview: bn
        ? "কমেন্ট: দাম কত আপু? ইনবক্স দেখুন"
        : "Comment: Price please? Check DM",
      time: bn ? "২৪ মি." : "24m",
      label: bn ? "ফলোআপ" : "Follow-up",
      labelKey: "followup" as LabelSort,
      segKey: "marked" as TopSegment,
      tone: "amber" as const,
      active: false,
    },
    {
      id: "t4",
      initials: bn ? "রা" : "RK",
      name: bn ? "রাফি খান" : "Rafi Khan",
      channel: "whatsapp" as const,
      preview: bn
        ? "সাইজ এক্সচেঞ্জ করতে চাচ্ছিলাম"
        : "Need a size exchange on #1031",
      time: bn ? "১ ঘ." : "1h",
      label: bn ? "ইস্যু" : "Issue",
      labelKey: "followup" as LabelSort,
      segKey: "issues" as TopSegment,
      tone: "rose" as const,
      active: false,
    },
  ];

  const visibleThreads = threads.filter((t) => {
    const segOk = topSeg === "all" || topSeg === "vip" || t.segKey === topSeg;
    const lblOk = labelSort === "all" || t.labelKey === labelSort;
    return segOk && lblOk;
  });

  const badgeTone = (tone: "lime" | "sky" | "amber" | "rose") => {
    if (tone === "lime")
      return "bg-[#78D400]/20 text-[#2E5900] border-[#78D400]/45";
    if (tone === "sky")
      return "bg-sky-500/15 text-sky-800 border-sky-500/30";
    if (tone === "amber")
      return "bg-amber-500/15 text-amber-800 border-amber-500/30";
    return "bg-rose-500/15 text-rose-800 border-rose-500/30";
  };

  const isFullScreen = step === 0;
  const pane1Focused = step === 1 || isFullScreen;
  const pane2Focused = step === 2 || isFullScreen;
  const pane3Focused = step === 3 || isFullScreen;

  const topSegments: {
    key: TopSegment;
    label: string;
    count: string;
    icon?: typeof Bookmark;
  }[] = [
      { key: "all", label: bn ? "সব মেসেজ" : "All Messages", count: "24" },
      { key: "leads", label: bn ? "লিড সেন্টার" : "Lead Center", count: "9" },
      { key: "marked", label: bn ? "মার্কড" : "Marked", count: "5", icon: Bookmark },
      { key: "issues", label: bn ? "ইস্যু" : "Issues", count: "2", icon: AlertCircle },
      { key: "vip", label: bn ? "ভিআইপি সেগমেন্ট" : "VIP Segment", count: "6" },
    ];

  return (
    <section
      ref={sectionRef}
      id="connected-workspace"
      className="relative w-full bg-[#FAF9F5] pt-24 pb-10 lg:h-[320svh] lg:py-0"
    >
      {/* Sticky Single-Screen Viewport: Heading Pushed Higher so Product UI Gets More Vertical Height */}
      <div className="w-full px-4 sm:px-8 lg:sticky lg:top-16 lg:flex lg:h-[calc(100svh-64px)] lg:flex-col lg:items-center lg:justify-start lg:px-12 lg:pt-[84px] lg:pb-6 xl:px-16">
        <LevelHeader level={1} lang={lang} compact className="mb-5 lg:mb-6" />

        {/* Realistic 2D Open Commerce Product Window */}
        <div className="mx-auto flex w-full max-w-[1120px] flex-1 flex-col justify-start lg:min-h-0">
          <div className="flex w-full flex-col overflow-hidden rounded-2xl border border-black/15 bg-white shadow-[0_20px_60px_-15px_rgba(20,20,20,0.14)] lg:max-h-[565px] lg:[zoom:0.84] 2xl:[zoom:0.92]">
            {/* App Window Title Bar with Interactive Step Indicator */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-black/10 bg-[#141414] px-4 py-2 text-white">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
                <span className="ml-2 font-latin text-[11px] font-semibold tracking-wide text-white/85">
                  Open Commerce · Workspace
                </span>
              </div>

              {/* Interactive Tour Controls inside Window Chrome (works via scroll AND click on all devices) */}
              <div className="flex items-center gap-1">
                {(
                  [
                    { s: 0 as SpotlightStep, label: bn ? "পুরো স্ক্রিন" : "Full" },
                    { s: 1 as SpotlightStep, label: "01" },
                    { s: 2 as SpotlightStep, label: "02" },
                    { s: 3 as SpotlightStep, label: "03" },
                  ] as const
                ).map((item) => {
                  const active = step === item.s;
                  return (
                    <button
                      key={item.s}
                      type="button"
                      onClick={() => jumpToStep(item.s)}
                      className={`rounded-full px-2.5 py-0.5 font-latin text-[10px] font-extrabold transition-colors cursor-pointer ${active
                          ? "bg-[#78D400] text-[#0B0D0A]"
                          : "bg-white/10 text-white/65 hover:bg-white/20 hover:text-white"
                        }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Mobile / Tablet Active Step Callout Banner (< lg) */}
            {!isFullScreen && (
              <div className="border-b border-[#78D400]/40 bg-[#141414] px-4 py-3 text-white lg:hidden">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-[#78D400] px-2 py-0.5 font-latin text-[10px] font-extrabold text-[#0B0D0A]">
                    {callouts[step - 1].num}
                  </span>
                  <span className="text-[11px] font-bold text-[#78D400] uppercase">
                    {callouts[step - 1].tag}
                  </span>
                </div>
                <p className="mt-1 text-sm font-extrabold text-white">
                  {callouts[step - 1].title}
                </p>
                <p className="mt-0.5 text-xs text-white/75">
                  {callouts[step - 1].desc}
                </p>
              </div>
            )}

            {/* Main Workspace Body */}
            <div className="flex min-h-0 flex-1">
              <div className="flex min-w-0 flex-1 flex-col">
                {/* META-STYLE TOP BAR: Lead Center, Marked, Issues & Segments */}
                <div
                  className={`flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-black/[0.08] bg-[#F4F3EE] px-3.5 py-2 transition-all duration-300 ${pane1Focused
                      ? "opacity-100"
                      : "lg:opacity-30 lg:blur-[2px]"
                    }`}
                >
                  <div className="flex flex-wrap items-center gap-1.5">
                    {topSegments.map((seg) => {
                      const active = topSeg === seg.key;
                      const SegIcon = seg.icon;
                      return (
                        <button
                          key={seg.key}
                          type="button"
                          onClick={() => setTopSeg(seg.key)}
                          className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-bold transition-colors cursor-pointer ${active
                              ? "bg-[#141414] text-white"
                              : "border border-black/[0.07] bg-white text-[#575C54] hover:text-[#141414]"
                            }`}
                        >
                          {SegIcon && (
                            <SegIcon className="h-3 w-3 text-[#468200]" />
                          )}
                          <span>{seg.label}</span>
                          <span
                            className={`rounded-full px-1.5 py-0.2 font-latin text-[9.5px] font-extrabold ${active
                                ? "bg-[#78D400] text-[#0B0D0A]"
                                : "bg-black/[0.06] text-[#575C54]"
                              }`}
                          >
                            {seg.count}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Connected Channels Strip */}
                  <div className="hidden items-center gap-1.5 text-[10.5px] font-semibold text-[#575C54] xl:flex">
                    <span>{bn ? "চ্যানেল:" : "Channels:"}</span>
                    <MiniChannelBadge channel="messenger" />
                    <MiniChannelBadge channel="whatsapp" />
                    <MiniChannelBadge channel="facebook" />
                  </div>
                </div>

                {/* 3-COLUMN WORKSPACE GRID (2D Crisp) */}
                <div className="relative grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-12">
                  {/* LEFT PANEL (col-span-3): Multi-Channel + Label Sorting */}
                  <div
                    className={`flex flex-col border-b border-black/[0.08] bg-[#FAF9F5] p-3 transition-all duration-300 lg:col-span-3 lg:border-r lg:border-b-0 ${pane1Focused
                        ? !isFullScreen
                          ? "z-20 bg-white ring-2 ring-inset ring-[#78D400]"
                          : ""
                        : "hidden lg:flex lg:opacity-20 lg:blur-[3.5px] lg:pointer-events-none lg:select-none"
                      }`}
                  >
                    <div className="relative mb-2">
                      <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-black/40" />
                      <div className="w-full rounded-lg border border-black/10 bg-white py-1.5 pr-2.5 pl-8 text-[11px] text-black/45">
                        {bn
                          ? "নাম, নম্বর বা অর্ডার খুঁজুন..."
                          : "Search buyer or phone..."}
                      </div>
                    </div>

                    <div className="mb-2.5 flex flex-wrap items-center gap-1">
                      <Tag className="mr-0.5 h-3 w-3 text-[#468200]" />
                      {(
                        [
                          { key: "all", label: bn ? "সব" : "All" },
                          { key: "ready", label: bn ? "অর্ডার প্রস্তুত" : "Ready" },
                          { key: "lead", label: bn ? "নতুন লিড" : "Lead" },
                          { key: "followup", label: bn ? "ফলোআপ" : "Follow-up" },
                        ] as { key: LabelSort; label: string }[]
                      ).map((lbl) => (
                        <button
                          key={lbl.key}
                          type="button"
                          onClick={() => setLabelSort(lbl.key)}
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold transition-colors cursor-pointer ${labelSort === lbl.key
                              ? "bg-[#78D400] text-[#0B0D0A]"
                              : "border border-black/[0.08] bg-white text-[#575C54] hover:text-[#141414]"
                            }`}
                        >
                          {lbl.label}
                        </button>
                      ))}
                    </div>

                    <div className="space-y-1.5 overflow-y-auto">
                      {visibleThreads.map((t) => (
                        <div
                          key={t.id}
                          className={`rounded-xl border p-2.5 transition-colors ${t.active
                              ? "border-[#78D400] bg-[#F2FAE6]"
                              : "border-black/[0.07] bg-white"
                            }`}
                        >
                          <div className="flex items-start gap-2.5">
                            <div className="relative shrink-0">
                              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#141414]/10 text-[10.5px] font-extrabold text-[#141414]">
                                {t.initials}
                              </div>
                              <span className="absolute -right-1 -bottom-0.5">
                                <MiniChannelBadge channel={t.channel} />
                              </span>
                            </div>

                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between gap-1">
                                <span className="truncate text-[11.5px] font-bold text-[#141414]">
                                  {t.name}
                                </span>
                                <span className="shrink-0 text-[9.5px] text-[#767C73]">
                                  {t.time}
                                </span>
                              </div>
                              <p className="mt-0.5 truncate text-[10.5px] text-[#575C54]">
                                {t.preview}
                              </p>
                              <span
                                className={`mt-1.5 inline-block rounded-full border px-2 py-0.5 text-[9.5px] font-bold ${badgeTone(
                                  t.tone
                                )}`}
                              >
                                {t.label}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CENTER PANEL (col-span-5): Query + AI Reply & Product */}
                  <div
                    className={`flex flex-col justify-between border-b border-black/[0.08] bg-white transition-all duration-300 lg:col-span-5 lg:border-r lg:border-b-0 ${pane2Focused
                        ? !isFullScreen
                          ? "z-20 bg-white ring-2 ring-inset ring-[#78D400]"
                          : ""
                        : "hidden lg:flex lg:opacity-20 lg:blur-[3.5px] lg:pointer-events-none lg:select-none"
                      }`}
                  >
                    <div className="flex items-center justify-between gap-2 border-b border-black/[0.08] bg-[#FAF9F5] px-3.5 py-2.5">
                      <div className="flex items-center gap-2.5">
                        <div className="relative">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#78D400]/25 text-xs font-extrabold text-[#2E5900]">
                            {bn ? "না" : "NR"}
                          </div>
                          <span className="absolute -right-1 -bottom-0.5">
                            <MiniChannelBadge channel="messenger" />
                          </span>
                        </div>
                        <div>
                          <p className="text-xs font-bold text-[#141414]">
                            {bn ? "নাদিয়া রহমান" : "Nadia Rahman"}
                          </p>
                          <p className="font-latin text-[10px] text-[#767C73]">
                            Messenger · 01712-340001
                          </p>
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-1 rounded-full border border-[#78D400]/50 bg-[#78D400]/20 px-2.5 py-0.5 text-[10px] font-bold text-[#2E5900]">
                        <Bot className="h-3 w-3 text-[#468200]" />
                        {bn ? "এআই সহায়ক চালু" : "AI Assist ON"}
                      </span>
                    </div>

                    <div className="flex-1 space-y-2.5 p-3.5">
                      <div className="flex justify-start">
                        <div className="max-w-[88%] rounded-2xl rounded-tl-xs border border-black/[0.08] bg-[#F4F3EE] px-3.5 py-2.5 text-[11.5px] leading-relaxed text-[#141414]">
                          <p className="mb-0.5 text-[9.5px] font-bold text-[#767C73]">
                            {bn ? "কাস্টমারের প্রশ্ন" : "Customer Query"}
                          </p>
                          {bn
                            ? "আপু, জলপাই রঙের জামদানি থ্রি-পিসটা (M সাইজ) স্টকে আছে? ধানমন্ডিতে ডেলিভারি চার্জ কত?"
                            : "Hi! Is the Olive Jamdani Three-Piece (Size M) in stock? What's the delivery fee to Dhanmondi?"}
                        </div>
                      </div>

                      {productSent && (
                        <div className="flex justify-end">
                          <div className="w-[80%] rounded-xl rounded-tr-xs border border-black/10 bg-[#FAF9F5] p-2.5 text-[11px]">
                            <div className="flex items-center justify-between font-bold text-[#141414]">
                              <span>
                                {bn
                                  ? "জামদানি কটন থ্রি-পিস (M)"
                                  : "Jamdani Three-Piece (M)"}
                              </span>
                              <span className="font-latin text-[#3F7800]">
                                ৳1,450
                              </span>
                            </div>
                            <p className="text-[10px] text-[#575C54]">
                              {bn
                                ? "স্টকে আছে · প্রোডাক্ট কার্ড পাঠানো হয়েছে ✓"
                                : "In stock · Product card sent ✓"}
                            </p>
                          </div>
                        </div>
                      )}

                      {aiReplySent && (
                        <div className="flex justify-end">
                          <div className="max-w-[86%] rounded-2xl rounded-tr-xs border border-[#78D400]/55 bg-[#F1FAE4] px-3.5 py-2 text-[11px] leading-relaxed text-[#141414]">
                            {bn
                              ? "জি আপু, M সাইজ স্টকে আছে (৳১,৪৫০)। ধানমন্ডিতে ডেলিভারি ৳৮০—অর্ডারটি কনফার্ম করে দেব?"
                              : "Yes! Size M is in stock (৳1,450). Delivery to Dhanmondi is ৳80—shall I confirm your order?"}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="space-y-2 border-t border-[#78D400]/35 bg-[#F6FBEF] px-3.5 py-2.5">
                      <div className="flex items-center justify-between gap-2 rounded-xl border border-[#78D400]/45 bg-white px-2.5 py-1.5">
                        <div className="flex min-w-0 items-center gap-2">
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#78D400]/20 text-[#3F7800]">
                            <Package className="h-3.5 w-3.5" />
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-[10.5px] font-bold text-[#141414]">
                              {bn
                                ? "এআই পণ্য সাজেশন: জামদানি থ্রি-পিস · M"
                                : "AI Match: Jamdani Three-Piece · M"}
                            </p>
                            <p className="text-[9.5px] text-[#575C54]">
                              {bn ? "৳১,৪৫০ · স্টকে ৬টি" : "৳1,450 · 6 in stock"}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setProductSent(true)}
                          className="shrink-0 rounded-full bg-[#141414] px-2.5 py-1 text-[10px] font-bold text-white hover:bg-[#78D400] hover:text-[#0B0D0A] cursor-pointer"
                        >
                          {productSent
                            ? bn
                              ? "পাঠানো ✓"
                              : "Sent ✓"
                            : bn
                              ? "কার্ড পাঠান"
                              : "Send Card"}
                        </button>
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-[#2E5900]">
                            <Sparkles className="h-3 w-3 text-[#468200]" />
                            {bn ? "এআই মেসেজ সাজেশন" : "AI Recommended Reply"}
                          </span>
                          <button
                            type="button"
                            onClick={() => setAiReplySent(true)}
                            className="rounded-full bg-[#78D400] px-2.5 py-0.5 text-[10px] font-extrabold text-[#0B0D0A] hover:bg-[#6AC000] cursor-pointer"
                          >
                            {aiReplySent
                              ? bn
                                ? "পাঠানো হয়েছে ✓"
                                : "Sent ✓"
                              : bn
                                ? "১ ক্লিকে পাঠান"
                                : "Use Reply"}
                          </button>
                        </div>
                        <p className="rounded-lg border border-black/[0.06] bg-white px-2.5 py-1.5 text-[10.5px] leading-snug text-[#141414]">
                          {bn
                            ? "“জি আপু, M সাইজ স্টকে আছে (৳১,৪৫০)। ধানমন্ডিতে ডেলিভারি ৳৮০—অর্ডারটি কনফার্ম করে দেব?”"
                            : "“Yes! Size M is in stock (৳1,450). Delivery to Dhanmondi is ৳80—shall I confirm your order?”"}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 border-t border-black/[0.08] bg-white px-3.5 py-2">
                      <div className="flex-1 rounded-full border border-black/10 bg-[#FAF9F5] px-3 py-1.5 text-[11px] text-black/45">
                        {bn ? "মেসেজ লিখুন..." : "Type a message..."}
                      </div>
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#78D400] text-[#0B0D0A]">
                        <Send className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>

                  {/* RIGHT PANEL (col-span-4): 3 Dedicated Action Widgets */}
                  <div
                    className={`flex flex-col justify-between gap-2.5 bg-[#FAF9F5] p-3 transition-all duration-300 lg:col-span-4 ${pane3Focused
                        ? !isFullScreen
                          ? "z-20 bg-white ring-2 ring-inset ring-[#78D400]"
                          : ""
                        : "hidden lg:flex lg:opacity-20 lg:blur-[3.5px] lg:pointer-events-none lg:select-none"
                      }`}
                  >
                    <div className="rounded-xl border border-black/10 bg-white p-2.5">
                      <div className="mb-1.5 flex items-center justify-between">
                        <span className="inline-flex items-center gap-1 text-[10.5px] font-extrabold text-[#141414]">
                          <Package className="h-3.5 w-3.5 text-[#468200]" />
                          {bn
                            ? "১. পণ্য খুঁজুন ও পাঠান"
                            : "1. Search & Send Product"}
                        </span>
                        <span className="text-[9.5px] font-semibold text-[#767C73]">
                          {bn ? "স্টক সিঙ্কড" : "Live stock"}
                        </span>
                      </div>
                      <div className="mb-2 flex items-center gap-1.5 rounded-lg border border-black/10 bg-[#FAF9F5] px-2.5 py-1 text-[10.5px] text-[#141414]">
                        <Search className="h-3 w-3 text-black/40" />
                        <span>{bn ? "জামদানি কটন..." : "Jamdani Cotton..."}</span>
                      </div>
                      <div className="flex items-center justify-between gap-2 rounded-lg bg-[#F4F3EE] px-2.5 py-1.5">
                        <div className="min-w-0">
                          <p className="truncate text-[11px] font-bold text-[#141414]">
                            {bn ? "জামদানি থ্রি-পিস (M)" : "Jamdani Set (M)"}
                          </p>
                          <p className="font-latin text-[10px] font-bold text-[#3F7800]">
                            ৳1,450 · {bn ? "৬টি আছে" : "6 left"}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setProductSent((v) => !v)}
                          className="shrink-0 rounded-lg border border-black/15 bg-white px-2.5 py-1 text-[10px] font-bold text-[#141414] hover:border-[#4D9100] cursor-pointer"
                        >
                          {productSent
                            ? bn
                              ? "পাঠানো ✓"
                              : "Sent ✓"
                            : bn
                              ? "পাঠান"
                              : "Send"}
                        </button>
                      </div>
                    </div>

                    <div className="rounded-xl border border-black/10 bg-white p-2.5">
                      <div className="mb-1.5 flex items-center justify-between">
                        <span className="inline-flex items-center gap-1 text-[10.5px] font-extrabold text-[#141414]">
                          <ShoppingBag className="h-3.5 w-3.5 text-[#468200]" />
                          {bn ? "২. অর্ডার তৈরি" : "2. Create Order"}
                        </span>
                        <span className="rounded-full bg-[#78D400]/20 px-2 py-0.5 font-latin text-[9.5px] font-extrabold text-[#2E5900]">
                          #1042
                        </span>
                      </div>
                      <div className="space-y-1 text-[10.5px]">
                        <div className="flex justify-between text-[#575C54]">
                          <span>{bn ? "ক্রেতা ও ঠিকানা" : "Buyer & Area"}</span>
                          <span className="font-semibold text-[#141414]">
                            {bn ? "নাদিয়া · ধানমন্ডি ৭" : "Nadia · Dhanmondi 7"}
                          </span>
                        </div>
                        <div className="flex justify-between text-[#575C54]">
                          <span>
                            {bn ? "পণ্য (×১) + ডেলিভারি" : "Item (×1) + Delivery"}
                          </span>
                          <span className="font-latin font-extrabold text-[#141414]">
                            ৳1,530
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setOrderCreated((v) => !v)}
                        className={`mt-2 flex w-full items-center justify-center gap-1 rounded-lg py-1.5 text-[10.5px] font-bold transition-colors cursor-pointer ${orderCreated
                            ? "border border-[#78D400]/55 bg-[#F2FAE6] text-[#2E5900]"
                            : "bg-[#141414] text-white"
                          }`}
                      >
                        {orderCreated ? (
                          <>
                            <Check className="h-3 w-3" strokeWidth={3} />
                            {bn
                              ? "অর্ডার তৈরি হয়েছে (#1042)"
                              : "Order #1042 Created"}
                          </>
                        ) : (
                          <>
                            <Plus className="h-3 w-3" />
                            {bn ? "অর্ডার তৈরি করুন" : "Create Order"}
                          </>
                        )}
                      </button>
                    </div>

                    <div className="rounded-xl border border-[#78D400]/55 bg-[#F6FBEF] p-2.5">
                      <div className="mb-1.5 flex items-center justify-between">
                        <span className="inline-flex items-center gap-1 text-[10.5px] font-extrabold text-[#141414]">
                          <Truck className="h-3.5 w-3.5 text-[#468200]" />
                          {bn
                            ? "৩. কুরিয়ার ও ট্র্যাকিং"
                            : "3. Courier & Tracking"}
                        </span>
                        <span className="font-latin text-[10px] font-extrabold text-[#3F7800]">
                          Steadfast · COD
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setDispatched((v) => !v)}
                        className="flex w-full items-center justify-center gap-1.5 rounded-full bg-[#78D400] py-2 text-[11px] font-extrabold text-[#0B0D0A] transition-colors hover:bg-[#6AC000] cursor-pointer"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>
                          {dispatched
                            ? bn
                              ? "বুকড ও ট্র্যাকিং পাঠানো হয়েছে ✓"
                              : "Booked & Tracking Sent ✓"
                            : bn
                              ? "১ ক্লিকে কনফার্ম, বুক ও ট্র্যাকিং পাঠান"
                              : "Confirm, Book Courier & Send Link"}
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* ========================================================= */}
                  {/* 2D GUIDED CALLOUT OVERLAYS (Desktop Steps 1, 2, 3)        */}
                  {/* ========================================================= */}

                  {/* GUIDE 01 CALLOUT (Step 1 -> Left Inbox) */}
                  {step === 1 && (
                    <div className="pointer-events-none absolute inset-y-0 right-0 left-[25%] z-30 hidden items-center bg-[#FAF9F5]/55 backdrop-blur-[2px] lg:flex">
                      <div className="flex items-center">
                        <span className="h-[2.5px] w-8 shrink-0 bg-[#78D400]" />
                        <div className="pointer-events-auto max-w-sm rounded-2xl border-2 border-[#78D400] bg-[#141414] px-5 py-4 text-white shadow-2xl">
                          <div className="mb-1.5 flex items-center gap-2">
                            <span className="inline-flex h-6 items-center gap-1 rounded-full bg-[#78D400] px-2.5 font-latin text-[11px] font-extrabold text-[#0B0D0A]">
                              <ArrowLeft className="h-3 w-3" strokeWidth={3} />
                              01
                            </span>
                            <span className="text-[11px] font-bold tracking-wider text-[#78D400] uppercase">
                              {callouts[0].tag}
                            </span>
                          </div>
                          <h3 className="text-base leading-snug font-extrabold text-white">
                            {callouts[0].title}
                          </h3>
                          <p className="mt-1 text-xs leading-relaxed text-white/80">
                            {callouts[0].desc}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* GUIDE 02 CALLOUT (Step 2 -> Center Chat & AI) */}
                  {step === 2 && (
                    <div className="pointer-events-none absolute inset-y-0 right-0 left-[66.666%] z-30 hidden items-center bg-[#FAF9F5]/55 backdrop-blur-[2px] lg:flex">
                      <div className="flex w-full items-center pr-3">
                        <span className="h-[2.5px] w-5 shrink-0 bg-[#78D400]" />
                        <div className="pointer-events-auto flex-1 rounded-2xl border-2 border-[#78D400] bg-[#141414] px-4 py-4 text-white shadow-2xl">
                          <div className="mb-1.5 flex items-center gap-2">
                            <span className="inline-flex h-6 items-center gap-1 rounded-full bg-[#78D400] px-2.5 font-latin text-[11px] font-extrabold text-[#0B0D0A]">
                              <ArrowLeft className="h-3 w-3" strokeWidth={3} />
                              02
                            </span>
                            <span className="truncate text-[11px] font-bold tracking-wider text-[#78D400] uppercase">
                              {callouts[1].tag}
                            </span>
                          </div>
                          <h3 className="text-sm leading-snug font-extrabold text-white xl:text-base">
                            {callouts[1].title}
                          </h3>
                          <p className="mt-1 text-xs leading-relaxed text-white/80">
                            {callouts[1].desc}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* GUIDE 03 CALLOUT (Step 3 -> Right Widgets) */}
                  {step === 3 && (
                    <div className="pointer-events-none absolute inset-y-0 right-[33.333%] left-0 z-30 hidden items-center justify-end bg-[#FAF9F5]/55 backdrop-blur-[2px] lg:flex">
                      <div className="flex items-center">
                        <div className="pointer-events-auto max-w-sm rounded-2xl border-2 border-[#78D400] bg-[#141414] px-5 py-4 text-white shadow-2xl">
                          <div className="mb-1.5 flex items-center justify-between gap-2">
                            <span className="text-[11px] font-bold tracking-wider text-[#78D400] uppercase">
                              {callouts[2].tag}
                            </span>
                            <span className="inline-flex h-6 items-center gap-1 rounded-full bg-[#78D400] px-2.5 font-latin text-[11px] font-extrabold text-[#0B0D0A]">
                              03
                              <ArrowRight className="h-3 w-3" strokeWidth={3} />
                            </span>
                          </div>
                          <h3 className="text-base leading-snug font-extrabold text-white">
                            {callouts[2].title}
                          </h3>
                          <p className="mt-1 text-xs leading-relaxed text-white/80">
                            {callouts[2].desc}
                          </p>
                        </div>
                        <span className="h-[2.5px] w-8 shrink-0 bg-[#78D400]" />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
