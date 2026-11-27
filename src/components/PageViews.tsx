"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  CheckCircle2,
  ChevronDown,
  CreditCard,
  MessagesSquare,
  Package,
  Play,
  PlayCircle,
  Rocket,
  Search,
  ShoppingBag,
  Store,
  Truck,
} from "lucide-react";
import { useSite } from "@/components/SiteContext";
import { HeroAndShowcase } from "@/components/HeroAndShowcase";
import { HeroFlowConsole } from "@/components/HeroFlowVisual";
import { ConnectedWorkspaceSection } from "@/components/ConnectedWorkspaceSection";
import { BulkFulfillmentSection } from "@/components/BulkFulfillmentSection";
import { SalesGrowthSection } from "@/components/SalesGrowthSection";
import { ScaleWebAdsSection } from "@/components/ScaleWebAdsSection";
import { AgenticOperationSection } from "@/components/AgenticOperationSection";
import { PricingCards } from "@/components/PricingCards";
import { BusinessPlanPanel, SolutionPacks } from "@/components/PricingExtras";
import { LevelJourney } from "@/components/LevelJourney";
import {
  FAQ_ITEMS,
  type ResourceIconKey,
} from "@/data/content";
import {
  RESOURCE_GUIDES,
  getGuideBySlug,
} from "@/data/seo";

function ResourceIcon({ icon, light = false }: { icon: ResourceIconKey; light?: boolean }) {
  const cls = light ? "h-5 w-5 text-[#468200]" : "h-5 w-5 text-[#78D400]";
  switch (icon) {
    case "rocket":
      return <Rocket className={cls} />;
    case "messages":
      return <MessagesSquare className={cls} />;
    case "package":
      return <Package className={cls} />;
    case "bag":
      return <ShoppingBag className={cls} />;
    case "truck":
      return <Truck className={cls} />;
    case "bot":
      return <Bot className={cls} />;
    case "store":
      return <Store className={cls} />;
    case "card":
      return <CreditCard className={cls} />;
  }
}

