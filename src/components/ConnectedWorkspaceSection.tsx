"use client";

import { useState } from "react";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  FileText,
  Package,
  Search,
  Send,
  Tag,
  Truck,
  User,
} from "lucide-react";
import type { Lang } from "@/data/content";

interface ConnectedWorkspaceSectionProps {
  lang: Lang;
}

type ChatFilter = "all" | "ordered" | "followup" | "vip";

export function ConnectedWorkspaceSection({
  lang,
}: ConnectedWorkspaceSectionProps) {
  const [chatFilter, setChatFilter] = useState<ChatFilter>("all");
  const [agentMode, setAgentMode] = useState<"ai" | "human">("ai");
  const [orderPlaced, setOrderPlaced] = useState(true);
  const [cardSent, setCardSent] = useState(true);
  const bn = lang === "bn";

  const flowSteps = bn
    ? ["ইনবক্স", "অর্ডার MS", "কুরিয়ার স্ট্যাটাস", "কাস্টমার রিভিউ", "ফলোআপ"]
    : ["Inbox", "Order MS", "Courier Status", "Customer Review", "Follow-up"];

  const chats = [
    {
      id: "c1",
      initials: bn ? "না" : "NR",
      name: bn ? "নাদিয়া রহমান" : "Nadia Rahman",
      snippet: bn ? "জামদানি M সাইজ অর্ডার করব..." : "I'd like to order Jamdani size M...",
      time: bn ? "২ মি." : "2m",
      label: bn ? "অর্ডার #1042" : "Order #1042",
      filterKey: "ordered" as ChatFilter,
      tone: "lime" as const,
      active: true,
    },
    {
      id: "c2",
      initials: bn ? "আ" : "AC",
      name: bn ? "আরিফ চৌধুরী" : "Arif Chowdhury",
      snippet: bn ? "L সাইজ স্টকে আসলে জানাবেন" : "Let me know when size L restocks",
      time: bn ? "১২ মি." : "12m",
      label: bn ? "ফলোআপ" : "Follow-up",
      filterKey: "followup" as ChatFilter,
      tone: "amber" as const,
      active: false,
    },
    {
      id: "c3",
      initials: bn ? "শি" : "SS",
      name: bn ? "শিরিন সুলতানা" : "Shirin Sultana",
      snippet: bn ? "★★★★★ ডেলিভারি পেয়েছি!" : "★★★★★ Received my parcel!",
      time: bn ? "১ ঘ." : "1h",
      label: bn ? "ভিআইপি ক্রেতা" : "VIP Buyer",
      filterKey: "vip" as ChatFilter,
      tone: "emerald" as const,
      active: false,
    },
    {
      id: "c4",
      initials: bn ? "ই" : "IH",
      name: bn ? "ইমরান হোসেন" : "Imran Hossain",
      snippet: bn ? "কুরিয়ার ট্র্যাকিং লিংক পেয়েছি" : "Got the tracking link, thanks",
      time: bn ? "৩ ঘ." : "3h",
      label: bn ? "কুরিয়ারে" : "Shipped",
      filterKey: "ordered" as ChatFilter,
      tone: "sky" as const,
      active: false,
    },
  ];

  const visibleChats =
    chatFilter === "all"
      ? chats
      : chats.filter((c) => c.filterKey === chatFilter);

  const badgeTone = (tone: "lime" | "amber" | "emerald" | "sky") => {
    if (tone === "lime")
      return "bg-[#78D400]/15 text-[#A9EC52] border-[#78D400]/30";
    if (tone === "amber")
      return "bg-amber-500/15 text-amber-300 border-amber-500/30";
    if (tone === "emerald")
      return "bg-emerald-500/15 text-emerald-300 border-emerald-500/30";
    return "bg-sky-500/15 text-sky-300 border-sky-500/30";
  };

  return (
    <section
      id="connected-workspace"
      className="flex min-h-[calc(100svh-64px)] w-full items-center bg-[#141414] py-20 md:py-28 lg:py-32"
    >
      <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20">
        {/* Stage 01 Badge */}
        <div className="mb-2">
          <span className="inline-block rounded-full bg-[#78D400] px-3 py-0.5 text-[11px] font-extrabold tracking-wider text-[#0B0D0A] uppercase">
            {bn ? "ধাপ ০১ / ০৫" : "STAGE 01 / 05"}
          </span>
        </div>

        {/* Two-Line Bold Heading */}
        <h2 className="text-[28px] leading-[1.12] font-extrabold tracking-tight text-white sm:text-[36px] lg:text-[42px]">
          {bn ? (
            <>
              <span className="block">চ্যাট, অর্ডার আর কুরিয়ার</span>
              <span className="mt-0.5 block text-[#78D400]">একই স্ক্রিনে।</span>
            </>
          ) : (
            <>
              <span className="block">Chat, Order and Courier</span>
              <span className="mt-0.5 block text-[#78D400]">on one screen.</span>
            </>
          )}
        </h2>

        {/* Arrowed Flow Line Below Heading */}
        <div className="mt-3 mb-7 flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wide text-white/75 sm:text-sm">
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

        {/* 3 Clean Floating Callout Cards Aligned Over the 3 Workspace Panels */}
        <div className="mb-4 grid grid-cols-1 gap-3.5 lg:grid-cols-12">
          <div className="relative rounded-2xl border border-[#78D400]/30 bg-[#1D211A] p-4 lg:col-span-3">
            <div className="mb-1.5 flex items-center gap-2">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#78D400] font-latin text-[11px] font-extrabold text-[#0B0D0A]">
                1
              </span>
              <span className="text-xs font-bold tracking-wide text-[#78D400] uppercase">
                {bn ? "সাজানো ইনবক্স" : "Organized Inbox"}
              </span>
            </div>
            <p className="text-xs leading-relaxed font-medium text-white/90 sm:text-[13px]">
              {bn
                ? "মেসেজ, অর্ডার ও কাস্টমার সাজিয়ে রাখুন বিভিন্ন লেবেল ও নাম দিয়ে।"
                : "Organize messages, orders, and customers with custom labels and lists."}
            </p>
            <span
              className="absolute -bottom-2 left-8 hidden h-3.5 w-3.5 rotate-45 border-r border-b border-[#78D400]/30 bg-[#1D211A] lg:block"
              aria-hidden="true"
            />
          </div>

          <div className="relative rounded-2xl border border-[#78D400]/30 bg-[#1D211A] p-4 lg:col-span-5">
            <div className="mb-1.5 flex items-center gap-2">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#78D400] font-latin text-[11px] font-extrabold text-[#0B0D0A]">
                2
              </span>
              <span className="text-xs font-bold tracking-wide text-[#78D400] uppercase">
                {bn ? "মেইন মেসেজ প্যানেল" : "Main Message Panel"}
              </span>
            </div>
            <p className="text-xs leading-relaxed font-medium text-white/90 sm:text-[13px]">
              {bn
                ? "মেইন মেসেজ প্যানেলে নিজে কথা বলুন, বা এআই এজেন্টকে ধরিয়ে দিন—ও সব করে দেবে।"
                : "Chat directly yourself, or hand it to your AI agent to handle replies, orders, and updates."}
            </p>
            <span
              className="absolute -bottom-2 left-10 hidden h-3.5 w-3.5 rotate-45 border-r border-b border-[#78D400]/30 bg-[#1D211A] lg:block"
              aria-hidden="true"
            />
          </div>

          <div className="relative rounded-2xl border border-[#78D400]/30 bg-[#1D211A] p-4 lg:col-span-4">
            <div className="mb-1.5 flex items-center gap-2">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#78D400] font-latin text-[11px] font-extrabold text-[#0B0D0A]">
                3
              </span>
              <span className="text-xs font-bold tracking-wide text-[#78D400] uppercase">
                {bn ? "সাইড প্যানেল · অর্ডার MS" : "Side Panel · Order MS"}
              </span>
            </div>
            <p className="text-xs leading-relaxed font-medium text-white/90 sm:text-[13px]">
              {bn
                ? "সাইড প্যানেল থেকে প্রোডাক্ট ডিটেইলস পাঠান, অর্ডার নিন, অটো ইনভয়েস দিন।"
                : "Send product details, place orders, and send auto-invoices right from the side panel."}
            </p>
            <span
              className="absolute -bottom-2 left-8 hidden h-3.5 w-3.5 rotate-45 border-r border-b border-[#78D400]/30 bg-[#1D211A] lg:block"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Realistic 3-Pane App Window */}
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#1A1A1A]">
          <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#202020] px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <span className="ml-2 font-latin text-xs text-white/50">
                Open Commerce · Inbox &amp; Orders
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 text-[11px] text-[#78D400]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#78D400]" />
              {bn ? "লাইভ সিঙ্ক" : "Live sync"}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* PANE 1: Organized Customer & Order Inbox */}
            <div className="border-b border-white/[0.08] bg-[#171717] p-4 lg:col-span-3 lg:border-r lg:border-b-0">
              <div className="relative mb-3">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-white/40" />
                <div className="w-full rounded-lg border border-white/[0.08] bg-[#121212] py-1.5 pr-3 pl-8 text-xs text-white/45">
                  {bn ? "কাস্টমার বা অর্ডার খুঁজুন..." : "Search chats or orders..."}
                </div>
              </div>

              <div className="mb-3 flex flex-wrap gap-1.5">
                {(
                  [
                    { key: "all", label: bn ? "সব" : "All" },
                    { key: "ordered", label: bn ? "অর্ডার" : "Orders" },
                    { key: "followup", label: bn ? "ফলোআপ" : "Follow-up" },
                    { key: "vip", label: bn ? "ভিআইপি" : "VIP" },
                  ] as { key: ChatFilter; label: string }[]
                ).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setChatFilter(tab.key)}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                      chatFilter === tab.key
                        ? "bg-[#78D400] text-[#0B0D0A]"
                        : "bg-white/[0.05] text-white/65 hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="space-y-2">
                {visibleChats.map((c) => (
                  <div
                    key={c.id}
                    className={`rounded-xl border p-3 transition-colors ${
                      c.active
                        ? "border-[#78D400]/40 bg-[#21251E]"
                        : "border-white/[0.06] bg-[#1C1C1C]"
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-[11px] font-bold text-white">
                        {c.initials}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate text-xs font-bold text-white">
                            {c.name}
                          </span>
                          <span className="shrink-0 text-[10px] text-white/40">
                            {c.time}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-[11px] text-white/55">
                          {c.snippet}
                        </p>
                        <span
                          className={`mt-2 inline-block rounded-full border px-2 py-0.5 text-[10px] font-semibold ${badgeTone(
                            c.tone
                          )}`}
                        >
                          {c.label}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* PANE 2: Main Message Panel (You or AI Agent) */}
            <div className="flex flex-col justify-between border-b border-white/[0.08] bg-[#151515] lg:col-span-5 lg:border-r lg:border-b-0">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] bg-[#191919] px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#78D400]/15 text-xs font-bold text-[#78D400]">
                    {bn ? "না" : "NR"}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">
                      {bn ? "নাদিয়া রহমান" : "Nadia Rahman"}
                    </p>
                    <p className="text-[11px] text-white/50">
                      Messenger · 01712340001
                    </p>
                  </div>
                </div>

                <div className="inline-flex items-center rounded-full border border-white/12 bg-[#121212] p-0.5 text-[11px] font-semibold">
                  <button
                    type="button"
                    onClick={() => setAgentMode("human")}
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                      agentMode === "human"
                        ? "bg-white text-[#0B0D0A]"
                        : "text-white/65 hover:text-white"
                    }`}
                  >
                    <User className="h-3 w-3" />
                    <span>{bn ? "নিজে" : "You"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setAgentMode("ai")}
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                      agentMode === "ai"
                        ? "bg-[#78D400] text-[#0B0D0A]"
                        : "text-white/65 hover:text-white"
                    }`}
                  >
                    <Bot className="h-3 w-3" />
                    <span>{bn ? "এআই এজেন্ট" : "AI Agent"}</span>
                  </button>
                </div>
              </div>

              <div className="space-y-3 p-4 sm:p-5">
                <div className="flex justify-start">
                  <div className="max-w-[85%] rounded-2xl rounded-tl-sm border border-white/[0.08] bg-[#1E1E1E] px-3.5 py-2.5 text-xs leading-relaxed text-white/90">
                    {bn
                      ? "জামদানি কটন থ্রি-পিসটা (সাইজ M) নিতে চাই। ঠিকানা: রোড ৭, ধানমন্ডি।"
                      : "I'd like the Jamdani Cotton Three-Piece (Size M). Address: Road 7, Dhanmondi."}
                  </div>
                </div>

                {cardSent && (
                  <div className="flex justify-end">
                    <div className="w-[84%] rounded-2xl rounded-tr-sm border border-white/10 bg-[#202020] p-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#78D400]">
                          <Package className="h-3.5 w-3.5" />
                          {bn ? "প্রোডাক্ট কার্ড" : "Product Card"}
                        </span>
                        <span className="font-latin text-xs font-bold text-white">
                          {bn ? "৳১,৪৫০" : "৳1,450"}
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-semibold text-white">
                        {bn
                          ? "জামদানি কটন থ্রি-পিস · M · জলপাই"
                          : "Jamdani Cotton Three-Piece · M · Olive"}
                      </p>
                    </div>
                  </div>
                )}

                {orderPlaced && (
                  <div className="flex justify-end">
                    <div className="w-[84%] space-y-2 rounded-2xl rounded-tr-sm border border-[#78D400]/35 bg-[#78D400]/10 p-3">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#78D400]">
                          <FileText className="h-3.5 w-3.5" />
                          {bn ? "অটো ইনভয়েস #1042" : "Auto Invoice #1042"}
                        </span>
                        <span className="font-latin text-xs font-bold text-white">
                          {bn ? "৳১,৫৩০" : "৳1,530"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between border-t border-[#78D400]/20 pt-2 text-[11px] text-[#D5F5A8]">
                        <span className="inline-flex items-center gap-1.5">
                          <Truck className="h-3.5 w-3.5 text-[#78D400]" />
                          {bn ? "কুরিয়ার ট্র্যাকিং লিংক যুক্ত" : "Courier tracking linked"}
                        </span>
                        <span className="font-latin">#SF-88219</span>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex justify-end">
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] text-white/75">
                    {agentMode === "ai" ? (
                      <>
                        <Bot className="h-3.5 w-3.5 text-[#78D400]" />
                        <span>
                          {bn
                            ? "এআই এজেন্ট চালু — উত্তর, অর্ডার ও রিভিউ অটো চলবে"
                            : "AI Agent active — handling replies, orders & review"}
                        </span>
                      </>
                    ) : (
                      <>
                        <User className="h-3.5 w-3.5 text-white" />
                        <span>
                          {bn
                            ? "আপনি নিজে রিপ্লাই করছেন (এআই বিরতিতে)"
                            : "You are replying directly (AI paused)"}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 border-t border-white/[0.08] bg-[#191919] px-4 py-3">
                <div className="flex-1 rounded-full border border-white/10 bg-[#121212] px-3.5 py-2 text-xs text-white/40">
                  {agentMode === "ai"
                    ? bn
                      ? "এআই এজেন্ট উত্তর দিচ্ছে..."
                      : "AI Agent is handling this chat..."
                    : bn
                      ? "মেসেজ লিখুন..."
                      : "Write a reply..."}
                </div>
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#78D400] text-[#0B0D0A]">
                  <Send className="h-3.5 w-3.5" />
                </div>
              </div>
            </div>

            {/* PANE 3: Side Panel — Product Details, Order & Auto Invoice */}
            <div className="flex flex-col justify-between bg-[#181818] p-4 lg:col-span-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                  <span className="text-xs font-bold text-white">
                    {bn ? "অর্ডার ও প্রোডাক্ট প্যানেল" : "Order & Product Panel"}
                  </span>
                  <span className="rounded-full bg-[#78D400]/15 px-2.5 py-0.5 font-latin text-[11px] font-bold text-[#78D400]">
                    #1042
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-[#202020] px-2.5 py-1 text-[11px] text-white/80">
                    <Tag className="h-3 w-3 text-[#78D400]" />
                    {bn ? "নিয়মিত ক্রেতা" : "Repeat Buyer"}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-[#202020] px-2.5 py-1 text-[11px] text-white/80">
                    <Tag className="h-3 w-3 text-[#78D400]" />
                    {bn ? "ধানমন্ডি" : "Dhanmondi"}
                  </span>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#202020] p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-bold text-white">
                      {bn ? "জামদানি কটন থ্রি-পিস" : "Jamdani Cotton Three-Piece"}
                    </p>
                    <span className="font-latin text-xs font-bold text-[#78D400]">
                      {bn ? "৳১,৪৫০" : "৳1,450"}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-white/55">
                    {bn ? "সাইজ: M · জলপাই · স্টকে ৬টি" : "Size: M · Olive · 6 in stock"}
                  </p>
                  <button
                    type="button"
                    onClick={() => setCardSent((v) => !v)}
                    className="mt-3 w-full rounded-lg border border-white/15 bg-[#151515] py-1.5 text-xs font-semibold text-white transition-colors hover:border-[#78D400] hover:text-[#78D400] cursor-pointer"
                  >
                    {cardSent
                      ? bn
                        ? "প্রোডাক্ট কার্ড পাঠানো হয়েছে ✓"
                        : "Product Card Sent ✓"
                      : bn
                        ? "প্রোডাক্ট ডিটেইলস পাঠান"
                        : "Send Product Details"}
                  </button>
                </div>

                <div className="space-y-2 rounded-xl border border-white/10 bg-[#141414] p-3.5 text-xs">
                  <div className="flex justify-between text-white/60">
                    <span>{bn ? "পণ্য (১টি)" : "Items (1)"}</span>
                    <span className="font-latin text-white">{bn ? "৳১,৪৫০" : "৳1,450"}</span>
                  </div>
                  <div className="flex justify-between text-white/60">
                    <span>{bn ? "ডেলিভারি" : "Delivery"}</span>
                    <span className="font-latin text-white">{bn ? "৳৮০" : "৳80"}</span>
                  </div>
                  <div className="flex justify-between border-t border-white/10 pt-2 font-bold text-white">
                    <span>{bn ? "মোট" : "Total"}</span>
                    <span className="font-latin text-[#78D400]">
                      {bn ? "৳১,৫৩০" : "৳1,530"}
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setOrderPlaced((v) => !v)}
                className={`mt-4 flex w-full items-center justify-center gap-2 rounded-full py-2.5 text-xs font-bold transition-colors cursor-pointer ${
                  orderPlaced
                    ? "border border-[#78D400]/45 bg-[#78D400]/15 text-[#A9EC52]"
                    : "bg-[#78D400] text-[#0B0D0A] hover:bg-[#86E600]"
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>
                  {orderPlaced
                    ? bn
                      ? "অর্ডার ও অটো ইনভয়েস পাঠানো হয়েছে"
                      : "Order Placed & Auto-Invoice Sent"
                    : bn
                      ? "অর্ডার নিন ও ইনভয়েস দিন"
                      : "Place Order & Send Invoice"}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
