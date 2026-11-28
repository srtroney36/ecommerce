"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode, type Ref } from "react";
import Image from "next/image";
import {
  Check,
  CheckCircle2,
  Globe,
  Inbox,
  Loader2,
  MessageCircle,
  Package,
  PackageCheck,
  ReceiptText,
  Search,
  Send,
  Share2,
  ShoppingBag,
  Sparkles,
  ThumbsUp,
  Truck,
  type LucideIcon,
} from "lucide-react";
import type { Lang } from "@/data/content";
import { ChannelAppIcon, type ChannelId } from "@/components/HeroFlowVisual";
import { WorkspaceSidebar } from "@/components/WorkspaceSidebar";

/**
 * Level 1 on desktop: the Open Commerce workspace playing one real conversation by itself,
 * with a cursor doing the work — no steps, no captions.
 *
 *   a message arrives → open it and reply → the customer sends a screenshot of a post →
 *   send the AI-matched product card → the customer asks for another item → search it and send
 *   its card → the customer types their details → the order fills itself → confirm the order →
 *   send the invoice (the customer gets the bill) → book the courier → confirm dispatch (the
 *   customer gets the tracking link). Then it loops.
 *
 * Product photos (free licences — swap for your own product shots at the same paths):
 *   saree-green.jpg   Sabesh Photography LTD · Unsplash (njVir8eVq1M) · Unsplash License
 *   panjabi-blue.jpg  Noor Alam · Unsplash (sLRFg-VC2FY) · Unsplash License
 *   panjabi-white.jpg Udith Babu K N · Pexels (37045884) · Pexels License
 */

const PHOTO = {
  saree: "/images/demo/saree-green.jpg",
  blue: "/images/demo/panjabi-blue.jpg",
  white: "/images/demo/panjabi-white.jpg",
};

type Target =
  | "thread"
  | "composer"
  | "send"
  | "recSend"
  | "search"
  | "resultSend"
  | "confirm"
  | "invoice"
  | "courier"
  | "dispatch";
type Phase = { d: number; cursor?: Target; click?: boolean };

/* One beat per row: how long it lasts, where the cursor goes, and whether it clicks there. */
const PHASES: Phase[] = [
  { d: 400 }, //                          0  quiet inbox
  { d: 800 }, //                          1  a new message pops in
  { d: 600, cursor: "thread" }, //        2
  { d: 550, click: true }, //             3  open the chat
  { d: 500, cursor: "composer" }, //      4
  { d: 850 }, //                          5  typing the reply
  { d: 400, cursor: "send" }, //          6
  { d: 450, click: true }, //             7  reply sent
  { d: 550 }, //                          8  customer typing…
  { d: 900 }, //                          9  screenshot of a post arrives
  { d: 750 }, //                          10 AI matches the product
  { d: 550, cursor: "recSend" }, //       11
  { d: 650, click: true }, //             12 product card sent
  { d: 550 }, //                          13 customer typing…
  { d: 750 }, //                          14 asks for another item
  { d: 550, cursor: "search" }, //        15
  { d: 300, click: true }, //             16 focus search
  { d: 750 }, //                          17 typing the search
  { d: 550, cursor: "resultSend" }, //    18
  { d: 650, click: true }, //             19 second card sent
  { d: 550 }, //                          20 customer typing…
  { d: 850 }, //                          21 name, address, phone
  { d: 1000 }, //                         22 the order fills itself
  { d: 550, cursor: "confirm" }, //       23
  { d: 650, click: true }, //             24 order confirmed
  { d: 500, cursor: "invoice" }, //       25
  { d: 900, click: true }, //             26 invoice → the customer gets the bill
  { d: 500, cursor: "courier" }, //       27
  { d: 700, click: true }, //             28 booking the courier…
  { d: 650 }, //                          29 booked
  { d: 500, cursor: "dispatch" }, //      30
  { d: 600, click: true }, //             31 dispatched → tracking link goes out
  { d: 2600 }, //                         32 hold
  { d: 600 }, //                          33 fade out → loop
];
const LAST = PHASES.length - 1;
const DONE = LAST - 1; // the finished picture (shown as-is with reduced motion)

/** Split into user-perceived characters so Bangla conjuncts never break while typing. */
function graphemes(text: string, lang: Lang): string[] {
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const seg = new Intl.Segmenter(lang === "bn" ? "bn" : "en", { granularity: "grapheme" });
    return Array.from(seg.segment(text), (x) => x.segment);
  }
  return Array.from(text);
}

/** Types its text out once, over `ms`. Remount (key) to type again. */
function Typed({ text, ms, lang }: { text: string; ms: number; lang: Lang }) {
  const parts = useMemo(() => graphemes(text, lang), [text, lang]);
  const [n, setN] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setN((v) => Math.min(parts.length, v + 1)), Math.max(18, ms / parts.length));
    return () => window.clearInterval(id);
  }, [parts, ms]);
  return (
    <>
      {parts.slice(0, n).join("")}
      <span className="oc-demo-caret" />
    </>
  );
}

