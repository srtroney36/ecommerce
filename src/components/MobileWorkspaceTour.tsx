"use client";

import { useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import {
  ChevronLeft,
  Inbox,
  Menu,
  Package,
  Search,
  Send,
  ShoppingBag,
  Sparkles,
  Truck,
  Check,
} from "lucide-react";
import type { Lang } from "@/data/content";
import { ChannelAppIcon, type ChannelId } from "@/components/HeroFlowVisual";

/**
 * Level 1 on phones: a self-playing guided tour of the Open Commerce mobile app.
 *   0 inbox → 1 open chat → 2 tools sheet: send product card → 3 order tab: confirm order
 *   → 4 courier tab: book courier → 5 tracking link lands in the chat → loop
 *
 * In a real mobile app the bottom tab bar hides inside a conversation, so the desktop
 * right-side panel becomes a lime "tools" button beside the composer that opens a bottom
 * sheet (Products · Order · Courier).
 */

type Step = 0 | 1 | 2 | 3 | 4 | 5;
const DURATIONS: Record<Step, number> = { 0: 2600, 1: 2600, 2: 3000, 3: 3000, 4: 3000, 5: 3400 };

/** Where the "finger" taps on each step (percent of the screen). */
const TAPS: Partial<Record<Step, CSSProperties>> = {
  0: { top: "27.5%", left: "50%" },
  1: { top: "93.5%", left: "11%" },
  2: { top: "63%", left: "82%" },
  3: { top: "93%", left: "50%" },
  4: { top: "93%", left: "50%" },
};

const PHONE_H = 590; // base phone height in px (incl. bezel); width 286 → real-phone ratio ≈ 0.485

interface MobileWorkspaceTourProps {
  lang: Lang;
  /** Phone only (no caption or dots) — used beside the desktop workspace. */
  bare?: boolean;
  /** Scale the phone so its height exactly matches this element's on-screen height. */
  matchRef?: RefObject<HTMLElement | null>;
}

export function MobileWorkspaceTour({ lang, bare = false, matchRef }: MobileWorkspaceTourProps) {
  const bn = lang === "bn";
  const ref = useRef<HTMLDivElement | null>(null);
  const [step, setStep] = useState<Step>(0);
  const [live, setLive] = useState(false);
  const [cycle, setCycle] = useState(0); // bumps when the user picks a step, restarting the timer

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const [scale, setScale] = useState(1);
  useEffect(() => {
    const target = matchRef?.current;
    if (!target) return;
    const ro = new ResizeObserver(() => {
      const h = target.getBoundingClientRect().height;
      if (h > 0) setScale(h / PHONE_H);
    });
    ro.observe(target);
    return () => ro.disconnect();
  }, [matchRef]);

  useEffect(() => {
    if (!live) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setStep((s) => ((s + 1) % 6) as Step), DURATIONS[step]);
    return () => window.clearTimeout(t);
  }, [step, live, cycle]);

  const captions = bn
    ? [
        "সব চ্যানেলের মেসেজ এক ইনবক্সে",
        "চ্যাট খুলুন — এআই উত্তর সাজিয়ে রাখে",
        "টুলস থেকে পণ্য খুঁজে কার্ড পাঠান",
        "চ্যাট থেকেই অর্ডার তৈরি",
        "এক ট্যাপে কুরিয়ারে বুকিং",
        "ট্র্যাকিং লিংক কাস্টমারের কাছে",
      ]
    : [
        "Every channel in one inbox",
        "Open a chat — AI drafts the reply",
        "Use tools to find and send a product card",
        "Create the order right from the chat",
        "Book the courier in one tap",
        "The tracking link reaches the customer",
      ];

  const sheetOpen = step >= 2 && step <= 4;
  const tab = step === 2 ? "product" : step === 3 ? "order" : "courier";
  const productSent = step >= 3;
  const orderDone = step >= 5;
  const tap = TAPS[step];

  const phone = (
    <>
      {/* Phone */}
      <div className="relative h-[590px] w-[286px] shrink-0 rounded-[46px] bg-[#141414] p-[10px] shadow-[0_30px_60px_-30px_rgba(20,20,20,0.55)]">
        <div className="relative h-full w-full overflow-hidden rounded-[37px] bg-[#FAF9F5] text-[#141414]">
          {/* Status bar + island */}
          <div className="absolute inset-x-0 top-0 z-40 flex h-9 items-center justify-between px-6 font-latin text-[11px] font-semibold">
            <span>9:41</span>
            <span className="absolute top-2 left-1/2 h-[22px] w-[84px] -translate-x-1/2 rounded-full bg-[#141414]" />
            <span className="flex items-center gap-1">
              <span className="h-2 w-3 rounded-[2px] border border-current" />
            </span>
          </div>

          {/* ---------------- Inbox screen ---------------- */}
          <div
            className={`absolute inset-0 flex flex-col pt-9 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              step >= 1 ? "-translate-x-[30%] opacity-40" : "translate-x-0 opacity-100"
            }`}
          >
            <div className="px-4 pt-2 pb-2">
              <p className="text-[20px] font-bold">{bn ? "ইনবক্স" : "Inbox"}</p>
              <div className="mt-2 flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-[11px] text-black/40 shadow-[0_1px_2px_rgba(20,20,20,0.06)]">
                <Search className="h-3.5 w-3.5" />
                {bn ? "নাম বা নম্বর খুঁজুন" : "Search name or number"}
              </div>
              <div className="mt-2.5 flex gap-1.5 text-[10.5px] font-semibold">
                <span className="rounded-full bg-[#141414] px-2.5 py-1 text-white">{bn ? "সব ২৪" : "All 24"}</span>
                <span className="rounded-full bg-white px-2.5 py-1 text-black/60">{bn ? "লিড ৯" : "Leads 9"}</span>
                <span className="rounded-full bg-white px-2.5 py-1 text-black/60">{bn ? "ইস্যু ২" : "Issues 2"}</span>
              </div>
            </div>
            <div className="flex-1 space-y-1.5 px-3">
              {(
                [
                  { ch: "fb", name: bn ? "নাদিয়া রহমান" : "Nadia Rahman", msg: bn ? "জলপাই জামদানি M সাইজ আছে?" : "Olive Jamdani in M?", time: bn ? "২মি" : "2m", label: bn ? "অর্ডার প্রস্তুত" : "Ready", tone: "bg-[#78D400]/20 text-[#2E5900]", unread: true },
                  { ch: "wa", name: bn ? "তানভীর আহমেদ" : "Tanvir Ahmed", msg: bn ? "পাঞ্জাবি L এর ছবি দিবেন?" : "Photo of Panjabi L?", time: bn ? "৯মি" : "9m", label: bn ? "নতুন লিড" : "New lead", tone: "bg-sky-500/15 text-sky-800", unread: true },
                  { ch: "ig", name: bn ? "শিরিন সুলতানা" : "Shirin Sultana", msg: bn ? "দাম কত আপু?" : "Price please?", time: bn ? "২৪মি" : "24m", label: bn ? "ফলোআপ" : "Follow-up", tone: "bg-amber-500/15 text-amber-800", unread: false },
                  { ch: "web", name: bn ? "রাফি খান" : "Rafi Khan", msg: bn ? "সাইজ এক্সচেঞ্জ করতে চাই" : "Need a size exchange", time: bn ? "১ঘ" : "1h", label: bn ? "ইস্যু" : "Issue", tone: "bg-rose-500/15 text-rose-800", unread: false },
                ] as { ch: ChannelId; name: string; msg: string; time: string; label: string; tone: string; unread: boolean }[]
              ).map((t, i) => (
                <div
                  key={t.name}
                  className={`flex items-center gap-2.5 rounded-2xl px-2.5 py-2 ${
                    i === 0 && step === 0 ? "bg-white shadow-[0_0_0_1.5px_#78D400]" : "bg-white/70"
                  }`}
                >
                  <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E8E6DE] text-[12px] font-bold">
                    {t.name.slice(0, 1)}
                    <span className="absolute -right-1 -bottom-1 scale-75">
                      <ChannelAppIcon id={t.ch} />
                    </span>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-2">
                      <span className="truncate text-[12px] font-bold">{t.name}</span>
                      <span className="shrink-0 text-[9.5px] text-black/40">{t.time}</span>
                    </span>
                    <span className="mt-0.5 flex items-center justify-between gap-2">
                      <span className="truncate text-[10.5px] text-black/55">{t.msg}</span>
                      {t.unread && <span className="h-2 w-2 shrink-0 rounded-full bg-[#78D400]" />}
                    </span>
                    <span className={`mt-1 inline-block rounded-full px-1.5 py-0.5 text-[9px] font-semibold ${t.tone}`}>{t.label}</span>
                  </span>
                </div>
              ))}
            </div>
            {/* Bottom tab bar (inbox level only) */}
            <div className="flex items-center justify-around border-t border-black/[0.06] bg-white px-2 pt-2 pb-5 text-[9.5px] font-semibold">
              {[
                { icon: Inbox, label: bn ? "ইনবক্স" : "Inbox", active: true },
                { icon: ShoppingBag, label: bn ? "অর্ডার" : "Orders" },
                { icon: Package, label: bn ? "পণ্য" : "Products" },
                { icon: Menu, label: bn ? "আরও" : "More" },
              ].map(({ icon: Icon, label, active }) => (
                <span key={label} className={`flex flex-col items-center gap-0.5 ${active ? "text-[#3F7800]" : "text-black/40"}`}>
                  <Icon className="h-4 w-4" />
                  {label}
                </span>
              ))}
            </div>
          </div>

          {/* ---------------- Chat screen ---------------- */}
          <div
            className={`absolute inset-0 flex flex-col bg-[#FAF9F5] pt-9 shadow-[-12px_0_30px_-20px_rgba(20,20,20,0.4)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              step >= 1 ? "translate-x-0" : "translate-x-full"
            }`}
          >
            <div className="flex items-center gap-2 border-b border-black/[0.06] bg-white px-3 py-2">
              <ChevronLeft className="h-5 w-5 text-black/50" />
              <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[#E8E6DE] text-[11px] font-bold">
                {bn ? "না" : "N"}
                <span className="absolute -right-1 -bottom-1 scale-[0.65]">
                  <ChannelAppIcon id="fb" />
                </span>
              </span>
              <span className="min-w-0 flex-1 leading-tight">
                <span className="block truncate text-[12px] font-bold">{bn ? "নাদিয়া রহমান" : "Nadia Rahman"}</span>
                <span className="block truncate text-[9.5px] text-black/45">Messenger · 01712-340001</span>
              </span>
              <span className="rounded-full bg-[#78D400]/20 px-2 py-0.5 text-[9px] font-semibold text-[#2E5900]">{bn ? "এআই চালু" : "AI on"}</span>
            </div>

            <div className="flex flex-1 flex-col gap-2 overflow-hidden px-3 py-3">
              <div className="max-w-[82%] rounded-2xl rounded-bl-md bg-white px-3 py-2 text-[11px] leading-snug shadow-[0_1px_2px_rgba(20,20,20,0.06)]">
                {bn ? "আপু, জলপাই জামদানি M সাইজ আছে? ধানমন্ডিতে ডেলিভারি চার্জ কত?" : "Is the olive Jamdani in M? Delivery charge to Dhanmondi?"}
              </div>

              {!productSent && (
                <div className="rounded-xl border border-[#78D400]/60 bg-[#F2FAE6] px-2.5 py-2 text-[10.5px] leading-snug">
                  <span className="mb-1 flex items-center gap-1 font-bold text-[#3F7800]">
                    <Sparkles className="h-3 w-3" /> {bn ? "এআই সাজেশন" : "AI suggestion"}
                  </span>
                  {bn ? "জি আপু, M সাইজ স্টকে আছে (৳১,৪৫০)। ধানমন্ডিতে ডেলিভারি ৳৮০।" : "Yes, M is in stock (৳1,450). Delivery to Dhanmondi is ৳80."}
                </div>
              )}

              {productSent && (
                <div className="oc-tour-in ml-auto w-[70%] overflow-hidden rounded-2xl rounded-br-md bg-[#141414] text-white">
                  <div className="flex h-16 items-center justify-center bg-[#2A3324] text-[10px] font-semibold text-[#A9EC52]">
                    <Package className="mr-1.5 h-4 w-4" /> {bn ? "জলপাই জামদানি" : "Olive Jamdani"}
                  </div>
                  <div className="flex items-center justify-between px-2.5 py-1.5 text-[10.5px]">
                    <span>{bn ? "M · ৬টি স্টকে" : "M · 6 in stock"}</span>
                    <span className="font-latin font-bold text-[#78D400]">৳1,450</span>
                  </div>
                </div>
              )}

              {orderDone && (
                <div className="oc-tour-in ml-auto max-w-[82%] rounded-2xl rounded-br-md bg-[#141414] px-3 py-2 text-[10.5px] leading-snug text-white">
                  <span className="mb-0.5 flex items-center gap-1 font-bold text-[#78D400]">
                    <Check className="h-3 w-3" strokeWidth={3} /> {bn ? "অর্ডার #1042 কনফার্মড" : "Order #1042 confirmed"}
                  </span>
                  {bn ? "Steadfast-এ বুক হয়েছে। ট্র্যাকিং: " : "Booked with Steadfast. Tracking: "}
                  <span className="font-latin text-[#A9EC52] underline">sfc.bd/t/88240</span>
                </div>
              )}
            </div>

            {/* Composer — the lime tools button is the mobile "side panel" */}
            <div className="flex items-center gap-2 border-t border-black/[0.06] bg-white px-3 pt-2 pb-5">
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#78D400] text-[#0B0D0A] transition-transform duration-300 ${
                  sheetOpen ? "rotate-45" : ""
                }`}
              >
                <ShoppingBag className="h-4 w-4" />
              </span>
              <span className="flex-1 rounded-full bg-[#F1F0EA] px-3 py-2 text-[10.5px] text-black/40">
                {bn ? "মেসেজ লিখুন…" : "Type a message…"}
              </span>
              <Send className="h-4 w-4 text-[#3F7800]" />
            </div>
          </div>

          {/* ---------------- Tools bottom sheet ---------------- */}
          <div
            className={`absolute inset-0 z-20 bg-black/35 transition-opacity duration-300 ${sheetOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
          />
          <div
            className={`absolute inset-x-0 bottom-0 z-30 flex h-[62%] flex-col rounded-t-[24px] bg-white px-4 pt-2 pb-5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              sheetOpen ? "translate-y-0" : "translate-y-full"
            }`}
          >
            <span className="mx-auto mb-2.5 h-1 w-9 rounded-full bg-black/15" />
            <div className="mb-3 grid grid-cols-3 rounded-full bg-[#F1F0EA] p-0.5 text-center text-[10.5px] font-bold">
              {[
                { k: "product", label: bn ? "পণ্য" : "Products" },
                { k: "order", label: bn ? "অর্ডার" : "Order" },
                { k: "courier", label: bn ? "কুরিয়ার" : "Courier" },
              ].map((t) => (
                <span key={t.k} className={`rounded-full py-1.5 transition-colors ${tab === t.k ? "bg-[#141414] text-white" : "text-black/50"}`}>
                  {t.label}
                </span>
              ))}
            </div>

            {tab === "product" && (
              <div key="product" className="oc-tour-in flex flex-1 flex-col gap-2">
                <div className="flex items-center gap-2 rounded-xl bg-[#F1F0EA] px-3 py-2 text-[10.5px] text-black/50">
                  <Search className="h-3.5 w-3.5" /> {bn ? "জামদানি" : "Jamdani"}
                </div>
                {[
                  { name: bn ? "জলপাই জামদানি" : "Olive Jamdani", meta: bn ? "M · ৬টি আছে" : "M · 6 left", price: "৳1,450", hit: true },
                  { name: bn ? "নীল জামদানি" : "Blue Jamdani", meta: bn ? "L · ২টি আছে" : "L · 2 left", price: "৳1,650", hit: false },
                ].map((p) => (
                  <div key={p.name} className={`flex items-center gap-2.5 rounded-xl border px-2.5 py-2 ${p.hit ? "border-[#78D400]" : "border-black/[0.06]"}`}>
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#2A3324] text-[#A9EC52]">
                      <Package className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 flex-1 leading-tight">
                      <span className="block truncate text-[11px] font-bold">{p.name}</span>
                      <span className="block text-[9.5px] text-black/45">
                        {p.meta} · <span className="font-latin font-semibold text-[#3F7800]">{p.price}</span>
                      </span>
                    </span>
                    <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${p.hit ? "bg-[#141414] text-white" : "bg-[#F1F0EA] text-black/50"}`}>
                      {bn ? "পাঠান" : "Send"}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {tab === "order" && (
              <div key="order" className="oc-tour-in flex flex-1 flex-col">
                <div className="space-y-1.5 rounded-xl bg-[#F1F0EA] p-3 text-[10.5px]">
                  <Row a={bn ? "ক্রেতা" : "Customer"} b={bn ? "নাদিয়া · ধানমন্ডি ৭" : "Nadia · Dhanmondi 7"} />
                  <Row a={bn ? "পণ্য" : "Item"} b={bn ? "জলপাই জামদানি (M)" : "Olive Jamdani (M)"} />
                  <Row a={bn ? "ডেলিভারি" : "Delivery"} b="৳80" />
                  <div className="border-t border-black/10 pt-1.5">
                    <Row a={bn ? "মোট" : "Total"} b="৳1,530" bold />
                  </div>
                </div>
                <span className="mt-auto flex items-center justify-center gap-1.5 rounded-full bg-[#78D400] py-2.5 text-[11.5px] font-bold text-[#0B0D0A]">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} /> {bn ? "অর্ডার কনফার্ম" : "Confirm order"}
                </span>
              </div>
            )}

            {tab === "courier" && (
              <div key="courier" className="oc-tour-in flex flex-1 flex-col">
                <div className="flex items-center justify-between rounded-xl border border-[#78D400] px-3 py-2.5">
                  <span className="flex items-center gap-2 text-[11px] font-bold">
                    <Truck className="h-4 w-4 text-[#3F7800]" /> Steadfast
                  </span>
                  <span className="text-[10px] font-semibold text-black/50">COD · ৳1,530</span>
                </div>
                <p className="mt-2 rounded-xl bg-[#F1F0EA] px-3 py-2 text-[10.5px] text-black/60">
                  {bn ? "ঠিকানা ও ফোন নম্বর চ্যাট থেকে নেওয়া হয়েছে" : "Address and phone taken from the chat"}
                </p>
                <span className="mt-auto flex items-center justify-center gap-1.5 rounded-full bg-[#141414] py-2.5 text-[11.5px] font-bold text-white">
                  <Truck className="h-3.5 w-3.5 text-[#78D400]" /> {bn ? "কুরিয়ারে পাঠান" : "Send to courier"}
                </span>
              </div>
            )}
          </div>

          {/* Tap hint */}
          {tap && (
            <span key={`tap-${step}`} className="oc-tour-tap pointer-events-none absolute z-50 h-9 w-9" style={tap}>
              <span className="absolute inset-0 rounded-full bg-[#141414]/25" />
              <span className="absolute inset-2.5 rounded-full bg-[#141414]/55" />
            </span>
          )}
        </div>
      </div>
    </>
  );

  if (bare) {
    return (
      <div ref={ref} className="shrink-0" style={{ zoom: scale }}>
        {phone}
      </div>
    );
  }

  return (
    <div ref={ref} className="flex flex-col items-center">
      {/* Caption */}
      <div className="mb-5 flex h-12 items-center gap-3">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#141414] font-latin text-[12px] font-bold text-[#78D400]">
          {bn ? ["১", "২", "৩", "৪", "৫", "৬"][step] : step + 1}
        </span>
        <p key={step} className="oc-tour-caption text-[16px] leading-snug font-semibold text-[#141414]">
          {captions[step]}
        </p>
      </div>

      {phone}

      {/* Step dots */}
      <div className="mt-5 flex items-center gap-2">
        {([0, 1, 2, 3, 4, 5] as Step[]).map((s) => (
          <button
            key={s}
            type="button"
            aria-label={captions[s]}
            onClick={() => {
              setStep(s);
              setCycle((c) => c + 1);
            }}
            className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${s === step ? "w-6 bg-[#78D400]" : "w-2 bg-black/15"}`}
          />
        ))}
      </div>
    </div>
  );
}

function Row({ a, b, bold = false }: { a: string; b: string; bold?: boolean }) {
  return (
    <span className="flex items-center justify-between gap-2">
      <span className="text-black/50">{a}</span>
      <span className={bold ? "font-latin text-[12px] font-bold text-[#141414]" : "font-semibold text-[#141414]"}>{b}</span>
    </span>
  );
}
