"use client";

import { useState } from "react";
import {
  AlertCircle,
  BellRing,
  Bot,
  CalendarDays,
  Check,
  HeartHandshake,
  History,
  Inbox,
  Keyboard,
  Layers,
  Megaphone,
  MessageCircle,
  MessageSquareReply,
  MessagesSquare,
  Notebook,
  Package,
  PackageCheck,
  PackageSearch,
  Printer,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
  Tag,
  Truck,
  User,
  UserCheck,
  Users,
} from "lucide-react";
import { INBOX_THREADS, type Lang } from "@/data/content";
import type { SolutionSlug } from "@/data/seo";

interface FeatureSectionsProps {
  lang: Lang;
  only?: SolutionSlug;
}

export function FeatureSections({ lang, only }: FeatureSectionsProps) {
  const show = (slug: SolutionSlug) => !only || only === slug;
  const [threadIdx, setThreadIdx] = useState(0);
  const [cardSent, setCardSent] = useState(false);
  const [order10Booked, setOrder10Booked] = useState(false);
  const [deliveryView, setDeliveryView] = useState<"tracking" | "return">("tracking");
  const [humanTakeover, setHumanTakeover] = useState(false);
  const bn = lang === "bn";

  const threads = INBOX_THREADS[lang];
  const activeThread = threads[threadIdx] ?? threads[0];

  const growthTools = [
    {
      icon: Package,
      title: bn ? "পণ্য ও স্টক" : "Products & Stock",
      desc: bn
        ? "ওয়েবসাইট ছাড়াই পণ্য ও স্টক গুছিয়ে রাখুন।"
        : "Organize products, variants, and live stock without needing a website.",
    },
    {
      icon: CalendarDays,
      title: bn ? "কনটেন্ট প্ল্যানিং" : "Content Planning",
      desc: bn
        ? "নিয়মিত পোস্টের পরিকল্পনা করুন সহজেই।"
        : "Plan and organize your regular social posts effortlessly.",
    },
    {
      icon: Megaphone,
      title: bn ? "বিজ্ঞাপন" : "Meta Ads Tracking",
      desc: bn
        ? "মেটা বিজ্ঞাপনের ট্র্যাকিং গুছিয়ে নিন।"
        : "Keep your Meta ad tracking and campaign attribution structured.",
    },
    {
      icon: Store,
      title: bn ? "নিজস্ব ওয়েবসাইট" : "Your Own Website",
      desc: bn
        ? "প্রয়োজন হলেই তৈরি করুন নিজের অনলাইন স্টোর।"
        : "Launch your own online storefront whenever your brand is ready.",
    },
  ];

  const tagClasses = (tone: "amber" | "blue" | "lime") => {
    if (tone === "amber")
      return "bg-amber-500/15 text-amber-800 border-amber-500/35";
    if (tone === "blue") return "bg-sky-500/15 text-sky-800 border-sky-500/35";
    return "bg-[#78D400]/20 text-[#2E5900] border-[#78D400]/45";
  };

  return (
    <>
      {/* SECTION 03: CUSTOMER COMMUNICATION */}
      {show("unified-inbox") && (
      <section id="communication" className="w-full bg-[#FAF9F5] py-16 md:py-24">
        <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-5 lg:col-span-5">
              <div className="inline-flex items-center gap-2 font-latin text-xs font-bold tracking-wider text-[#3F7800] uppercase">
                <MessagesSquare className="h-4 w-4" />
                <span>UNIFIED INBOX</span>
              </div>
              <h2 className="text-[28px] leading-[1.25] font-extrabold text-[#141414] sm:text-[36px]">
                {bn
                  ? "দেখে জানাবেন বলেছিলেন। তারপর?"
                  : "You said “I'll check and reply.” Then what?"}
              </h2>
              <p className="text-base leading-[1.75] text-[#575C54]">
                {bn
                  ? "কাস্টমারের মেসেজ হারিয়ে গেলে বিক্রির সুযোগও হারিয়ে যেতে পারে। সব ইনবক্স একসঙ্গে রাখুন। কে কী জানতে চেয়েছেন, কাকে আবার জানাতে হবে—সহজেই খুঁজে নিন।"
                  : "When a customer message gets buried, the sale often disappears too. Keep every inbox together so you always know who asked what and who needs a reply."}
              </p>
              <ul className="space-y-3 pt-1 text-sm text-[#575C54] sm:text-[15px]">
                <li className="flex items-start gap-2.5">
                  <Tag className="mt-1 h-4 w-4 shrink-0 text-[#468200]" />
                  <span>
                    <strong className="text-[#141414]">
                      {bn ? "লেবেল ও ফলোআপ তালিকা:" : "Labels & follow-up queue:"}
                    </strong>{" "}
                    {bn
                      ? "কোন কাস্টমারের উত্তর বা ফলোআপ বাকি, এক ক্লিকেই আলাদা করুন।"
                      : "Filter who is waiting for a reply or restock check in one click."}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <MessageSquareReply className="mt-1 h-4 w-4 shrink-0 text-[#468200]" />
                  <span>
                    <strong className="text-[#141414]">
                      {bn ? "কমেন্টের আসল পোস্ট সাথেই:" : "Original post right beside comments:"}
                    </strong>{" "}
                    {bn
                      ? "কোন পণ্যের পোস্টে কমেন্ট করেছেন, আর আলাদা করে খুঁজতে হবে না।"
                      : "See the exact post and product a shopper commented on without hunting."}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <PackageSearch className="mt-1 h-4 w-4 shrink-0 text-[#468200]" />
                  <span>
                    <strong className="text-[#141414]">
                      {bn ? "ইনবক্সের পাশেই পণ্যের তথ্য:" : "Catalog right beside chat:"}
                    </strong>{" "}
                    {bn
                      ? "দাম, সাইজ বা কাপড় বারবার না খুঁজেই এক ক্লিকে প্রোডাক্ট কার্ড পাঠান।"
                      : "Send accurate price, size, and stock cards in one click."}
                  </span>
                </li>
              </ul>
              <p className="pt-1 text-base font-bold text-[#3F7800]">
                {bn
                  ? "কাস্টমারের সঙ্গে যোগাযোগ রাখুন সহজে।"
                  : "Stay responsive without the chaos."}
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm">
                <div className="flex items-center justify-between border-b border-black/[0.08] bg-[#F4F3EE] px-4 py-2.5 text-xs">
                  <span className="flex items-center gap-1.5 font-bold text-[#141414]">
                    <Inbox className="h-4 w-4 text-[#468200]" />{" "}
                    {bn ? "ইউনিফায়েড ইনবক্স প্রিভিউ" : "Unified Inbox Preview"}
                  </span>
                  <span className="text-[#575C54]">
                    {bn ? "যেকোনো কাস্টমারে ক্লিক করুন" : "Click any customer"}
                  </span>
                </div>

                <div className="grid min-h-[340px] grid-cols-1 sm:grid-cols-12">
                  <div className="divide-y divide-black/[0.07] border-b border-black/[0.08] bg-[#FAF9F5] sm:col-span-5 sm:border-r sm:border-b-0">
                    {threads.map((t, idx) => {
                      const active = idx === threadIdx;
                      return (
                        <button
                          key={t.name}
                          type="button"
                          onClick={() => {
                            setThreadIdx(idx);
                            setCardSent(false);
                          }}
                          className={`w-full border-l-4 p-3.5 text-left transition-colors cursor-pointer ${
                            active
                              ? "border-[#78D400] bg-[#F2FAE6]"
                              : "border-transparent hover:bg-black/[0.03]"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-bold text-[#141414]">{t.name}</span>
                            <span
                              className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${tagClasses(
                                t.tagTone
                              )}`}
                            >
                              {t.tag}
                            </span>
                          </div>
                          <p className="mt-1 truncate text-xs text-[#575C54]">{t.preview}</p>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex flex-col justify-between gap-4 bg-white p-4 sm:col-span-7">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between border-b border-black/[0.08] pb-2.5">
                        <div>
                          <p className="text-sm font-bold text-[#141414]">{activeThread.name}</p>
                          <p className="text-xs text-[#575C54]">{activeThread.source}</p>
                        </div>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${tagClasses(
                            activeThread.tagTone
                          )}`}
                        >
                          {activeThread.tag}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 rounded-xl border border-black/[0.08] bg-[#FAF9F5] p-2.5 text-xs text-[#575C54]">
                        <BellRing className="h-4 w-4 shrink-0 text-[#468200]" />
                        <span>{activeThread.context}</span>
                      </div>

                      <div className="rounded-xl border border-black/[0.08] bg-[#F4F3EE] p-3 text-sm text-[#141414]">
                        {activeThread.msg}
                      </div>

                      {cardSent && (
                        <div className="rounded-xl border border-[#78D400]/55 bg-[#F2FAE6] p-3 text-xs text-[#2E5900]">
                          <p className="flex items-center gap-1.5 font-bold text-[#2E5900]">
                            <Check className="h-3.5 w-3.5" />{" "}
                            {bn ? "প্রোডাক্ট কার্ড পাঠানো হয়েছে" : "Product card sent"}
                          </p>
                          <p className="mt-1">
                            {activeThread.prodTitle} · {activeThread.prodPrice}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-3 rounded-xl border border-black/[0.08] bg-[#FAF9F5] p-3">
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold text-[#3F7800]">
                          {bn ? "ইনবক্সের পাশেই পণ্যের তথ্য" : "Live product lookup"}
                        </p>
                        <p className="truncate text-xs font-bold text-[#141414] sm:text-sm">
                          {activeThread.prodTitle}
                        </p>
                        <p className="text-xs text-[#575C54]">{activeThread.prodPrice}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setCardSent(true)}
                        className="shrink-0 rounded-full bg-[#78D400] px-3.5 py-1.5 text-xs font-bold text-[#0B0D0A] transition-colors hover:bg-[#69BE00] cursor-pointer"
                      >
                        {bn ? "কার্ড পাঠান" : "Send card"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* SECTION 04: ORDER MANAGEMENT */}
      {show("order-management") && (
      <section id="orders" className="w-full bg-[#FAF9F5] py-16 md:py-24">
        <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20">
          <div className="mb-10 max-w-3xl">
            <p className="mb-2 font-latin text-xs font-bold tracking-widest text-[#3F7800] uppercase">
              ORDER MANAGEMENT
            </p>
            <h2 className="text-[28px] leading-[1.25] font-extrabold text-[#141414] sm:text-[36px] md:text-[40px]">
              {bn
                ? "চ্যাট থেকেই অর্ডার। অর্ডার থেকেই কুরিয়ার।"
                : "From chat to order. From order to courier."}
            </h2>
            <p className="mt-3 text-base leading-[1.75] text-[#575C54] md:text-lg">
              {bn
                ? "একই অর্ডার বারবার লিখতে হবে কেন? চ্যাট থেকেই পণ্য বেছে অর্ডার তৈরি করুন, কনফার্মেশন পাঠান এবং কুরিয়ারে বুক করুন।"
                : "Why write the same order three times? Pick products right from chat, confirm with the buyer, and book your courier in one continuous flow."}
            </p>
          </div>

          <div className="mb-10 rounded-2xl border border-black/10 bg-white p-6 shadow-2xs sm:p-8">
            <div className="pb-6">
              <p className="mb-5 text-sm font-medium text-[#767C73]">
                {bn ? "আগে" : "Before"}
              </p>
              <div className="flex flex-wrap items-center justify-around gap-4 text-[#575C54]">
                <div className="flex flex-col items-center gap-2">
                  <MessageCircle className="h-6 w-6" />
                  <span className="text-sm">{bn ? "চ্যাট" : "Chat"}</span>
                </div>
                <span className="text-black/30">→</span>
                <div className="flex flex-col items-center gap-2">
                  <Notebook className="h-6 w-6" />
                  <span className="text-sm">{bn ? "খাতা" : "Notebook"}</span>
                </div>
                <span className="text-black/30">→</span>
                <div className="flex flex-col items-center gap-2">
                  <Keyboard className="h-6 w-6" />
                  <span className="text-sm">{bn ? "এন্ট্রি" : "Retyping"}</span>
                </div>
                <span className="text-black/30">→</span>
                <div className="flex flex-col items-center gap-2">
                  <Truck className="h-6 w-6" />
                  <span className="text-sm">{bn ? "কুরিয়ার" : "Courier"}</span>
                </div>
              </div>
            </div>

            <div className="border-t border-black/10 pt-6">
              <p className="mb-5 text-sm font-bold text-[#3F7800]">
                {bn ? "ওপেন কমার্সে" : "With Open Commerce"}
              </p>
              <div className="flex flex-wrap items-center justify-around gap-4">
                <div className="flex flex-col items-center gap-2.5">
                  <MessagesSquare className="h-7 w-7 text-[#468200]" />
                  <span className="text-base font-bold text-[#141414]">
                    {bn ? "চ্যাট" : "Chat"}
                  </span>
                </div>
                <span className="text-lg font-bold text-[#468200]">→</span>
                <div className="flex flex-col items-center gap-2.5">
                  <ShoppingBag className="h-7 w-7 text-[#468200]" />
                  <span className="text-base font-bold text-[#141414]">
                    {bn ? "অর্ডার" : "Order"}
                  </span>
                </div>
                <span className="text-lg font-bold text-[#468200]">→</span>
                <div className="flex flex-col items-center gap-2.5">
                  <Truck className="h-7 w-7 text-[#468200]" />
                  <span className="text-base font-bold text-[#141414]">
                    {bn ? "কুরিয়ার" : "Courier"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-2xs lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/[0.08] bg-[#F4F3EE] px-4 py-3 text-xs sm:text-sm">
                <div className="flex items-center gap-2 font-bold text-[#141414]">
                  <span>{bn ? "অর্ডার প্রসেস" : "Order Processing"}</span>
                  <span className="rounded-full bg-[#78D400]/20 px-2.5 py-0.5 text-xs text-[#2E5900]">
                    {bn ? "সব চ্যানেল একসাথে" : "All channels unified"}
                  </span>
                </div>
                <span className="text-[11px] text-[#575C54]">
                  {bn ? "ক্লিক করে পরীক্ষা করুন" : "Try clicking below"}
                </span>
              </div>

              <div className="divide-y divide-black/[0.08] text-xs sm:text-sm">
                <div className="flex flex-wrap items-center justify-between gap-3 p-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-latin font-bold text-[#141414]">#10</span>
                      <span className="font-semibold text-[#141414]">
                        {bn ? "নাদিয়া রহমান" : "Nadia Rahman"}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          order10Booked
                            ? "bg-[#78D400]/20 text-[#2E5900]"
                            : "bg-amber-500/15 text-amber-800"
                        }`}
                      >
                        {order10Booked
                          ? bn
                            ? "কুরিয়ারে বুকড"
                            : "Courier booked"
                          : bn
                            ? "কনফার্ম বাকি"
                            : "To confirm"}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[#575C54]">
                      {bn
                        ? "Messenger · ধানমন্ডি, ঢাকা · ৳৮৪০"
                        : "Messenger · Dhanmondi, Dhaka · ৳840"}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setOrder10Booked((v) => !v)}
                    className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                      order10Booked
                        ? "border border-[#78D400]/55 bg-[#78D400]/20 text-[#2E5900]"
                        : "bg-[#78D400] text-[#0B0D0A] hover:bg-[#69BE00]"
                    }`}
                  >
                    {order10Booked
                      ? bn
                        ? "বুকিং সম্পন্ন ✓"
                        : "Booked ✓"
                      : bn
                        ? "কুরিয়ারে পাঠান ও প্রিন্ট"
                        : "Book Courier & Print"}
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 bg-[#FAF9F5] p-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-latin font-bold text-[#141414]">#09</span>
                      <span className="font-semibold text-[#141414]">
                        {bn ? "ইমরান হোসেন" : "Imran Hossain"}
                      </span>
                      <span className="rounded-full bg-[#78D400]/20 px-2.5 py-0.5 text-[11px] font-semibold text-[#2E5900]">
                        {bn ? "কুরিয়ারে পাঠানো হয়েছে" : "Shipped"}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[#575C54]">
                      {bn
                        ? "Messenger · মিরপুর, ঢাকা · ৳১,৩২০"
                        : "Messenger · Mirpur, Dhaka · ৳1,320"}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#3F7800]">
                    <Printer className="h-3.5 w-3.5" />{" "}
                    {bn ? "লেবেল প্রস্তুত" : "Label ready"}
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 p-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-latin font-bold text-[#141414]">#08</span>
                      <span className="font-semibold text-[#141414]">
                        {bn ? "শিরিন সুলতানা" : "Shirin Sultana"}
                      </span>
                      <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">
                        {bn ? "ডেলিভার্ড · পেইড" : "Delivered · Paid"}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[#575C54]">
                      {bn
                        ? "Facebook · উত্তরা, ঢাকা · ৳৩,১৬০"
                        : "Facebook · Uttara, Dhaka · ৳3,160"}
                    </p>
                  </div>
                  <span className="text-xs text-[#575C54]">
                    {bn ? "সম্পন্ন" : "Completed"}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-5">
              <div className="flex items-start gap-3 rounded-xl border border-black/10 bg-white p-4">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#468200]" />
                <p className="text-sm leading-relaxed text-[#575C54]">
                  {bn
                    ? "কাস্টমারের নাম, ঠিকানা ও ফোন নম্বর নতুন করে কপি-পেস্ট করতে হয় না।"
                    : "No copy-pasting customer names, addresses, or phone numbers."}
                </p>
              </div>
              <div className="flex items-start gap-3 rounded-xl border border-black/10 bg-white p-4">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#468200]" />
                <p className="text-sm leading-relaxed text-[#575C54]">
                  {bn
                    ? "পণ্যের সাইজ বা রঙের ভ্যারিয়েন্ট বেছে কয়েক ক্লিকেই বিল ও কনফার্মেশন তৈরি।"
                    : "Pick size or color variants and generate bills & confirmations in clicks."}
                </p>
              </div>
              <div className="flex items-start gap-3 rounded-xl border border-black/10 bg-white p-4">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#468200]" />
                <p className="text-sm leading-relaxed text-[#575C54]">
                  {bn
                    ? "যুক্ত কুরিয়ারে বুকিং ও এক ক্লিকে ইনভয়েস-লেবেল প্রিন্টের সুবিধা।"
                    : "Direct courier booking and one-click invoice & shipping label printing."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* SECTION 05: DELIVERY & AFTER-SALES */}
      {show("courier-delivery") && (
      <section id="delivery" className="w-full bg-[#FAF9F5] py-16 md:py-24">
        <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-5 lg:col-span-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-[#3F7800] uppercase">
                <Truck className="h-4 w-4" />
                <span>
                  {bn ? "ডেলিভারি ও বিক্রয়-পরবর্তী সেবা" : "DELIVERY & AFTER-SALES"}
                </span>
              </div>
              <h2 className="text-[28px] leading-[1.25] font-extrabold text-[#141414] sm:text-[36px]">
                {bn
                  ? "অর্ডার কোথায় আছে? বারবার খুঁজতে হবে না।"
                  : "Where's the parcel? Never dig for it again."}
              </h2>
              <p className="text-base leading-[1.75] text-[#575C54]">
                {bn
                  ? "ডেলিভারি আপডেট, ট্র্যাকিং, রিটার্ন কিংবা কাস্টমারের অভিযোগ—সব তথ্য থাকুক একই অর্ডারের সঙ্গে। কাস্টমারকে আপডেট দিন, পুরোনো তথ্য খুঁজে সময় নষ্ট না করে।"
                  : "Delivery updates, tracking IDs, exchanges, and complaints stay linked to the exact order—so you resolve issues in seconds."}
              </p>
              <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
                <div className="rounded-xl border border-black/10 bg-white p-4">
                  <PackageCheck className="mb-2 h-5 w-5 text-[#468200]" />
                  <p className="text-sm font-bold text-[#141414]">
                    {bn ? "যুক্ত ট্র্যাকিং আপডেট" : "Linked tracking updates"}
                  </p>
                  <p className="mt-1 text-xs text-[#575C54]">
                    {bn
                      ? "অর্ডার কনফার্মেশন ও ডেলিভারির খবর কাস্টমারকে জানানো সহজ হয়।"
                      : "Keep buyers informed from confirmation through doorstep delivery."}
                  </p>
                </div>
                <div className="rounded-xl border border-black/10 bg-white p-4">
                  <RotateCcw className="mb-2 h-5 w-5 text-[#468200]" />
                  <p className="text-sm font-bold text-[#141414]">
                    {bn ? "সহজ রিটার্ন ও অভিযোগ" : "Smooth returns & support"}
                  </p>
                  <p className="mt-1 text-xs text-[#575C54]">
                    {bn
                      ? "আগের চ্যাট, অর্ডার ও কুরিয়ারের তথ্য একসাথে থাকায় দ্রুত সমাধান।"
                      : "Chat, order, and courier records on one screen for fast resolution."}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="space-y-5 rounded-2xl border border-black/10 bg-white p-5 shadow-2xs sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/[0.08] pb-4">
                  <div>
                    <p className="text-xs text-[#575C54]">
                      {bn ? "যুক্ত অর্ডার ও চ্যাট টাইমলাইন" : "Linked order & chat timeline"}
                    </p>
                    <p className="text-base font-bold text-[#141414]">
                      {bn
                        ? "অর্ডার #১০২৪ · নাদিয়া রহমান"
                        : "Order #1024 · Nadia Rahman"}
                    </p>
                  </div>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => setDeliveryView("tracking")}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                        deliveryView === "tracking"
                          ? "bg-[#78D400] text-[#0B0D0A]"
                          : "border border-black/12 bg-[#FAF9F5] text-[#575C54] hover:text-[#141414]"
                      }`}
                    >
                      {bn ? "ডেলিভারি ট্র্যাকিং" : "Delivery Tracking"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeliveryView("return")}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                        deliveryView === "return"
                          ? "bg-[#78D400] text-[#0B0D0A]"
                          : "border border-black/12 bg-[#FAF9F5] text-[#575C54] hover:text-[#141414]"
                      }`}
                    >
                      {bn ? "রিটার্ন / অভিযোগ" : "Return / Exchange"}
                    </button>
                  </div>
                </div>

                {deliveryView === "tracking" ? (
                  <ol className="relative ml-3 space-y-5 border-l-2 border-[#78D400]">
                    <li className="ml-5">
                      <span className="absolute -left-[9px] h-4 w-4 rounded-full border-2 border-white bg-[#78D400]" />
                      <p className="text-sm font-bold text-[#141414]">
                        {bn ? "চ্যাট থেকে অর্ডার কনফার্মড" : "Order confirmed from chat"}
                      </p>
                      <p className="text-xs text-[#575C54]">
                        {bn
                          ? "মূল Messenger চ্যাট ও পণ্যের ছবি অর্ডারের সাথে যুক্ত আছে।"
                          : "Original Messenger thread and product photo remain attached."}
                      </p>
                    </li>
                    <li className="ml-5">
                      <span className="absolute -left-[9px] h-4 w-4 rounded-full border-2 border-white bg-[#78D400]" />
                      <p className="text-sm font-bold text-[#141414]">
                        {bn
                          ? "প্যাকিং সম্পন্ন ও কুরিয়ারে বুকড"
                          : "Packed & booked with courier"}
                      </p>
                      <p className="text-xs text-[#575C54]">
                        {bn
                          ? "ট্র্যাকিং আইডি তৈরি হয়েছে—আলাদা করে কুরিয়ার পোর্টালে খুঁজতে হচ্ছে না।"
                          : "Tracking ID synced automatically—no switching to courier portals."}
                      </p>
                    </li>
                    <li className="ml-5">
                      <span className="absolute -left-[9px] h-4 w-4 rounded-full border-2 border-white bg-[#78D400]" />
                      <p className="text-sm font-bold text-[#141414]">
                        {bn
                          ? "ডেলিভারি সম্পন্ন ও খোঁজ নেওয়া"
                          : "Delivered & post-delivery check-in"}
                      </p>
                      <p className="text-xs text-[#575C54]">
                        {bn
                          ? "ডেলিভারির পর কাস্টমার সন্তুষ্ট কি না জানতে চাওয়া ও অনুমতি নিয়ে রিভিউ সংগ্রহ।"
                          : "Confirm customer satisfaction and request permission-based feedback."}
                      </p>
                    </li>
                  </ol>
                ) : (
                  <div className="space-y-4">
                    <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-4 text-sm">
                      <p className="flex items-center gap-1.5 font-bold text-amber-900">
                        <AlertCircle className="h-4 w-4 shrink-0" />{" "}
                        {bn
                          ? "কাস্টমারের বার্তা: “সাইজ M-এর বদলে L লাগবে, এক্সচেঞ্জ করা যাবে?”"
                          : "Customer message: “I need size L instead of M—can we exchange?”"}
                      </p>
                      <p className="mt-1.5 text-xs text-amber-800">
                        {bn
                          ? "পুরোনো চ্যাট, অর্ডার নম্বর আর কুরিয়ারের তথ্য আলাদা খুঁজতে হলো না—সব একই স্ক্রিনে।"
                          : "Old chats, order ID, and courier delivery proof are already linked on one screen."}
                      </p>
                    </div>
                    <div className="grid grid-cols-1 gap-2.5 text-xs sm:grid-cols-3">
                      <div className="rounded-xl border border-black/10 bg-[#FAF9F5] p-3">
                        <p className="text-[#575C54]">
                          {bn ? "মূল অর্ডার" : "Original order"}
                        </p>
                        <p className="mt-0.5 font-bold text-[#141414]">
                          {bn ? "জামদানি (M) · ৳১,৪৫০" : "Jamdani (M) · ৳1,450"}
                        </p>
                      </div>
                      <div className="rounded-xl border border-black/10 bg-[#FAF9F5] p-3">
                        <p className="text-[#575C54]">
                          {bn ? "কুরিয়ার রেকর্ড" : "Courier record"}
                        </p>
                        <p className="mt-0.5 font-bold text-[#141414]">
                          {bn ? "ডেলিভার্ড · গতকাল" : "Delivered · Yesterday"}
                        </p>
                      </div>
                      <div className="rounded-xl border border-[#78D400]/55 bg-[#F2FAE6] p-3">
                        <p className="font-semibold text-[#2E5900]">
                          {bn ? "পরবর্তী পদক্ষেপ" : "Next step"}
                        </p>
                        <p className="mt-0.5 font-bold text-[#141414]">
                          {bn ? "এক্সচেঞ্জ টিকিট যুক্ত" : "Exchange ticket linked"}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* SECTION 06: CUSTOMER RETENTION */}
      {show("customer-retention") && (
      <section id="retention" className="w-full bg-[#FAF9F5] py-16 md:py-24">
        <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="order-2 lg:order-1 lg:col-span-6">
              <div className="space-y-4 rounded-2xl border border-black/10 bg-white p-5 shadow-2xs sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#78D400]/50 bg-[#78D400]/20 text-base font-bold text-[#2E5900]">
                      {bn ? "শি" : "SS"}
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#141414]">
                        {bn ? "শিরিন সুলতানা" : "Shirin Sultana"}
                      </h3>
                      <p className="text-xs text-[#575C54]">
                        {bn
                          ? "মোট অর্ডার: ৩টি · শেষ কেনাকাটা: ১৮ দিন আগে"
                          : "Total orders: 3 · Last purchase: 18 days ago"}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border border-[#78D400]/50 bg-[#78D400]/20 px-3 py-1 text-xs font-bold text-[#2E5900]">
                    {bn ? "নিয়মিত ক্রেতা" : "Repeat buyer"}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="rounded-full border border-black/10 bg-[#FAF9F5] px-3 py-1 text-[#141414]">
                    {bn ? "পছন্দ: কটন থ্রি-পিস" : "Likes: Cotton Three-Piece"}
                  </span>
                  <span className="rounded-full border border-black/10 bg-[#FAF9F5] px-3 py-1 text-[#141414]">
                    {bn ? "সাইজ: L" : "Size: L"}
                  </span>
                  <span className="rounded-full border border-black/10 bg-[#FAF9F5] px-3 py-1 text-[#141414]">
                    {bn ? "এলাকা: উত্তরা, ঢাকা" : "Area: Uttara, Dhaka"}
                  </span>
                </div>

                <div className="divide-y divide-black/[0.08] rounded-xl border border-black/10 bg-[#FAF9F5] text-xs sm:text-sm">
                  <div className="flex items-center justify-between p-3.5">
                    <div>
                      <p className="font-semibold text-[#141414]">
                        {bn ? "মসলিন কটন থ্রি-পিস" : "Muslin Cotton Three-Piece"}
                      </p>
                      <p className="text-xs text-[#575C54]">
                        {bn ? "১৮ দিন আগে · ডেলিভার্ড" : "18 days ago · Delivered"}
                      </p>
                    </div>
                    <span className="font-bold text-[#141414]">{bn ? "৳১,৮৫০" : "৳1,850"}</span>
                  </div>
                  <div className="flex items-center justify-between p-3.5">
                    <div>
                      <p className="font-semibold text-[#141414]">
                        {bn ? "ব্লক প্রিন্ট ওড়না সেট" : "Block Print Orna Set"}
                      </p>
                      <p className="text-xs text-[#575C54]">
                        {bn ? "২ মাস আগে · ডেলিভার্ড" : "2 months ago · Delivered"}
                      </p>
                    </div>
                    <span className="font-bold text-[#141414]">{bn ? "৳১,৩১০" : "৳1,310"}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 rounded-xl border border-[#78D400]/55 bg-[#F2FAE6] p-3.5 text-xs">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#468200]" />
                  <div>
                    <p className="font-bold text-[#141414]">
                      {bn
                        ? "নতুন কটন কালেকশন এলে প্রাসঙ্গিক আপডেট"
                        : "Relevant update when new cotton arrivals drop"}
                    </p>
                    <p className="mt-0.5 text-[#575C54]">
                      {bn
                        ? "ক্রেতার গ্রুপ ও অর্ডার হিস্ট্রি দেখে অনুমোদিত চ্যানেলে সময়মতো অফার জানান (প্ল্যাটফর্মের নিয়ম ও অনুমতি সাপেক্ষে)।"
                        : "Reach segmented buyers on approved channels with timely offers (respecting platform policies and opt-in rules)."}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="order-1 space-y-5 lg:order-2 lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-[#3F7800] uppercase">
                <Users className="h-4 w-4" />
                <span>{bn ? "কাস্টমার হিস্ট্রি ও রিপিট সেল" : "CUSTOMER RETENTION"}</span>
              </div>
              <h2 className="text-[28px] leading-[1.25] font-extrabold text-[#141414] sm:text-[36px]">
                {bn
                  ? "পুরোনো কাস্টমার। নতুন বিক্রির সুযোগ।"
                  : "Past buyers. Your best next sale."}
              </h2>
              <p className="text-base leading-[1.75] text-[#575C54]">
                {bn
                  ? "কেন শুধু নতুন কাস্টমারের পেছনে ছুটবেন? কে কী কিনেছেন, কার কোন পণ্য পছন্দ, কাকে নতুন অফার জানানো যায়—সব তথ্য কাজে লাগান।"
                  : "Why chase only new ad clicks? Put real purchase history, preferences, and buyer segments to work for repeat revenue."}
              </p>
              <ul className="space-y-2.5 text-sm text-[#575C54] sm:text-[15px]">
                <li className="flex items-start gap-2.5">
                  <History className="mt-1 h-4 w-4 shrink-0 text-[#468200]" />
                  <span>
                    {bn
                      ? "পুরোনো চ্যাট না খুঁজেই এক নজরে কাস্টমারের আগের অর্ডার ও পছন্দের তালিকা।"
                      : "See every buyer's past orders and preferences without scrolling old chats."}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Layers className="mt-1 h-4 w-4 shrink-0 text-[#468200]" />
                  <span>
                    {bn
                      ? "কেনাকাটার ধরন ও আগ্রহ অনুযায়ী কাস্টমার গ্রুপ তৈরি।"
                      : "Segment customers cleanly by buying habits and favorite categories."}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <HeartHandshake className="mt-1 h-4 w-4 shrink-0 text-[#468200]" />
                  <span>
                    {bn
                      ? "প্ল্যাটফর্মের নিয়ম ও অনুমতি মেনে প্রাসঙ্গিক ফলোআপ ও অফার।"
                      : "Send relevant, permission-compliant follow-ups and seasonal offers."}
                  </span>
                </li>
              </ul>
              <p className="pt-1 text-base font-bold text-[#3F7800]">
                {bn
                  ? "কাস্টমারকে চিনুন। সম্পর্ক ধরে রাখুন। আবার বিক্রির সুযোগ তৈরি করুন।"
                  : "Know your buyers. Keep the relationship. Drive repeat orders."}
              </p>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* SECTION 07: AI & AUTOMATION */}
      {show("ai-assistant") && (
      <section id="automation" className="w-full bg-[#FAF9F5] py-16 md:py-24">
        <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-5 lg:col-span-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-[#3F7800] uppercase">
                <Bot className="h-4 w-4" />
                <span>{bn ? "মানুষের তত্ত্বাবধানে এআই সহায়তা" : "HUMAN-IN-THE-LOOP AI"}</span>
              </div>
              <h2 className="text-[28px] leading-[1.25] font-extrabold text-[#141414] sm:text-[36px]">
                {bn
                  ? "ব্যবসা বড় করুন, কাজের চাপ নয়।"
                  : "Scale your sales, not your workload."}
              </h2>
              <p className="text-base leading-[1.75] text-[#575C54]">
                {bn
                  ? "প্রতিটি মেসেজের উত্তর, অর্ডার নেওয়া আর ফলোআপের জন্য সব সময় আপনাকেই ব্যস্ত থাকতে হবে কেন? এআইকে দৈনন্দিন কাজে সাহায্য করতে দিন। যেখানে আপনার প্রয়োজন, সেখানে নিজেই দায়িত্ব নিন।"
                  : "Let AI handle routine pricing, stock replies, and order capture—while you step in personally with a single click whenever a buyer needs you."}
              </p>
              <div className="space-y-2 rounded-xl border border-black/10 bg-white p-4 text-sm">
                <p className="flex items-center gap-2 font-bold text-[#141414]">
                  <ShieldCheck className="h-4 w-4 text-[#468200]" />{" "}
                  {bn ? "নিয়ন্ত্রণ সব সময় আপনার হাতেই" : "Always under your control"}
                </p>
                <p className="text-xs leading-relaxed text-[#575C54] sm:text-sm">
                  {bn
                    ? "দাম, সাইজ বা সাধারণ প্রশ্নের উত্তর ও অর্ডার নেওয়ার কাজে এআই সাহায্য করবে; আর বিশেষ কোনো অনুরোধ বা আলোচনায় আপনি এক ক্লিকেই নিজে কথা বলবেন।"
                    : "AI handles repetitive questions accurately using your catalog, and hands over immediately for custom or bulk requests."}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.08] bg-[#F4F3EE] px-4 py-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#141414] sm:text-sm">
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${
                        humanTakeover ? "bg-amber-500" : "bg-[#4D9100]"
                      }`}
                    />
                    <span>
                      {humanTakeover
                        ? bn
                          ? "আপনি সরাসরি কথা বলছেন (এআই বিরতিতে)"
                          : "You are replying live (AI paused)"
                        : bn
                          ? "এআই সহায়তা চালু (সাধারণ উত্তর ও অর্ডার)"
                          : "AI Assistant active (routine replies & orders)"}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setHumanTakeover((v) => !v)}
                    className="rounded-full bg-[#78D400] px-4 py-1.5 text-xs font-bold text-[#0B0D0A] transition-colors hover:bg-[#69BE00] cursor-pointer"
                  >
                    {humanTakeover
                      ? bn
                        ? "আবার এআই চালু করুন"
                        : "Resume AI"
                      : bn
                        ? "নিজে দায়িত্ব নিন"
                        : "Take over chat"}
                  </button>
                </div>

                <div className="space-y-3.5 p-5 text-sm">
                  <div className="flex justify-start">
                    <div className="max-w-[85%] rounded-2xl rounded-tl-sm border border-black/10 bg-[#FAF9F5] px-4 py-2.5">
                      <p className="mb-0.5 text-[11px] font-semibold text-[#767C73]">
                        {bn ? "কাস্টমার · রাত ১১:২০" : "Customer · 11:20 PM"}
                      </p>
                      <p className="text-[#141414]">
                        {bn
                          ? "জামদানি থ্রি-পিসটার দাম কত আর ঢাকার ভেতরে কবে পাব?"
                          : "How much is the Jamdani Three-Piece and when can I get it inside Dhaka?"}
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <div className="max-w-[85%] rounded-2xl rounded-tr-sm border border-[#78D400]/55 bg-[#F2FAE6] px-4 py-2.5">
                      <p className="mb-0.5 flex items-center gap-1 text-[11px] font-bold text-[#2E5900]">
                        <Bot className="h-3.5 w-3.5" />{" "}
                        {bn ? "এআই সহকারী · তাৎক্ষণিক উত্তর" : "AI Assistant · Instant reply"}
                      </p>
                      <p className="text-[#141414]">
                        {bn
                          ? "আসসালামু আলাইকুম! জামদানি কটন থ্রি-পিসটির দাম ৳১,৪৫০। ঢাকার ভেতরে সাধারণত ২–৩ কর্মদিবসে ডেলিভারি হয়। অর্ডার করতে চাইলে আপনার সাইজ, ঠিকানা ও ফোন নম্বর দিলে এখনি কনফার্ম করে দিচ্ছি।"
                          : "Hello! The Jamdani Cotton Three-Piece is ৳1,450. Delivery inside Dhaka takes 2–3 working days. Share your size, address, and phone number to confirm your order right now."}
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-start">
                    <div className="max-w-[85%] rounded-2xl rounded-tl-sm border border-black/10 bg-[#FAF9F5] px-4 py-2.5">
                      <p className="mb-0.5 text-[11px] font-semibold text-[#767C73]">
                        {bn ? "কাস্টমার · রাত ১১:২২" : "Customer · 11:22 PM"}
                      </p>
                      <p className="text-[#141414]">
                        {bn
                          ? "আমি বিয়ের অনুষ্ঠানের জন্য একসাথে ১২ পিস নিতে চাই, একটু আলাদা কথা বলতে পারব?"
                          : "I want to order 12 pieces for a wedding event—can I talk to someone about bulk pricing?"}
                      </p>
                    </div>
                  </div>

                  {!humanTakeover ? (
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-500/35 bg-amber-500/10 p-3.5 text-xs">
                      <span className="flex items-center gap-1.5 font-semibold text-amber-900">
                        <UserCheck className="h-4 w-4" />{" "}
                        {bn
                          ? "বিশেষ অনুরোধ শনাক্ত হয়েছে—আপনার হস্তক্ষেপের জন্য প্রস্তুত।"
                          : "Custom request detected — ready for your personal reply."}
                      </span>
                      <span className="text-amber-800">
                        {bn
                          ? "উপরের “নিজে দায়িত্ব নিন” বাটনে ক্লিক করুন"
                          : "Click “Take over chat” above"}
                      </span>
                    </div>
                  ) : (
                    <div className="flex justify-end">
                      <div className="max-w-[85%] rounded-2xl rounded-tr-sm border border-black/15 bg-[#141414] px-4 py-2.5 text-white">
                        <p className="mb-0.5 flex items-center gap-1 text-[11px] font-semibold text-[#78D400]">
                          <User className="h-3.5 w-3.5" />{" "}
                          {bn
                            ? "আপনি (দোকানের মালিক) · সরাসরি উত্তর"
                            : "You (Shop Owner) · Live reply"}
                        </p>
                        <p>
                          {bn
                            ? "অবশ্যই আপু! ১২ পিস বাল্ক অর্ডারের জন্য আমি নিজেই আপনাকে বিশেষ মূল্য ও ডেলিভারির সময় জানিয়ে দিচ্ছি।"
                            : "Of course! For 12 pieces I'll share a special wedding bundle rate and priority delivery timeline right now."}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* SECTION 08: GROWTH TOOLS */}
      {show("growth-tools") && (
      <section id="growth" className="w-full bg-[#FAF9F5] py-16 md:py-24">
        <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20">
          <div className="mb-10 max-w-2xl">
            <p className="mb-2 font-latin text-xs font-bold tracking-widest text-[#3F7800] uppercase">
              GROWTH TOOLS
            </p>
            <h2 className="text-[28px] leading-[1.25] font-extrabold text-[#141414] sm:text-[36px] md:text-[40px]">
              {bn
                ? "আজ ফেসবুকে। কাল নিজের ওয়েবসাইটে।"
                : "On Facebook today. On your own website tomorrow."}
            </h2>
            <p className="mt-3 text-base text-[#575C54] md:text-lg">
              {bn
                ? "আপনার ব্যবসা যেভাবে বড় হবে, ওপেন কমার্সও সেভাবে পাশে থাকবে।"
                : "As your business grows, Open Commerce scales right alongside you."}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {growthTools.map((tool) => {
              const Icon = tool.icon;
              return (
                <div
                  key={tool.title}
                  className="rounded-2xl border border-black/10 bg-white p-6 shadow-2xs transition-colors hover:border-[#78D400]"
                >
                  <Icon className="mb-4 h-6 w-6 text-[#468200]" />
                  <h3 className="text-lg font-bold text-[#141414]">{tool.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#575C54]">
                    {tool.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      )}
    </>
  );
}