/**
 * Demo photos are already small and display-sized (400×500, ~30–50 KB), so they're served as-is
 * (no optimizer round-trip, which is slow on first request) and loaded eagerly — the cards pop in
 * mid-animation and must show their picture instantly. They're also warmed up front (see below).
 */
function Photo({ src, className = "", pos = "50% 30%" }: { src: string; className?: string; pos?: string }) {
  // A plain in-flow image (not `fill`/absolute): absolutely positioned images inside animated,
  // rounded, clipped boxes in a zoomed window can fail to paint in some browsers (WebKit).
  return (
    <span className={`block overflow-hidden bg-[#E8E6DE] ${className}`}>
      <Image
        src={src}
        alt=""
        width={400}
        height={500}
        unoptimized
        loading="eager"
        className="block h-full w-full object-cover"
        style={{ objectPosition: pos }}
      />
    </span>
  );
}

/** New chat items grow in, pushing older ones up like a real chat. */
function ChatItem({ out = false, children }: { out?: boolean; children: ReactNode }) {
  return (
    <div className="oc-demo-grow">
      <div className={`flex ${out ? "justify-end" : "justify-start"}`}>{children}</div>
    </div>
  );
}

function Bubble({ out = false, children }: { out?: boolean; children: ReactNode }) {
  return (
    <ChatItem out={out}>
      <div
        className={`${
          out
            ? "oc-demo-pop-r rounded-br-md bg-[#141414] text-white"
            : "oc-demo-pop rounded-bl-md bg-white text-[#141414] shadow-[0_1px_2px_rgba(20,20,20,0.08)]"
        } max-w-[80%] rounded-2xl px-3 py-2 text-[12.5px] leading-snug`}
      >
        {children}
      </div>
    </ChatItem>
  );
}

function TypingDots() {
  return (
    <ChatItem>
      <div className="oc-demo-pop oc-demo-dots flex items-center gap-1 rounded-2xl rounded-bl-md bg-white px-3 py-2.5 shadow-[0_1px_2px_rgba(20,20,20,0.08)]">
        <span className="h-1.5 w-1.5 rounded-full bg-black/45" />
        <span className="h-1.5 w-1.5 rounded-full bg-black/45" />
        <span className="h-1.5 w-1.5 rounded-full bg-black/45" />
      </div>
    </ChatItem>
  );
}

/** What the customer sends: a phone screenshot of the shop's Facebook post. */
function PostScreenshot({ caption }: { caption: string }) {
  return (
    <ChatItem>
      <div className="oc-demo-pop w-[136px] rounded-2xl rounded-bl-md bg-white p-[3px] shadow-[0_2px_8px_-2px_rgba(20,20,20,0.18)]">
        <div className="overflow-hidden rounded-[13px] border border-black/[0.08] bg-white font-latin text-[#1C1E21]">
          {/* status bar */}
          <div className="flex items-center justify-between px-2 pt-1 text-[6.5px] font-semibold">
            <span>9:41</span>
            <span className="flex items-center gap-0.5">
              <span className="h-1 w-2.5 rounded-[1px] bg-[#1C1E21]" />
            </span>
          </div>
          {/* app bar */}
          <div className="flex items-center justify-between px-2 pt-0.5 pb-1">
            <span className="text-[9px] font-extrabold tracking-tight text-[#1877F2]">facebook</span>
            <span className="flex gap-1">
              <span className="h-2.5 w-2.5 rounded-full bg-[#E4E6EB]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#E4E6EB]" />
            </span>
          </div>
          {/* post header */}
          <div className="flex items-center gap-1 border-t border-black/[0.06] px-2 pt-1.5">
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#1E3A5F] text-[5.5px] font-bold text-white">NG</span>
            <span className="leading-none">
              <span className="block text-[6.8px] font-bold">Nakshi Ghor</span>
              <span className="flex items-center gap-0.5 text-[5.5px] text-black/50">
                Sponsored · <Globe className="h-1.5 w-1.5" />
              </span>
            </span>
          </div>
          <p className="px-2 pt-1 pb-1 text-[6.5px] leading-[1.35]">{caption}</p>
          <Photo src={PHOTO.saree} className="h-[148px] w-full" pos="50% 22%" />
          {/* reactions + actions */}
          <div className="flex items-center justify-between px-2 pt-1 text-[5.5px] text-black/50">
            <span className="flex items-center gap-0.5">
              <span className="flex h-2 w-2 items-center justify-center rounded-full bg-[#1877F2]">
                <ThumbsUp className="h-1 w-1 text-white" />
              </span>
              1.2K
            </span>
            <span>86 comments</span>
          </div>
          <div className="mt-1 flex items-center justify-around border-t border-black/[0.06] py-1 text-[5.5px] font-semibold text-black/55">
            <span className="flex items-center gap-0.5">
              <ThumbsUp className="h-1.5 w-1.5" /> Like
            </span>
            <span className="flex items-center gap-0.5">
              <MessageCircle className="h-1.5 w-1.5" /> Comment
            </span>
            <span className="flex items-center gap-0.5">
              <Share2 className="h-1.5 w-1.5" /> Share
            </span>
          </div>
        </div>
      </div>
    </ChatItem>
  );
}

