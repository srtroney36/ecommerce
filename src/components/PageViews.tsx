"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  CheckCircle2,
  ChevronDown,
  CreditCard,
  Link2,
  MessagesSquare,
  Package,
  PackagePlus,
  Pause,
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
import { ConnectedWorkspaceSection } from "@/components/ConnectedWorkspaceSection";
import { HeroFlowVisual } from "@/components/HeroFlowVisual";
import { BulkFulfillmentSection } from "@/components/BulkFulfillmentSection";
import { SalesGrowthSection } from "@/components/SalesGrowthSection";
import { ScaleWebAdsSection } from "@/components/ScaleWebAdsSection";
import { AgenticOperationSection } from "@/components/AgenticOperationSection";
import { PricingCards } from "@/components/PricingCards";
import { ProblemSection } from "@/components/ProblemSection";
import { FeatureSections } from "@/components/FeatureSections";
import {
  FAQ_ITEMS,
  TOUR_STEPS,
  type ResourceIconKey,
} from "@/data/content";
import {
  RESOURCE_GUIDES,
  SOLUTIONS_LIST,
  getGuideBySlug,
  getSolutionBySlug,
  type SolutionSlug,
} from "@/data/seo";

function ResourceIcon({ icon }: { icon: ResourceIconKey }) {
  const cls = "h-5 w-5 text-[#78D400]";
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

export function FinalCtaBand() {
  const { lang, openSignup } = useSite();
  const bn = lang === "bn";

  return (
    <section
      id="start"
      className="flex min-h-[calc(100svh-64px)] w-full items-center bg-[#141414] py-12"
    >
      <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20">
        <div className="w-full">
          <h2 className="w-full text-[clamp(2.1rem,5.2vw,5.4rem)] leading-[1.1] font-extrabold tracking-tight text-white">
            {bn ? (
              <>
                <span className="block">ভাই, ব্যবসা সহজ করেন,</span>
                <span className="mt-2 block text-[#78D400]">
                  সময় বাঁচান, টাকা বাঁচান, আর বিক্রি বাড়ান।
                </span>
              </>
            ) : (
              <>
                <span className="block">Keep business simple,</span>
                <span className="mt-2 block text-[#78D400]">
                  save time, save money, and grow your sales.
                </span>
              </>
            )}
          </h2>

          <div className="mt-10 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-8 md:mt-14 md:flex-row md:items-center">
            <p className="max-w-2xl text-base leading-relaxed text-[#B5BAB2] sm:text-xl">
              {bn
                ? "আপনার ব্যবসা সামলান এক জায়গা থেকে, ওপেন কমার্সের সঙ্গে।"
                : "Run your entire social commerce workflow from one calm place with Open Commerce."}
            </p>
            <button
              type="button"
              onClick={() => openSignup()}
              className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#78D400] px-9 py-4 text-base font-extrabold text-[#0B0D0A] transition-colors hover:bg-[#86E600] cursor-pointer sm:px-11 sm:py-4.5 sm:text-lg"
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
/* 1. HOME PAGE VIEW (/) — Full Rich Showcase + Links to Dedicated SEO Pages */
/* ========================================================================= */
export function HomePageView() {
  const { lang, openSignup } = useSite();

  return (
    <>
      <HeroAndShowcase lang={lang} onOpenSignup={() => openSignup()} />
      <ConnectedWorkspaceSection lang={lang} />
      <BulkFulfillmentSection lang={lang} />
      <SalesGrowthSection lang={lang} />
      <ScaleWebAdsSection lang={lang} />
      <AgenticOperationSection lang={lang} />
      <PricingSection />
      <FaqSection />
      <ResourcesSection />
      <HeroFlowVisual lang={lang} />
    </>
  );
}

/* Reusable Homepage / Page Sections */
function PricingSection() {
  const { lang } = useSite();
  const bn = lang === "bn";

  return (
    <section
      id="pricing"
      className="flex min-h-[calc(100svh-64px)] w-full items-center bg-[#141414] py-20 md:py-28 lg:py-32"
    >
      <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20">
        <div className="mb-6 flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-2 font-latin text-xs font-semibold tracking-widest text-[#78D400] uppercase">
              PRICING
            </p>
            <h2 className="text-[28px] leading-[1.25] font-extrabold text-white sm:text-[36px] md:text-[42px]">
              {bn
                ? "আপনার ব্যবসার জন্য উপযুক্ত প্ল্যান বেছে নিন।"
                : "Choose the right plan for your business."}
            </h2>
          </div>
          <Link
            href="/pricing"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#78D400] hover:underline"
          >
            <span>{bn ? "প্ল্যানের বিস্তারিত" : "Full pricing details"}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <PricingCards />
      </div>
    </section>
  );
}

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
        <h2 className="text-center text-2xl font-extrabold text-white sm:text-3xl">
          {bn ? "কীভাবে সাহায্য করতে পারি?" : "How can we help?"}
        </h2>

        <div className="relative mx-auto mt-6 mb-10 max-w-3xl">
          <Search className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-white/45" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={bn ? "আপনার প্রশ্নটি লিখুন..." : "Search guides & topics..."}
            aria-label={bn ? "রিসোর্স খুঁজুন" : "Search resources"}
            className="w-full rounded-xl border border-white/15 bg-[#121511] py-3.5 pr-4 pl-12 text-sm text-white placeholder:text-white/45 focus:border-[#78D400] focus:outline-none sm:text-base"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {matched.map((guide) => (
            <Link
              key={guide.slug}
              href={`/resources/${guide.slug}`}
              className="group flex flex-col items-start gap-2.5 rounded-xl border border-white/10 bg-[#121511] p-5 text-left transition-colors hover:border-[#78D400]/50 hover:bg-[#191E17]"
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
/* 2. SOLUTIONS HUB PAGE (/solutions)                                        */
/* ========================================================================= */
export function SolutionsHubView() {
  const { lang } = useSite();
  const bn = lang === "bn";

  return (
    <>
      <section className="bg-[#141414] w-full py-14 md:py-20">
        <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20">
          <nav className="mb-6 flex items-center gap-2 text-xs text-white/55">
            <Link href="/" className="hover:text-white">
              {bn ? "হোম" : "Home"}
            </Link>
            <span>/</span>
            <span className="text-[#78D400]">{bn ? "সমাধানসমূহ" : "Solutions"}</span>
          </nav>
          <h1 className="max-w-3xl text-3xl leading-[1.2] font-extrabold text-white sm:text-5xl">
            {bn
              ? "মেসেজ থেকে ডেলিভারি — প্রতিটি সমস্যার বাস্তব সমাধান।"
              : "Every social commerce challenge, solved in one place."}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A8B0A4] sm:text-lg">
            {bn
              ? "আপনার ব্যবসার যে অংশে সবচেয়ে বেশি সময় নষ্ট হচ্ছে, সেই সমাধানটি বেছে নিয়ে বিস্তারিত দেখুন।"
              : "Explore each dedicated workflow module to see how Open Commerce streamlines your daily operations."}
          </p>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SOLUTIONS_LIST.map((sol) => (
              <Link
                key={sol.slug}
                href={`/solutions/${sol.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-white/12 bg-[#141713]/90 p-6 transition-all hover:border-[#78D400]/55 hover:bg-[#1A2018]"
              >
                <div>
                  <span className="text-xs font-semibold text-[#78D400]">
                    {bn ? sol.bnTag : sol.enTag}
                  </span>
                  <h2 className="mt-2 text-xl font-bold text-white">
                    {bn ? sol.bnTitle : sol.enTitle}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#9AA396]">
                    {bn ? sol.bnSubtitle : sol.enSubtitle}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#78D400]">
                  <span>{bn ? "মডিউল দেখুন" : "Open module"}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ProblemSection lang={lang} />
      <FinalCtaBand />
    </>
  );
}

/* ========================================================================= */
/* 3. DEDICATED SOLUTION PAGE (/solutions/[slug])                            */
/* ========================================================================= */
export function SolutionDetailView({ slug }: { slug: SolutionSlug }) {
  const { lang } = useSite();
  const bn = lang === "bn";
  const current = getSolutionBySlug(slug);
  const others = SOLUTIONS_LIST.filter((s) => s.slug !== slug);

  return (
    <>
      <section className="bg-[#141414] w-full py-12 md:py-16">
        <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20">
          <nav className="mb-5 flex items-center gap-2 text-xs text-white/55">
            <Link href="/" className="hover:text-white">
              {bn ? "হোম" : "Home"}
            </Link>
            <span>/</span>
            <Link href="/solutions" className="hover:text-white">
              {bn ? "সমাধানসমূহ" : "Solutions"}
            </Link>
            <span>/</span>
            <span className="text-[#78D400]">
              {current ? (bn ? current.bnTitle : current.enTitle) : slug}
            </span>
          </nav>

          {current && (
            <div className="max-w-3xl">
              <span className="inline-block rounded-full border border-[#78D400]/30 bg-[#78D400]/10 px-3 py-1 text-xs font-semibold text-[#A9EC52]">
                {bn ? current.bnTag : current.enTag}
              </span>
              <h1 className="mt-4 text-3xl leading-[1.2] font-extrabold text-white sm:text-5xl">
                {bn ? current.bnTitle : current.enTitle}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-[#A8B0A4] sm:text-lg">
                {bn ? current.bnSubtitle : current.enSubtitle}
              </p>
            </div>
          )}
        </div>
      </section>

      <FeatureSections lang={lang} only={slug} />

      {/* Internal linking to other solutions (crucial for SEO!) */}
      <section className="w-full bg-[#141414] py-14 md:py-20">
        <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20">
          <h2 className="mb-6 text-xl font-bold text-white sm:text-2xl">
            {bn ? "অন্যান্য সমাধান দেখুন" : "Explore other solutions"}
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((sol) => (
              <Link
                key={sol.slug}
                href={`/solutions/${sol.slug}`}
                className="group rounded-2xl border border-white/10 bg-[#131612] p-5 transition-colors hover:border-[#78D400]/50"
              >
                <p className="text-xs font-semibold text-[#78D400]">
                  {bn ? sol.bnTag : sol.enTag}
                </p>
                <p className="mt-1.5 text-base font-bold text-white group-hover:text-[#78D400]">
                  {bn ? sol.bnTitle : sol.enTitle}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#9AA396]">
                  {bn ? sol.bnSubtitle : sol.enSubtitle}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaBand />
    </>
  );
}

/* ========================================================================= */
/* 4. HOW IT WORKS PAGE (/how-it-works)                                      */
/* ========================================================================= */
export function HowItWorksView() {
  const { lang } = useSite();
  const [tourIdx, setTourIdx] = useState(0);
  const [tourPlaying, setTourPlaying] = useState(false);
  const bn = lang === "bn";
  const tourSteps = TOUR_STEPS[lang];
  const currentTour = tourSteps[tourIdx] ?? tourSteps[0];

  useEffect(() => {
    if (!tourPlaying) return;
    const id = window.setInterval(() => {
      setTourIdx((prev) => (prev + 1) % 4);
    }, 3600);
    return () => window.clearInterval(id);
  }, [tourPlaying]);

  return (
    <>
      <section className="bg-[#141414] w-full py-14 md:py-20">
        <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20">
          <nav className="mb-5 flex items-center gap-2 text-xs text-white/55">
            <Link href="/" className="hover:text-white">
              {bn ? "হোম" : "Home"}
            </Link>
            <span>/</span>
            <span className="text-[#78D400]">
              {bn ? "কীভাবে কাজ করে" : "How It Works"}
            </span>
          </nav>

          <div className="mb-12 max-w-2xl">
            <h1 className="text-3xl leading-[1.2] font-extrabold text-white sm:text-5xl">
              {bn ? "শুরু করা খুবই সহজ।" : "Getting started is simple."}
            </h1>
            <p className="mt-3 text-base text-[#A8B0A4] sm:text-lg">
              {bn
                ? "কোনো জটিল সেটআপ বা টেকনিক্যাল ঝামেলা ছাড়াই তিনটি সহজ ধাপে আজই কাজ শুরু করুন।"
                : "Go live today in three simple steps—with zero technical setup."}
            </p>
          </div>

          <div className="mb-12 grid grid-cols-1 gap-8 rounded-2xl border border-white/10 bg-[#121511]/95 px-6 py-10 text-center md:grid-cols-3">
            <div className="flex flex-col items-center">
              <Link2 className="mb-4 h-8 w-8 text-[#78D400]" />
              <h2 className="text-xl font-bold text-white">
                {bn ? "১. কানেক্ট করুন" : "1. Connect"}
              </h2>
              <p className="mt-1.5 text-sm text-[#A8B0A4]">
                {bn ? "আপনার সোশ্যাল মিডিয়া পেজ।" : "Your Facebook & social pages."}
              </p>
            </div>
            <div className="flex flex-col items-center">
              <PackagePlus className="mb-4 h-8 w-8 text-[#78D400]" />
              <h2 className="text-xl font-bold text-white">
                {bn ? "২. পণ্য যোগ করুন" : "2. Add Products"}
              </h2>
              <p className="mt-1.5 text-sm text-[#A8B0A4]">
                {bn ? "আপনার পণ্য, দাম ও স্টক।" : "Your items, pricing, and stock."}
              </p>
            </div>
            <div className="flex flex-col items-center">
              <ShoppingBag className="mb-4 h-8 w-8 text-[#78D400]" />
              <h2 className="text-xl font-bold text-white">
                {bn ? "৩. শুরু করুন" : "3. Start Selling"}
              </h2>
              <p className="mt-1.5 text-sm text-[#A8B0A4]">
                {bn ? "মেসেজ থেকে অর্ডার নেওয়া।" : "Take orders straight from chat."}
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#141713] shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-3.5">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <PlayCircle className="h-4 w-4 text-[#78D400]" />
                <span>
                  {bn
                    ? "ধাপে ধাপে কাজের ধারা দেখুন (ইন্টারঅ্যাক্টিভ ডেমো)"
                    : "Step-by-Step Workflow Tour (Interactive Demo)"}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (!tourPlaying) {
                    setTourIdx((prev) => (prev + 1) % tourSteps.length);
                  }
                  setTourPlaying((p) => !p);
                }}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#78D400] px-4 py-1.5 text-xs font-bold text-[#0B0D0A] transition-colors hover:bg-[#69BE00] cursor-pointer"
              >
                {tourPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5" /> {bn ? "থামান" : "Pause"}
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" /> {bn ? "চালু করুন" : "Play Tour"}
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 items-center gap-6 p-6 md:p-8 lg:grid-cols-12">
              <div className="flex min-h-[210px] flex-col justify-between rounded-xl border border-white/10 bg-[#0D100C] p-5 lg:col-span-7">
                <div className="mb-4 flex items-center justify-between text-xs">
                  <span className="font-bold text-[#78D400]">{currentTour.counter}</span>
                  <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-white/75">
                    {currentTour.badge}
                  </span>
                </div>
                <div className="space-y-2.5">
                  <h3 className="text-xl leading-snug font-bold text-white sm:text-2xl">
                    {currentTour.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#A8B0A4] sm:text-base">
                    {currentTour.caption}
                  </p>
                </div>
                <div className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-[#78D400] transition-all duration-300"
                    style={{ width: `${currentTour.progress}%` }}
                  />
                </div>
              </div>

              <div className="space-y-2.5 lg:col-span-5">
                {tourSteps.map((step, idx) => {
                  const active = idx === tourIdx;
                  return (
                    <button
                      key={step.label}
                      type="button"
                      onClick={() => setTourIdx(idx)}
                      className={`w-full rounded-xl border p-3.5 text-left text-sm transition-colors cursor-pointer ${
                        active
                          ? "border-[#78D400]/60 bg-[#1B2217] font-semibold text-white"
                          : "border-white/10 bg-white/[0.03] font-medium text-white/70 hover:bg-white/[0.06] hover:text-white"
                      }`}
                    >
                      {step.label}
                    </button>
                  );
                })}
              </div>
            </div>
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
            <h1 className="text-3xl leading-[1.2] font-extrabold text-white sm:text-5xl">
              {bn
                ? "আপনার ব্যবসার জন্য উপযুক্ত প্ল্যান বেছে নিন।"
                : "Choose the right plan for your business."}
            </h1>
            <p className="mt-3 text-base text-[#A8B0A4] sm:text-lg">
              {bn
                ? "চিরকাল ফ্রি থেকে শুরু করে গ্রোথ ও নিজস্ব ওয়ান-টাইম বিজনেস সিস্টেম—সব প্ল্যানেই সেলস ইনসাইটস।"
                : "From Forever Free to Growth and one-time Business ownership—every plan includes Sales Insights."}
            </p>
          </div>

          <PricingCards />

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
            <span className="text-[#78D400]">{bn ? "সাধারণ জিজ্ঞাসা" : "FAQs"}</span>
          </nav>
        </div>
      </section>

      <FaqSection />
      <FinalCtaBand />
    </>
  );
}

/* ========================================================================= */
/* 7. RESOURCES HUB PAGE (/resources)                                        */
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
      <section className="bg-[#141414] w-full py-14 md:py-20">
        <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20">
          <nav className="mb-5 flex items-center gap-2 text-xs text-white/55">
            <Link href="/" className="hover:text-white">
              {bn ? "হোম" : "Home"}
            </Link>
            <span>/</span>
            <span className="text-[#78D400]">{bn ? "রিসোর্স" : "Resources"}</span>
          </nav>

          <h1 className="text-center text-3xl font-extrabold text-white sm:text-5xl">
            {bn ? "কীভাবে সাহায্য করতে পারি?" : "How can we help?"}
          </h1>

          <div className="relative mx-auto mt-6 mb-10 max-w-3xl">
            <Search className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-white/45" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={bn ? "আপনার প্রশ্নটি লিখুন..." : "Search guides & topics..."}
              aria-label={bn ? "রিসোর্স খুঁজুন" : "Search resources"}
              className="w-full rounded-xl border border-white/15 bg-[#121511] py-3.5 pr-4 pl-12 text-sm text-white placeholder:text-white/45 focus:border-[#78D400] focus:outline-none sm:text-base"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {matched.map((guide) => (
              <Link
                key={guide.slug}
                href={`/resources/${guide.slug}`}
                className="group flex flex-col items-start gap-2.5 rounded-xl border border-white/10 bg-[#121511] p-5 text-left transition-colors hover:border-[#78D400]/50 hover:bg-[#191E17]"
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

      <FinalCtaBand />
    </>
  );
}

/* ========================================================================= */
/* 8. INDIVIDUAL RESOURCE GUIDE PAGE (/resources/[slug])                     */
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
      <section className="bg-[#141414] w-full py-14 md:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <nav className="mb-6 flex items-center gap-2 text-xs text-white/55">
            <Link href="/" className="hover:text-white">
              {bn ? "হোম" : "Home"}
            </Link>
            <span>/</span>
            <Link href="/resources" className="hover:text-white">
              {bn ? "রিসোর্স" : "Resources"}
            </Link>
            <span>/</span>
            <span className="text-[#78D400]">
              {bn ? guide.bnTitle : guide.enTitle}
            </span>
          </nav>

          <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#78D400]/30 bg-[#78D400]/10">
            <ResourceIcon icon={guide.icon} />
          </div>

          <h1 className="text-3xl font-extrabold text-white sm:text-5xl">
            {bn ? guide.bnTitle : guide.enTitle}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#A8B0A4] sm:text-lg">
            {bn ? guide.bnDesc : guide.enDesc}
          </p>

          <div className="mt-10 space-y-4 rounded-2xl border border-white/12 bg-[#141713] p-6 sm:p-8">
            <h2 className="text-lg font-bold text-white">
              {bn ? "ধাপে ধাপে নির্দেশিকা" : "Step-by-Step Checklist"}
            </h2>
            <ol className="space-y-4">
              {steps.map((step, i) => (
                <li key={step} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#78D400]" />
                  <p className="text-sm leading-relaxed text-[#D6DCD3] sm:text-base">
                    <span className="font-bold text-white">{i + 1}. </span>
                    {step}
                  </p>
                </li>
              ))}
            </ol>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
              <Link
                href="/resources"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/75 hover:text-white"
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
            <h2 className="mb-4 text-lg font-bold text-white">
              {bn ? "সম্পর্কিত গাইড" : "Related Guides"}
            </h2>
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/resources/${item.slug}`}
                  className="rounded-xl border border-white/10 bg-[#121511] p-4 transition-colors hover:border-[#78D400]/45"
                >
                  <p className="text-sm font-bold text-white">
                    {bn ? item.bnTitle : item.enTitle}
                  </p>
                  <p className="mt-1 text-xs text-[#9AA396]">
                    {bn ? item.bnDesc : item.enDesc}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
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
    <section className="w-full bg-[#141414] py-14 md:py-20">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <nav className="mb-5 flex items-center gap-2 text-xs text-white/55">
          <Link href="/" className="hover:text-white">
            {bn ? "হোম" : "Home"}
          </Link>
          <span>/</span>
          <span className="text-[#78D400]">
            {isPrivacy
              ? bn
                ? "প্রাইভেসি পলিসি"
                : "Privacy Policy"
              : bn
                ? "ব্যবহারের শর্তাবলি"
                : "Terms of Service"}
          </span>
        </nav>

        <h1 className="text-3xl font-extrabold text-white sm:text-4xl">
          {isPrivacy
            ? bn
              ? "প্রাইভেসি পলিসি"
              : "Privacy Policy"
            : bn
              ? "ব্যবহারের শর্তাবলি"
              : "Terms of Service"}
        </h1>

        <div className="mt-8 space-y-5 rounded-2xl border border-white/10 bg-[#131612] p-6 text-sm leading-relaxed text-[#C2C8BE] sm:p-8 sm:text-base">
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