/* Dark bottom CTA band used on inner pages right above the dark Footer */
export function FinalCtaBand() {
  const { lang, openSignup } = useSite();
  const bn = lang === "bn";

  return (
    <section
      id="start"
      className="flex min-h-[calc(72svh)] w-full items-center bg-[#141414] py-20"
    >
      <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="w-full text-[clamp(2rem,4.6vw,4.5rem)] leading-[1.1] font-extrabold tracking-tight text-white">
            {bn ? (
              <>
                <span className="block">কাজ কমান।</span>
                <span className="block">কাস্টমার ধরে রাখুন।</span>
                <span className="oc-light block text-[#78D400]">ব্যবসা বড় করুন।</span>
              </>
            ) : (
              <>
                <span className="block">Work less.</span>
                <span className="block">Keep your customers.</span>
                <span className="oc-light block text-[#78D400]">Grow your business.</span>
              </>
            )}
          </h2>

          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => openSignup()}
              className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#78D400] px-9 py-4 text-base font-extrabold text-[#0B0D0A] transition-colors hover:bg-[#86E600] cursor-pointer sm:px-11 sm:text-lg"
            >
              <span>{bn ? "শুরু করুন" : "Get started"}</span>
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ========================================================================= */
/* 1. HOME PAGE VIEW (/) — Light Mode Journey + Dark Mode Finale & Footer    */
/* ========================================================================= */
export function HomePageView() {
  const { lang, openSignup } = useSite();

  return (
    <>
      <HeroAndShowcase lang={lang} onOpenSignup={() => openSignup()} />

      {/* 5 levels of business growth — one floating tracker follows the reader through them */}
      <LevelJourney lang={lang}>
        <ConnectedWorkspaceSection lang={lang} />
        <BulkFulfillmentSection lang={lang} />
        <SalesGrowthSection lang={lang} />
        <ScaleWebAdsSection lang={lang} />
        <AgenticOperationSection lang={lang} />
      </LevelJourney>

      {/* Dark Mode Pricing + Original Warm-White Angled FAQ Break + Dark Finale */}
      <PricingSection />
      <FaqSection />
      <ResourcesSection />
    </>
  );
}

/* Homepage Dark-Mode Pricing Section (Restored to original dark styling) */
function PricingSection() {
  const { lang } = useSite();
  const bn = lang === "bn";

  return (
    <section id="pricing" className="w-full bg-[#141414]">
      {/* Self-serve plans — sized to fit one screen */}
      <div className="flex min-h-[calc(100svh-64px)] w-full flex-col justify-center px-5 py-16 sm:px-8 lg:px-14 lg:py-7 xl:px-20">
        <div className="mx-auto mb-6 flex w-full flex-col items-center text-center">
          <p className="mb-2 font-latin text-sm font-extrabold tracking-[0.18em] text-[#78D400] uppercase">
            PRICING
          </p>
          <h2 className="text-[24px] leading-[1.2] font-extrabold text-white sm:text-[32px] lg:text-[38px] xl:text-[42px] lg:whitespace-nowrap">
            {bn ? (
              <>
                <span>আগে ব্যবহার করুন।</span>{" "}
                <span className="oc-light text-[#78D400]">ভালো লাগলে আপগ্রেড করুন।</span>
              </>
            ) : (
              <>
                <span>Try it first.</span>{" "}
                <span className="oc-light text-[#78D400]">Upgrade when you love it.</span>
              </>
            )}
          </h2>
          <Link
            href="/pricing"
            className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-[#78D400] hover:underline"
          >
            <span>{bn ? "প্ল্যানের বিস্তারিত" : "Full pricing details"}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <PricingCards />
      </div>

      {/* Set apart: Business / Custom (apply) and the solution packs */}
      <div className="w-full space-y-5 px-5 pt-6 pb-24 sm:px-8 lg:px-14 xl:px-20">
        <BusinessPlanPanel />
        <SolutionPacks />
      </div>
    </section>
  );
}

/* Original Warm-White (#FBF9F5) Angled 2-Column Sticky FAQ Visual Break */
function FaqSection() {
  const { lang } = useSite();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const bn = lang === "bn";
  const faqItems = FAQ_ITEMS[lang];

  return (
    <section id="faq" className="relative w-full bg-[#141414]">
      {/* Top asymmetric angled transition from #141414 into warm white */}
      <div className="w-full overflow-hidden leading-none" aria-hidden="true">
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="block h-10 w-full sm:h-14 md:h-[72px]"
        >
          <polygon points="0,34 360,64 1440,0 1440,72 0,72" fill="#FBF9F5" />
        </svg>
      </div>

      {/* Warm white visual break body */}
      <div className="w-full bg-[#FBF9F5] px-5 py-16 text-[#181818] sm:px-8 md:py-24 lg:px-14 xl:px-20">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Oversized Heading */}
          <div className="lg:sticky lg:top-24 lg:col-span-4">
            <h2 className="text-4xl font-extrabold tracking-tight text-[#161616] sm:text-5xl">
              {bn ? "সাধারণ জিজ্ঞাসা" : "FAQs"}
            </h2>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#575757]">
              {bn
                ? "ওপেন কমার্স শুরু করা, ফেসবুক পেজ, কুরিয়ার ও এআই নিয়ে সাধারণ প্রশ্নগুলোর উত্তর।"
                : "Quick answers about getting started, Facebook Pages, couriers, and AI handover."}
            </p>
          </div>

          {/* Right Minimal Hairline Accordion List */}
          <div className="lg:col-span-8">
            <div className="divide-y divide-black/10 border-y border-black/10">
              {faqItems.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-6 py-7 text-left transition-colors hover:text-black cursor-pointer"
                    >
                      <span className="text-[17px] leading-snug font-bold text-[#181818] sm:text-[19px]">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#181818] transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-7 pr-8 text-[15px] leading-relaxed text-[#4A4A4A] sm:text-base">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom asymmetric angled transition back into #141414 */}
      <div
        className="w-full overflow-hidden bg-[#FBF9F5] leading-none"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="block h-10 w-full sm:h-14 md:h-[72px]"
        >
          <polygon points="0,58 1090,10 1440,26 1440,72 0,72" fill="#141414" />
        </svg>
      </div>
    </section>
  );
}

/* Homepage Dark-Mode Resources Section (Part of Dark Finale) */
function ResourcesSection() {
  const { lang } = useSite();
  const [query, setQuery] = useState("");
  const bn = lang === "bn";

  const matched = RESOURCE_GUIDES.filter((g) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      g.bnTitle.toLowerCase().includes(q) ||
      g.enTitle.toLowerCase().includes(q) ||
      g.bnDesc.toLowerCase().includes(q) ||
      g.enDesc.toLowerCase().includes(q)
    );
  });

  return (
    <section
      id="resources"
      className="flex min-h-[calc(100svh-64px)] w-full items-center bg-[#141414] py-20 md:py-28 lg:py-32"
    >
      <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20">
        <h2 className="text-center text-3xl font-extrabold text-white sm:text-4xl">
          {bn ? "কীভাবে সাহায্য করতে পারি?" : "How can we help?"}
        </h2>

        <div className="relative mx-auto mt-6 mb-10 max-w-3xl">
          <Search className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-white/45" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={bn ? "আপনার প্রশ্নটি লিখুন..." : "Search guides & topics..."}
            aria-label={bn ? "ডকুমেন্টেশন খুঁজুন" : "Search documentation"}
            className="w-full rounded-xl border border-white/15 bg-[#1C1C1C] py-3.5 pr-4 pl-12 text-sm text-white placeholder:text-white/45 focus:border-[#78D400] focus:outline-none sm:text-base"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {matched.map((guide) => (
            <Link
              key={guide.slug}
              href={`/docs/${guide.slug}`}
              className="group flex flex-col items-start gap-2.5 rounded-xl border border-white/10 bg-[#1B1B1B] p-5 text-left transition-colors hover:border-[#78D400]/55 hover:bg-[#212121]"
            >
              <ResourceIcon icon={guide.icon} />
              <span className="text-base font-bold text-white group-hover:text-[#78D400]">
                {bn ? guide.bnTitle : guide.enTitle}
              </span>
              <span className="text-xs leading-relaxed text-[#9AA396]">
                {bn ? guide.bnDesc : guide.enDesc}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ========================================================================= */
/* 4. HOW IT WORKS (/how-it-works) — live flow first, then video tutorials   */
/* ========================================================================= */
export function HowItWorksView() {
  const { lang } = useSite();
  const bn = lang === "bn";
  const tutorials = RESOURCE_GUIDES;

  return (
    <>
      <section className="relative w-full overflow-hidden bg-[#FAF9F5] px-5 pt-12 pb-16 sm:px-8 md:pt-16 md:pb-24 lg:px-14 xl:px-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[-25%] left-1/2 h-[70%] w-[90%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(120,212,0,0.16),transparent)]"
        />
        <nav className="relative mb-8 flex items-center gap-2 text-[13px] text-[#575C54]">
          <Link href="/" className="hover:text-[#141414]">
            {bn ? "হোম" : "Home"}
          </Link>
          <span className="text-black/25">/</span>
          <span className="font-semibold text-[#141414]">{bn ? "কীভাবে কাজ করে" : "How it works"}</span>
        </nav>

        <div className="relative mx-auto max-w-3xl text-center">
          <h1 className="text-[36px] leading-[1.1] font-bold tracking-[-0.03em] text-[#141414] sm:text-[52px]">
            {bn ? (
              <>
                মেসেজ আসে, <span className="oc-light text-[#4D9100]">কাজ হয়ে যায়।</span>
              </>
            ) : (
              <>
                A message comes in. <span className="oc-light text-[#4D9100]">The work gets done.</span>
              </>
            )}
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-[#575C54]">
            {bn
              ? "যে চ্যানেল থেকেই মেসেজ আসুক — অর্ডার, কুরিয়ার, ইনভয়েস, রিভিউ আর ফলোআপ সামলায় ওপেন কমার্স।"
              : "Whichever channel it comes from, Open Commerce handles the order, courier, invoice, review and follow-up."}
          </p>
        </div>

        <div className="relative mx-auto mt-10 w-full max-w-[1100px] md:mt-12">
          <HeroFlowConsole lang={lang} />
        </div>
      </section>

      <section id="tutorials" className="w-full border-t border-black/[0.06] bg-white px-5 py-16 sm:px-8 md:py-24 lg:px-14 xl:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-[28px] leading-tight font-bold tracking-[-0.02em] text-[#141414] sm:text-[36px]">
                {bn ? "ভিডিও টিউটোরিয়াল" : "Video tutorials"}
              </h2>
              <p className="mt-2 text-[16px] text-[#575C54]">
                {bn ? "প্রতিটি কাজ ধাপে ধাপে, ভিডিওতে।" : "Every task, step by step, on video."}
              </p>
            </div>
            <Link href="/docs" className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#3F7800] hover:underline">
              {bn ? "লিখিত ডকুমেন্টেশন" : "Written documentation"}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {tutorials.map((guide, i) => (
              <article key={guide.slug} className="group">
                {guide.videoUrl ? (
                  <div className="aspect-video overflow-hidden rounded-[20px] bg-[#141414]">
                    <iframe
                      src={guide.videoUrl}
                      title={bn ? guide.bnTitle : guide.enTitle}
                      className="h-full w-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-[20px] bg-[#141414]">
                    <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(120,212,0,0.14),transparent_60%)]" />
                    <span className="absolute top-3 left-3 rounded-full bg-white/10 px-2.5 py-1 font-latin text-[11px] font-bold text-white/70">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="absolute top-3 right-3 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white/70">
                      {bn ? "শীঘ্রই" : "Coming soon"}
                    </span>
                    <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#78D400] text-[#0B0D0A] transition-transform group-hover:scale-105">
                      <Play className="ml-0.5 h-6 w-6" fill="currentColor" />
                    </span>
                  </div>
                )}
                <h3 className="mt-4 text-[18px] font-bold text-[#141414]">{bn ? guide.bnTitle : guide.enTitle}</h3>
                <p className="mt-1 text-[14px] leading-relaxed text-[#575C54]">{bn ? guide.bnDesc : guide.enDesc}</p>
                <Link
                  href={`/docs/${guide.slug}`}
                  className="mt-2 inline-flex items-center gap-1 text-[14px] font-semibold text-[#3F7800] hover:underline"
                >
                  {bn ? "লিখিত গাইড" : "Read the guide"}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaBand />
    </>
  );
}

/* ========================================================================= */
/* 5. PRICING PAGE (/pricing)                                                */
/* ========================================================================= */
export function PricingView() {
  const { lang } = useSite();
  const bn = lang === "bn";

  return (
    <>
      <section className="w-full bg-[#141414] py-14 md:py-20">
        <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20">
          <nav className="mb-5 flex items-center gap-2 text-xs text-white/55">
            <Link href="/" className="hover:text-white">
              {bn ? "হোম" : "Home"}
            </Link>
            <span>/</span>
            <span className="text-[#78D400]">{bn ? "মূল্য" : "Pricing"}</span>
          </nav>

          <div className="mb-12 max-w-2xl">
            <h1 className="text-3xl leading-[1.15] font-extrabold text-white sm:text-5xl">
              {bn ? (
                <>
                  <span className="block">আগে ব্যবহার করুন।</span>
                  <span className="oc-light mt-1 block text-[#78D400]">
                    ভালো লাগলে আপগ্রেড করুন।
                  </span>
                </>
              ) : (
                <>
                  <span className="block">Try it first.</span>
                  <span className="oc-light mt-1 block text-[#78D400]">
                    Upgrade when you love it.
                  </span>
                </>
              )}
            </h1>
            <p className="mt-3 text-base text-[#A8B0A4] sm:text-lg">
              {bn
                ? "চিরকাল ফ্রি থেকে শুরু করে গ্রোথ ও নিজস্ব ওয়ান-টাইম বিজনেস সিস্টেম—সব প্ল্যানেই সেলস ইনসাইটস।"
                : "From Forever Free to Growth and one-time Business ownership—every plan includes Sales Insights."}
            </p>
          </div>

          <PricingCards />

          <div className="mt-14 space-y-5">
            <BusinessPlanPanel />
            <SolutionPacks />
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#1A1A1A] p-6 sm:flex-row">
            <p className="text-sm text-[#A8B0A4]">
              {bn
                ? "প্ল্যান, কুরিয়ার সংযোগ বা এআই ক্রেডিট নিয়ে প্রশ্ন আছে?"
                : "Have questions about plans, courier partners, or AI credits?"}
            </p>
            <Link
              href="/faq"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#78D400] hover:underline"
            >
              <span>{bn ? "সাধারণ জিজ্ঞাসা দেখুন" : "Read our FAQ"}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <FinalCtaBand />
    </>
  );
}

/* ========================================================================= */
/* 6. FAQ PAGE (/faq)                                                        */
/* ========================================================================= */
export function FaqView() {
  const { lang } = useSite();
  const bn = lang === "bn";

  return (
    <>
      <section className="w-full bg-[#141414] pt-12 pb-4">
        <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20">
          <nav className="flex items-center gap-2 text-xs text-white/55">
            <Link href="/" className="hover:text-white">
              {bn ? "হোম" : "Home"}
            </Link>
            <span>/</span>
            <span className="text-[#78D400]">
              {bn ? "সাধারণ জিজ্ঞাসা" : "FAQs"}
            </span>
          </nav>
        </div>
      </section>

      <FaqSection />
      <FinalCtaBand />
    </>
  );
}

/* ========================================================================= */
/* 7. DOCUMENTATION HUB (/docs)                                             */
/* ========================================================================= */
export function ResourcesHubView() {
  const { lang } = useSite();
  const [query, setQuery] = useState("");
  const bn = lang === "bn";

  const matched = RESOURCE_GUIDES.filter((g) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      g.bnTitle.toLowerCase().includes(q) ||
      g.enTitle.toLowerCase().includes(q) ||
      g.bnDesc.toLowerCase().includes(q) ||
      g.enDesc.toLowerCase().includes(q)
    );
  });

  return (
    <>
      <section className="w-full bg-[#FAF9F5] py-14 md:py-20">
        <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20">
          <nav className="mb-5 flex items-center gap-2 text-xs text-[#575C54]">
            <Link href="/" className="hover:text-[#141414]">
              {bn ? "হোম" : "Home"}
            </Link>
            <span>/</span>
            <span className="font-semibold text-[#3F7800]">
              {bn ? "ডকুমেন্টেশন" : "Documentation"}
            </span>
          </nav>

          <h1 className="text-center text-[36px] leading-[1.1] font-bold tracking-[-0.03em] text-[#141414] sm:text-[52px]">
            {bn ? "ডকুমেন্টেশন" : "Documentation"}
          </h1>
          <p className="mt-3 text-center text-lg text-[#575C54]">
            {bn ? "সেটআপ থেকে প্রতিদিনের কাজ — সব গাইড এক জায়গায়।" : "From setup to everyday work — every guide in one place."}
          </p>

          <div className="relative mx-auto mt-6 mb-10 max-w-3xl">
            <Search className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-black/40" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={bn ? "আপনার প্রশ্নটি লিখুন..." : "Search guides & topics..."}
              aria-label={bn ? "ডকুমেন্টেশন খুঁজুন" : "Search documentation"}
              className="w-full rounded-xl border border-black/15 bg-white py-3.5 pr-4 pl-12 text-sm text-[#141414] placeholder:text-black/40 focus:border-[#4D9100] focus:outline-none sm:text-base"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {matched.map((guide) => (
              <Link
                key={guide.slug}
                href={`/docs/${guide.slug}`}
                className="group flex flex-col items-start gap-2.5 rounded-xl border border-black/10 bg-white p-5 text-left shadow-2xs transition-colors hover:border-[#78D400]"
              >
                <ResourceIcon icon={guide.icon} light />
                <span className="text-base font-bold text-[#141414] group-hover:text-[#3F7800]">
                  {bn ? guide.bnTitle : guide.enTitle}
                </span>
                <span className="text-xs leading-relaxed text-[#575C54]">
                  {bn ? guide.bnDesc : guide.enDesc}
                </span>
              </Link>
            ))}
          </div>

          <div className="mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-2">
            <Link href="/how-it-works#tutorials" className="group flex items-center gap-3 rounded-xl bg-[#141414] p-4 text-white transition-colors hover:bg-[#222]">
              <PlayCircle className="h-6 w-6 text-[#78D400]" />
              <span className="flex-1 text-[15px] font-semibold">{bn ? "ভিডিও টিউটোরিয়াল" : "Video tutorials"}</span>
              <ArrowRight className="h-4 w-4 text-white/50" />
            </Link>
            <Link href="/faq" className="group flex items-center gap-3 rounded-xl border border-black/10 bg-white p-4 transition-colors hover:border-[#78D400]">
              <MessagesSquare className="h-6 w-6 text-[#468200]" />
              <span className="flex-1 text-[15px] font-semibold text-[#141414]">{bn ? "সাধারণ জিজ্ঞাসা (FAQ)" : "Frequently asked questions"}</span>
              <ArrowRight className="h-4 w-4 text-black/30" />
            </Link>
          </div>
        </div>
      </section>

      <FinalCtaBand />
    </>
  );
}

/* ========================================================================= */
/* 8. DOCUMENTATION GUIDE PAGE (/docs/[slug])                               */
/* ========================================================================= */
export function ResourceGuideView({ slug }: { slug: string }) {
  const { lang, openSignup } = useSite();
  const bn = lang === "bn";
  const guide = getGuideBySlug(slug);
  const related = RESOURCE_GUIDES.filter((g) => g.slug !== slug).slice(0, 4);

  if (!guide) return null;

  const steps = bn ? guide.bnSteps : guide.enSteps;

  return (
    <>
      <section className="w-full bg-[#FAF9F5] py-14 md:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <nav className="mb-6 flex items-center gap-2 text-xs text-[#575C54]">
            <Link href="/" className="hover:text-[#141414]">
              {bn ? "হোম" : "Home"}
            </Link>
            <span>/</span>
            <Link href="/docs" className="hover:text-[#141414]">
              {bn ? "ডকুমেন্টেশন" : "Documentation"}
            </Link>
            <span>/</span>
            <span className="font-semibold text-[#3F7800]">
              {bn ? guide.bnTitle : guide.enTitle}
            </span>
          </nav>

          <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#78D400]/50 bg-[#78D400]/20">
            <ResourceIcon icon={guide.icon} light />
          </div>

          <h1 className="text-3xl font-extrabold text-[#141414] sm:text-5xl">
            {bn ? guide.bnTitle : guide.enTitle}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#575C54] sm:text-lg">
            {bn ? guide.bnDesc : guide.enDesc}
          </p>

          <div className="mt-10 space-y-4 rounded-2xl border border-black/10 bg-white p-6 shadow-2xs sm:p-8">
            <h2 className="text-lg font-bold text-[#141414]">
              {bn ? "ধাপে ধাপে নির্দেশিকা" : "Step-by-Step Checklist"}
            </h2>
            <ol className="space-y-4">
              {steps.map((step, i) => (
                <li key={step} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#468200]" />
                  <p className="text-sm leading-relaxed text-[#575C54] sm:text-base">
                    <span className="font-bold text-[#141414]">{i + 1}. </span>
                    {step}
                  </p>
                </li>
              ))}
            </ol>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-6">
              <Link
                href="/docs"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#575C54] hover:text-[#141414]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>{bn ? "সব গাইডে ফিরুন" : "Back to all guides"}</span>
              </Link>
              <button
                type="button"
                onClick={() => openSignup()}
                className="rounded-full bg-[#78D400] px-5 py-2 text-sm font-bold text-[#0B0D0A] hover:bg-[#69BE00] cursor-pointer"
              >
                {bn ? "সেটআপে সাহায্য নিন" : "Get setup help"}
              </button>
            </div>
          </div>

          <div className="mt-12">
            <h2 className="mb-4 text-lg font-bold text-[#141414]">
              {bn ? "সম্পর্কিত গাইড" : "Related Guides"}
            </h2>
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/docs/${item.slug}`}
                  className="rounded-xl border border-black/10 bg-white p-4 transition-colors hover:border-[#78D400]"
                >
                  <p className="text-sm font-bold text-[#141414]">
                    {bn ? item.bnTitle : item.enTitle}
                  </p>
                  <p className="mt-1 text-xs text-[#575C54]">
                    {bn ? item.bnDesc : item.enDesc}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
      <FinalCtaBand />
    </>
  );
}

/* ========================================================================= */
/* 9. LEGAL PAGES (/privacy & /terms)                                        */
/* ========================================================================= */
export function LegalView({ type }: { type: "privacy" | "terms" }) {
  const { lang } = useSite();
  const bn = lang === "bn";
  const isPrivacy = type === "privacy";

  return (
    <section className="w-full bg-[#FAF9F5] py-14 md:py-20">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <nav className="mb-5 flex items-center gap-2 text-xs text-[#575C54]">
          <Link href="/" className="hover:text-[#141414]">
            {bn ? "হোম" : "Home"}
          </Link>
          <span>/</span>
          <span className="font-semibold text-[#3F7800]">
            {isPrivacy
              ? bn
                ? "প্রাইভেসি পলিসি"
                : "Privacy Policy"
              : bn
                ? "ব্যবহারের শর্তাবলি"
                : "Terms of Service"}
          </span>
        </nav>

        <h1 className="text-3xl font-extrabold text-[#141414] sm:text-4xl">
          {isPrivacy
            ? bn
              ? "প্রাইভেসি পলিসি"
              : "Privacy Policy"
            : bn
              ? "ব্যবহারের শর্তাবলি"
              : "Terms of Service"}
        </h1>

        <div className="mt-8 space-y-5 rounded-2xl border border-black/10 bg-white p-6 text-sm leading-relaxed text-[#575C54] shadow-2xs sm:p-8 sm:text-base">
          {isPrivacy ? (
            bn ? (
              <>
                <p>
                  আপনার ব্যবসা ও কাস্টমারের তথ্যের নিরাপত্তা ওপেন কমার্সের সর্বোচ্চ
                  অগ্রাধিকার।
                </p>
                <p>
                  আপনার অনুমতি ছাড়া কোনো কাস্টমারের ব্যক্তিগত তথ্য, অর্ডার হিস্ট্রি বা
                  কথোপকথন তৃতীয় পক্ষের সঙ্গে শেয়ার করা হয় না।
                </p>
                <p>
                  ফেসবুক, মেসেঞ্জার ও কুরিয়ার সংযোগসমূহ সংশ্লিষ্ট প্ল্যাটফর্মের নির্ধারিত
                  নিরাপত্তা নীতিমালা ও অনুমোদনের আওতায় পরিচালিত হয়।
                </p>
              </>
            ) : (
              <>
                <p>
                  Protecting your business and customer data is Open Commerce&apos;s
                  highest priority.
                </p>
                <p>
                  Customer profiles, order histories, and inbox conversations are never
                  sold or shared with third parties without your explicit authorization.
                </p>
                <p>
                  All Facebook, Messenger, and courier integrations strictly follow
                  official platform permissions and security standards.
                </p>
              </>
            )
          ) : bn ? (
            <>
              <p>
                ওপেন কমার্স ব্যবহারের ক্ষেত্রে সংশ্লিষ্ট সোশ্যাল মিডিয়া প্ল্যাটফর্মের
                মেসেজিং নীতিমালা এবং বাংলাদেশের প্রচলিত আইন অনুসরণ করা আবশ্যক।
              </p>
              <p>
                সাবস্ক্রিপশন প্ল্যান, এআই ব্যবহারের সীমা, বিলিং এবং বাতিল করার শর্তাবলি
                অ্যাকাউন্ট সক্রিয় করার সময় স্পষ্টভাবে প্রদান করা হয়।
              </p>
            </>
          ) : (
            <>
              <p>
                Merchants using Open Commerce agree to follow applicable messaging
                platform policies and local e-commerce regulations in Bangladesh.
              </p>
              <p>
                Subscription tiers, AI allowances, billing cycles, and cancellation terms
                are provided transparently prior to workspace activation.
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