/** A product card as it lands in the customer's chat (sent by the shop — or by the AI agent). */
function ChatProductCard({ src, pos, name, meta, price, cta }: { src: string; pos: string; name: string; meta: string; price: string; cta: string }) {
  return (
    <ChatItem out>
      {/* pop animation on the wrapper, rounded clipping on the card inside (keeps the photo painting) */}
      <div className="oc-demo-pop-r">
        <div className="w-[178px] overflow-hidden rounded-2xl rounded-br-md border border-black/[0.08] bg-white shadow-[0_6px_16px_-10px_rgba(20,20,20,0.35)]">
          <Photo src={src} className="h-[122px] w-full" pos={pos} />
          <div className="px-3 pt-2 pb-2.5">
            <p className="text-[12.5px] leading-tight font-bold text-[#141414]">{name}</p>
            <p className="mt-0.5 text-[11px] text-black/50">
              {meta} · <span className="font-latin font-bold text-[#3F7800]">{price}</span>
            </p>
            <span className="mt-2 block rounded-full bg-[#F1F0EA] py-1 text-center text-[11px] font-bold text-[#141414]">{cta}</span>
          </div>
        </div>
      </div>
    </ChatItem>
  );
}

export function WorkspaceDemo({ lang, frameRef }: { lang: Lang; frameRef?: Ref<HTMLDivElement> }) {
  const bn = lang === "bn";
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const arrowRef = useRef<SVGSVGElement | null>(null);
  const rippleRef = useRef<HTMLSpanElement | null>(null);
  const [ph, setPh] = useState(0);
  const [live, setLive] = useState(false);

  /* Warm the photos (download + decode) as soon as the demo mounts on desktop, long before the
     first card appears, so every card shows its picture the moment it pops in. */
  useEffect(() => {
    if (!window.matchMedia("(min-width: 1024px)").matches) return; // the demo is desktop-only
    Object.values(PHOTO).forEach((src) => {
      const img = new window.Image();
      img.src = src;
      img.decode?.().catch(() => {});
    });
  }, []);

  /* Play only while on screen; with reduced motion, just show the finished picture. */
  useEffect(() => {
    const el = bodyRef.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([e]) => {
        if (reduce) setPh(DONE);
        else setLive(e.isIntersecting);
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!live) return;
    const t = window.setTimeout(() => setPh((p) => (p + 1) % PHASES.length), PHASES[ph].d);
    return () => window.clearTimeout(t);
  }, [ph, live]);

  /* Cursor: glide to this beat's target, press, ripple (DOM only — no re-render). */
  useEffect(() => {
    const body = bodyRef.current;
    const cur = cursorRef.current;
    if (!body || !cur) return;
    const phase = PHASES[ph];
    const place = (key?: Target) => {
      const br = body.getBoundingClientRect();
      const k = br.width / body.offsetWidth || 1; // the window is CSS-zoomed
      let x = body.offsetWidth * 0.56;
      let y = body.offsetHeight * 0.62;
      const el = key ? body.querySelector<HTMLElement>(`[data-demo="${key}"]`) : null;
      if (el) {
        const r = el.getBoundingClientRect();
        const fx = key === "composer" || key === "search" ? 0.3 : 0.55;
        x = (r.left - br.left + r.width * fx) / k;
        y = (r.top - br.top + r.height * 0.6) / k;
      }
      cur.style.transform = `translate(${x}px, ${y}px)`;
    };
    if (ph === 0) place();
    else if (phase.cursor) place(phase.cursor);
    if (phase.click) {
      arrowRef.current?.animate([{ transform: "scale(1)" }, { transform: "scale(0.8)" }, { transform: "scale(1)" }], {
        duration: 280,
        easing: "ease-out",
      });
      rippleRef.current?.animate(
        [
          { transform: "scale(0.2)", opacity: 0.9 },
          { transform: "scale(1)", opacity: 0 },
        ],
        { duration: 600, easing: "cubic-bezier(0.2, 0.7, 0.3, 1)" },
      );
    }
  }, [ph]);

  /* What's on screen at this beat */
  const newThread = ph >= 1;
  const chatOpen = ph >= 3;
  const replyTyping = ph === 5;
  const replyReady = ph === 6;
  const replySent = ph >= 7;
  const shot = ph >= 9;
  const aiMatch = ph >= 10;
  const card1 = ph >= 12;
  const msg2 = ph >= 14;
  const searchFocus = ph >= 16;
  const searchTyping = ph === 17;
  const results = ph >= 18;
  const card2 = ph >= 19;
  const details = ph >= 21;
  const filled = ph >= 22;
  const confirmed = ph >= 24;
  const invoiceSent = ph >= 26;
  const booking = ph === 28;
  const booked = ph >= 29;
  const dispatched = ph >= 31;
  const typing = ph === 8 || ph === 13 || ph === 20;

  const T = bn
    ? {
        inbox: "ইনবক্স",
        search: "খুঁজুন",
        pick: "একটা চ্যাট খুলুন",
        now: "এইমাত্র",
        aiOn: "এআই চালু",
        msg1: "আপু, একটা শাড়ি খুঁজছি",
        reply: "জি আপু, ছবি পাঠান — দেখে দিচ্ছি",
        type: "মেসেজ লিখুন…",
        caption: "নতুন কালেকশন — সবুজ সিল্ক শাড়ি, ৳৪,৫০০",
        msg2: "সাথে নীল পাঞ্জাবি L সাইজ আছে?",
        details: "দুটোই নেব। নাদিয়া রহমান, বাড়ি ১২, রোড ৭, ধানমন্ডি। 01712-340001",
        products: "পণ্য",
        searchPh: "পণ্য খুঁজুন",
        searchQ: "পাঞ্জাবি",
        matched: "ছবি থেকে এআই খুঁজে পেয়েছে",
        sendCard: "কার্ড পাঠান",
        send: "পাঠান",
        sent: "পাঠানো",
        order: "অর্ডার",
        auto: "চ্যাট থেকে অটো",
        confirmedChip: "কনফার্মড #1042",
        customer: "ক্রেতা",
        phone: "ফোন",
        address: "ঠিকানা",
        delivery: "ডেলিভারি",
        total: "মোট",
        confirmOrder: "অর্ডার কনফার্ম",
        sendInvoice: "ইনভয়েস পাঠান",
        invoiceSent: "ইনভয়েস গেছে",
        bookCourier: "কুরিয়ার বুক",
        booking: "বুকিং…",
        booked: "Steadfast",
        confirmDispatch: "ডিসপ্যাচ কনফার্ম",
        dispatched: "ডিসপ্যাচড · ট্র্যাকিং গেছে",
        orderNow: "অর্ডার করুন",
        invoice: "ইনভয়েস #1042",
        cod: "ক্যাশ অন ডেলিভারি",
        tracking: "আপনার অর্ডার রওনা হয়েছে। ট্র্যাকিং:",
        autoMsg: "অটো মেসেজ",
        name: "নাদিয়া রহমান",
        addr: "বাড়ি ১২, রোড ৭, ধানমন্ডি",
        saree: "সবুজ সিল্ক শাড়ি",
        freeSize: "ফ্রি সাইজ",
        blue: "নীল পাঞ্জাবি",
        white: "সাদা পাঞ্জাবি",
      }
    : {
        inbox: "Inbox",
        search: "Search",
        pick: "Open a chat",
        now: "now",
        aiOn: "AI on",
        msg1: "Hi! I'm looking for a saree",
        reply: "Sure — send me a photo and I'll check",
        type: "Type a message…",
        caption: "New collection — Green Silk Saree, ৳4,500",
        msg2: "Do you have the blue Panjabi in L too?",
        details: "I'll take both. Nadia Rahman, House 12, Road 7, Dhanmondi. 01712-340001",
        products: "Products",
        searchPh: "Search products",
        searchQ: "Panjabi",
        matched: "AI found it from the photo",
        sendCard: "Send card",
        send: "Send",
        sent: "Sent",
        order: "Order",
        auto: "Auto from chat",
        confirmedChip: "Confirmed #1042",
        customer: "Customer",
        phone: "Phone",
        address: "Address",
        delivery: "Delivery",
        total: "Total",
        confirmOrder: "Confirm order",
        sendInvoice: "Send invoice",
        invoiceSent: "Invoice sent",
        bookCourier: "Book courier",
        booking: "Booking…",
        booked: "Steadfast",
        confirmDispatch: "Confirm dispatch",
        dispatched: "Dispatched · tracking sent",
        orderNow: "Order now",
        invoice: "Invoice #1042",
        cod: "Cash on delivery",
        tracking: "Your order is on its way. Tracking:",
        autoMsg: "Auto message",
        name: "Nadia Rahman",
        addr: "House 12, Road 7, Dhanmondi",
        saree: "Green Silk Saree",
        freeSize: "Free size",
        blue: "Blue Panjabi",
        white: "White Panjabi",
      };

  const lines = [
    { label: `${T.saree} ×1`, value: "৳4,500" },
    { label: `${T.blue} (L) ×1`, value: "৳1,850" },
    { label: T.delivery, value: "৳80" },
  ];

  const oldThreads: { ch: ChannelId; name: string; msg: string; time: string }[] = bn
    ? [
        { ch: "wa", name: "তানভীর আহমেদ", msg: "পাঞ্জাবি L এর ছবি দিবেন?", time: "৯মি" },
        { ch: "ig", name: "শিরিন সুলতানা", msg: "দাম কত আপু?", time: "২৪মি" },
        { ch: "web", name: "রাফি খান", msg: "সাইজ এক্সচেঞ্জ করতে চাই", time: "১ঘ" },
        { ch: "fb", name: "মিতু আক্তার", msg: "ডেলিভারি কবে পাব?", time: "২ঘ" },
      ]
    : [
        { ch: "wa", name: "Tanvir Ahmed", msg: "Photo of the Panjabi in L?", time: "9m" },
        { ch: "ig", name: "Shirin Sultana", msg: "Price please?", time: "24m" },
        { ch: "web", name: "Rafi Khan", msg: "Need a size exchange", time: "1h" },
        { ch: "fb", name: "Mitu Akter", msg: "When will it arrive?", time: "2h" },
      ];

  return (
    <div
      ref={frameRef}
      className="flex h-[565px] min-w-0 flex-1 flex-col overflow-hidden rounded-2xl border border-black/15 bg-white shadow-[0_20px_60px_-15px_rgba(20,20,20,0.14)] lg:[zoom:0.84] 2xl:[zoom:0.92]"
    >
      {/* Window chrome */}
      <div className="flex shrink-0 items-center gap-1.5 border-b border-black/10 bg-[#141414] px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
        <span className="ml-2 font-latin text-[11px] font-semibold tracking-wide text-white/80">Open Commerce · Workspace</span>
      </div>

      <div ref={bodyRef} className="relative flex min-h-0 flex-1">
        <div className={`flex min-h-0 flex-1 transition-opacity duration-500 ${ph === LAST ? "opacity-0" : "opacity-100"}`}>
          <div className="hidden xl:flex">
            <WorkspaceSidebar bn={bn} active="inbox" />
          </div>

          {/* ---------------- Inbox ---------------- */}
          <div className="flex w-[200px] shrink-0 flex-col border-r border-black/[0.07] bg-[#FAF9F5] xl:w-[212px]">
            <div className="px-3 pt-3 pb-2">
              <div className="flex items-center justify-between">
                <p className="text-[15px] font-bold text-[#141414]">{T.inbox}</p>
                <span className="rounded-full bg-[#141414] px-2 py-0.5 font-latin text-[10px] font-bold text-white">
                  {newThread ? "25" : "24"}
                </span>
              </div>
              <div className="mt-2 flex items-center gap-1.5 rounded-lg border border-black/[0.07] bg-white px-2.5 py-1.5 text-[11.5px] text-black/40">
                <Search className="h-3.5 w-3.5" />
                {T.search}
              </div>
            </div>
            <div className="flex flex-col gap-1 px-2">
              {newThread && (
                <div className="oc-demo-grow">
                  <div>
                    <div
                      data-demo="thread"
                      className={`oc-demo-pop relative flex items-center gap-2.5 rounded-xl px-2.5 py-2 transition-colors duration-300 ${
                        chatOpen ? "bg-white shadow-[0_1px_3px_rgba(20,20,20,0.08)]" : "bg-white shadow-[0_0_0_1.5px_#78D400]"
                      }`}
                    >
                      {chatOpen && <span className="absolute top-2 bottom-2 left-0 w-[3px] rounded-r-full bg-[#78D400]" />}
                      <ThreadAvatar ch="fb" name={T.name} />
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center justify-between gap-2">
                          <span className="truncate text-[12.5px] font-bold text-[#141414]">{T.name}</span>
                          <span className="shrink-0 text-[10px] font-semibold text-[#3F7800]">{T.now}</span>
                        </span>
                        <span className="mt-0.5 flex items-center justify-between gap-2">
                          <span className="truncate text-[11.5px] text-black/60">{T.msg1}</span>
                          {!chatOpen && <span className="h-2 w-2 shrink-0 rounded-full bg-[#78D400]" />}
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
              )}
              {oldThreads.map((t) => (
                <div key={t.name} className="flex items-center gap-2.5 rounded-xl px-2.5 py-2 opacity-75">
                  <ThreadAvatar ch={t.ch} name={t.name} />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-2">
                      <span className="truncate text-[12.5px] font-semibold text-[#141414]">{t.name}</span>
                      <span className="shrink-0 text-[10px] text-black/40">{t.time}</span>
                    </span>
                    <span className="mt-0.5 block truncate text-[11.5px] text-black/50">{t.msg}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* ---------------- Chat ---------------- */}
          <div className="flex min-w-0 flex-1 flex-col bg-white">
            <div className="flex h-[50px] shrink-0 items-center gap-2.5 border-b border-black/[0.07] px-4">
              {chatOpen && (
                <div key="head" className="oc-tour-in flex min-w-0 flex-1 items-center gap-2.5">
                  <ThreadAvatar ch="fb" name={T.name} small />
                  <span className="min-w-0 flex-1 leading-tight">
                    <span className="block truncate text-[13px] font-bold text-[#141414]">{T.name}</span>
                    <span className="block font-latin text-[10.5px] text-black/45">Messenger</span>
                  </span>
                  <span className="flex items-center gap-1 rounded-full bg-[#78D400]/20 px-2 py-0.5 text-[10.5px] font-semibold text-[#2E5900]">
                    <Sparkles className="h-3 w-3" />
                    {T.aiOn}
                  </span>
                </div>
              )}
            </div>

            <div className="relative flex min-h-0 flex-1 flex-col justify-end gap-2 overflow-hidden bg-[#FAF9F5] px-4 py-3">
              {!chatOpen && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-black/30">
                  <Inbox className="h-8 w-8" strokeWidth={1.5} />
                  <span className="text-[12.5px] font-medium">{T.pick}</span>
                </div>
              )}
              {chatOpen && <Bubble>{T.msg1}</Bubble>}
              {replySent && <Bubble out>{T.reply}</Bubble>}
              {shot && <PostScreenshot caption={T.caption} />}
              {card1 && <ChatProductCard src={PHOTO.saree} pos="50% 62%" name={T.saree} meta={T.freeSize} price="৳4,500" cta={T.orderNow} />}
              {msg2 && <Bubble>{T.msg2}</Bubble>}
              {card2 && <ChatProductCard src={PHOTO.blue} pos="50% 25%" name={T.blue} meta="L" price="৳1,850" cta={T.orderNow} />}
              {details && <Bubble>{T.details}</Bubble>}
              {invoiceSent && (
                /* the bill the customer receives */
                <ChatItem out>
                  <div className="oc-demo-pop-r">
                  <div className="w-[200px] overflow-hidden rounded-2xl rounded-br-md border border-black/[0.08] bg-white text-[#141414] shadow-[0_6px_16px_-10px_rgba(20,20,20,0.35)]">
                    <div className="flex items-center justify-between bg-[#141414] px-3 py-1.5 text-white">
                      <span className="flex items-center gap-1.5 text-[11.5px] font-bold">
                        <ReceiptText className="h-3.5 w-3.5 text-[#78D400]" /> {T.invoice}
                      </span>
                      <span className="font-latin text-[9.5px] text-white/55">Nakshi Ghor</span>
                    </div>
                    <div className="space-y-1 px-3 pt-2 text-[10.5px]">
                      {lines.map((l) => (
                        <span key={l.label} className="flex justify-between gap-2">
                          <span className="truncate text-black/55">{l.label}</span>
                          <span className="shrink-0 font-latin font-semibold">{l.value}</span>
                        </span>
                      ))}
                    </div>
                    <div className="mx-3 mt-1.5 mb-2.5 flex items-center justify-between border-t border-dashed border-black/15 pt-1.5">
                      <span className="text-[10px] text-black/50">{T.cod}</span>
                      <span className="font-latin text-[13px] font-bold">৳6,430</span>
                    </div>
                  </div>
                  </div>
                </ChatItem>
              )}
              {dispatched && (
                <Bubble out>
                  <span className="mb-0.5 flex items-center gap-1 text-[10.5px] font-bold text-[#78D400]">
                    <Truck className="h-3 w-3" /> {T.autoMsg}
                  </span>
                  {T.tracking} <span className="font-latin text-[#A9EC52] underline">sfc.bd/t/88240</span>
                </Bubble>
              )}
              {typing && <TypingDots key={`typing-${ph}`} />}
            </div>

            {/* Composer */}
            <div className="flex shrink-0 items-center gap-2 border-t border-black/[0.07] px-3 py-2.5">
              <div
                data-demo="composer"
                className={`flex h-9 min-w-0 flex-1 items-center rounded-full px-3.5 text-[12.5px] transition-colors ${
                  replyTyping || replyReady ? "bg-white text-[#141414] shadow-[0_0_0_1.5px_#78D400]" : "bg-[#F1F0EA] text-black/40"
                }`}
              >
                <span className="truncate">
                  {replyTyping ? <Typed key="reply" text={T.reply} ms={720} lang={lang} /> : replyReady ? T.reply : T.type}
                </span>
              </div>
              <span
                data-demo="send"
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors ${
                  replyTyping || replyReady ? "bg-[#78D400] text-[#0B0D0A]" : "bg-[#F1F0EA] text-black/35"
                }`}
              >
                <Send className="h-4 w-4" />
              </span>
            </div>
          </div>

          {/* ---------------- Right panel: products · order · actions ---------------- */}
          <div className="flex w-[244px] shrink-0 flex-col gap-2.5 border-l border-black/[0.07] bg-[#FAF9F5] p-3">
            {/* Products */}
            <div
              className={`rounded-xl border bg-white p-2.5 transition-all duration-500 ${
                aiMatch ? "border-black/[0.08] opacity-100" : "border-black/[0.05] opacity-45 grayscale"
              }`}
            >
              <p className="mb-2 flex items-center gap-1.5 text-[12px] font-bold text-[#141414]">
                <Package className="h-3.5 w-3.5 text-[#3F7800]" /> {T.products}
              </p>
              <div
                data-demo="search"
                className={`flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-[11.5px] transition-shadow ${
                  searchFocus ? "bg-white text-[#141414] shadow-[0_0_0_1.5px_#78D400]" : "bg-[#F1F0EA] text-black/40"
                }`}
              >
                <Search className="h-3.5 w-3.5 shrink-0 text-black/40" />
                <span className="truncate">
                  {searchTyping ? <Typed key="q" text={T.searchQ} ms={600} lang={lang} /> : results ? T.searchQ : T.searchPh}
                </span>
              </div>

              <div className="mt-2 min-h-[96px]">
                {!aiMatch && (
                  <div className="space-y-2 pt-1">
                    <span className="block h-9 rounded-lg bg-black/[0.05]" />
                    <span className="block h-9 rounded-lg bg-black/[0.05]" />
                  </div>
                )}
                {aiMatch && !results && (
                  <div key="match" className="oc-tour-in">
                    <p className="mb-1.5 flex items-center gap-1 text-[10.5px] font-semibold text-[#3F7800]">
                      <Sparkles className="h-3 w-3" /> {T.matched}
                    </p>
                    <ProductRow
                      src={PHOTO.saree}
                      pos="50% 40%"
                      name={T.saree}
                      meta="৳4,500"
                      action={card1 ? T.sent : T.sendCard}
                      done={card1}
                      hot={!card1}
                      target="recSend"
                    />
                  </div>
                )}
                {results && (
                  <div key="results" className="oc-tour-in space-y-1.5">
                    <ProductRow
                      src={PHOTO.blue}
                      pos="50% 25%"
                      name={T.blue}
                      meta="L · ৳1,850"
                      action={card2 ? T.sent : T.send}
                      done={card2}
                      hot={!card2}
                      target="resultSend"
                    />
                    <ProductRow src={PHOTO.white} pos="50% 30%" name={T.white} meta="M · ৳1,450" action={T.send} />
                  </div>
                )}
              </div>
            </div>

            {/* Order — fills itself from the chat */}
            <div
              className={`min-h-0 flex-1 rounded-xl border bg-white px-2.5 py-2 transition-all duration-500 ${
                filled ? "border-[#78D400]/60 opacity-100" : "border-black/[0.05] opacity-45 grayscale"
              }`}
            >
              <p className="mb-1.5 flex items-center justify-between gap-1.5 text-[12px] font-bold text-[#141414]">
                <span className="flex items-center gap-1.5">
                  <ShoppingBag className="h-3.5 w-3.5 text-[#3F7800]" /> {T.order}
                </span>
                {confirmed ? (
                  <span key="ok" className="oc-demo-pop flex items-center gap-1 rounded-full bg-[#141414] px-1.5 py-0.5 text-[9.5px] font-semibold text-white">
                    <Check className="h-2.5 w-2.5 text-[#78D400]" strokeWidth={3} /> {T.confirmedChip}
                  </span>
                ) : (
                  filled && (
                    <span className="oc-tour-in flex items-center gap-1 rounded-full bg-[#78D400]/20 px-1.5 py-0.5 text-[9.5px] font-semibold text-[#2E5900]">
                      <Sparkles className="h-2.5 w-2.5" /> {T.auto}
                    </span>
                  )
                )}
              </p>
              <div className="space-y-1 text-[11px]">
                <Field label={T.customer} value={T.name} on={filled} delay={0} />
                <Field label={T.phone} value="01712-340001" on={filled} delay={90} latin />
                <Field label={T.address} value={T.addr} on={filled} delay={180} />
              </div>
              <div className="mt-1.5 space-y-1 border-t border-dashed border-black/10 pt-1.5 text-[11px]">
                {lines.map((l, i) => (
                  <Field key={l.label} label={l.label} value={l.value} on={filled} delay={270 + i * 90} latin />
                ))}
              </div>
              <div className="mt-1.5 flex items-center justify-between border-t border-black/10 pt-1.5">
                <span className="text-[11.5px] font-bold text-[#141414]">{T.total}</span>
                <span className="font-latin text-[14px] font-bold text-[#141414]">{filled ? "৳6,430" : "৳0"}</span>
              </div>
            </div>

            {/* Confirm → (send invoice · book courier) → confirm dispatch */}
            <div className="shrink-0 space-y-1.5">
              {!confirmed ? (
                <ActionButton target="confirm" tone={filled ? "lime" : "off"} icon={CheckCircle2} label={T.confirmOrder} />
              ) : (
                <div key="row" className="oc-tour-in grid grid-cols-2 gap-1.5">
                  <ActionButton
                    target="invoice"
                    tone={invoiceSent ? "done" : "dark"}
                    icon={invoiceSent ? Check : ReceiptText}
                    label={invoiceSent ? T.invoiceSent : T.sendInvoice}
                  />
                  <ActionButton
                    target="courier"
                    tone={booked ? "done" : "dark"}
                    icon={booking ? Loader2 : booked ? Check : Truck}
                    spin={booking}
                    label={booking ? T.booking : booked ? T.booked : T.bookCourier}
                  />
                </div>
              )}
              {booked && (
                <div key="dispatch" className="oc-tour-in">
                  <ActionButton
                    target="dispatch"
                    tone={dispatched ? "dark" : "lime"}
                    icon={dispatched ? Check : PackageCheck}
                    label={dispatched ? T.dispatched : T.confirmDispatch}
                  />
                </div>
              )}
            </div>
          </div>

          {/* ---------------- Cursor ---------------- */}
          <div
            ref={cursorRef}
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 z-50 transition-transform duration-[620ms] ease-[cubic-bezier(0.45,0,0.2,1)]"
          >
            <span ref={rippleRef} className="absolute -top-4 -left-4 h-8 w-8 rounded-full border-2 border-[#78D400] opacity-0" />
            <svg ref={arrowRef} width="20" height="22" viewBox="0 0 20 22" className="relative origin-top-left drop-shadow-[0_2px_3px_rgba(0,0,0,0.3)]">
              <path d="M2 1.5 L2 17.5 L6.2 13.6 L9 20 L12 18.7 L9.3 12.4 L15 12.4 Z" fill="#141414" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function ThreadAvatar({ ch, name, small = false }: { ch: ChannelId; name: string; small?: boolean }) {
  return (
    <span
      className={`relative flex shrink-0 items-center justify-center rounded-full bg-[#E8E6DE] font-bold text-[#141414] ${
        small ? "h-8 w-8 text-[12px]" : "h-9 w-9 text-[12.5px]"
      }`}
    >
      {name.slice(0, 1)}
      <span className="absolute -right-1 -bottom-1 scale-[0.62]">
        <ChannelAppIcon id={ch} />
      </span>
    </span>
  );
}

function ProductRow({
  src,
  pos,
  name,
  meta,
  action,
  done = false,
  hot = false,
  target,
}: {
  src: string;
  pos: string;
  name: string;
  meta: string;
  action: string;
  done?: boolean;
  hot?: boolean;
  target?: Target;
}) {
  return (
    <div className={`flex items-center gap-2 rounded-lg border px-2 py-1.5 ${hot ? "border-[#78D400]" : "border-black/[0.07]"}`}>
      <Photo src={src} pos={pos} className="h-9 w-9 shrink-0 rounded-md" />
      <span className="min-w-0 flex-1 leading-tight">
        <span className="block truncate text-[11.5px] font-bold text-[#141414]">{name}</span>
        <span className="block font-latin text-[10px] text-black/45">{meta}</span>
      </span>
      <span
        data-demo={target}
        className={`flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[10.5px] font-bold transition-colors ${
          done ? "bg-[#78D400]/20 text-[#2E5900]" : hot ? "bg-[#141414] text-white" : "bg-[#F1F0EA] text-black/45"
        }`}
      >
        {done && <Check className="h-3 w-3" strokeWidth={3} />}
        {action}
      </span>
    </div>
  );
}

const ACTION_TONES: Record<"lime" | "dark" | "done" | "off", string> = {
  lime: "bg-[#78D400] text-[#0B0D0A] shadow-[0_8px_18px_-10px_rgba(120,212,0,0.9)]",
  dark: "bg-[#141414] text-white",
  done: "bg-[#78D400]/20 text-[#2E5900]",
  off: "bg-black/[0.06] text-black/35",
};

function ActionButton({
  target,
  tone,
  icon: Icon,
  label,
  spin = false,
}: {
  target: Target;
  tone: keyof typeof ACTION_TONES;
  icon: LucideIcon;
  label: string;
  spin?: boolean;
}) {
  return (
    <span
      data-demo={target}
      className={`flex h-8 w-full items-center justify-center gap-1.5 rounded-full px-2 text-[11px] font-bold whitespace-nowrap transition-colors duration-300 ${ACTION_TONES[tone]}`}
    >
      <Icon className={`h-3.5 w-3.5 shrink-0 ${spin ? "animate-spin" : ""}`} strokeWidth={tone === "done" ? 3 : 2} />
      <span className="truncate">{label}</span>
    </span>
  );
}

function Field({ label, value, on, delay, latin = false }: { label: string; value: string; on: boolean; delay: number; latin?: boolean }) {
  return (
    <span className="flex items-center justify-between gap-2">
      <span className="min-w-0 truncate text-black/45">{label}</span>
      {on ? (
        <span
          className={`oc-demo-fill shrink-0 rounded px-1 text-right font-semibold text-[#141414] ${latin ? "font-latin" : ""}`}
          style={{ animationDelay: `${delay}ms` }}
        >
          {value}
        </span>
      ) : (
        <span className="h-2.5 w-14 shrink-0 rounded-full bg-black/[0.07]" />
      )}
    </span>
  );
}
