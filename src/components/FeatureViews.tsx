"use client";

import Link from "next/link";
import {
  ArrowRight,
  Bot,
  CalendarDays,
  ChartColumn,
  Check,
  Inbox,
  Megaphone,
  Package,
  Play,
  Printer,
  RotateCcw,
  ShoppingBag,
  Store,
  Truck,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import { useSite } from "@/components/SiteContext";
import { FinalCtaBand } from "@/components/PageViews";
import {
  FEATURES,
  LEVELS,
  LEVEL_DIGITS,
  LEVEL_NUMBERS,
  featuresByLevel,
  getFeatureBySlug,
  type Feature,
  type FeatureIcon,
  type FeatureSlug,
  type LevelNumber,
} from "@/data/features";
import type { Lang } from "@/data/content";

export const FEATURE_ICONS: Record<FeatureIcon, LucideIcon> = {
  inbox: Inbox,
  bag: ShoppingBag,
  package: Package,
  truck: Truck,
  printer: Printer,
  returns: RotateCcw,
  users: Users,
  megaphone: Megaphone,
  store: Store,
  chart: ChartColumn,
  calendar: CalendarDays,
  bot: Bot,
};

const PAGE_X = "px-5 sm:px-8 lg:px-14 xl:px-20";

function LevelChip({ level, lang, tone = "light" }: { level: LevelNumber; lang: Lang; tone?: "light" | "dark" }) {
  const bn = lang === "bn";
  return (
    <span
      className={`inline-flex h-8 items-center gap-2 rounded-full pr-3.5 pl-1 text-[13px] font-bold ${
        tone === "dark" ? "bg-white/[0.08] text-white" : "bg-[#141414] text-white"
      }`}
    >
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#78D400] font-latin text-[11px] text-[#0B0D0A]">
        {LEVEL_DIGITS[lang][level - 1]}
      </span>
      <span className="whitespace-nowrap">
        {bn ? "লেভেল" : "Level"} · {LEVELS[lang][level].stage}
      </span>
    </span>
  );
}

function ResultPill({ feature, lang }: { feature: Feature; lang: Lang }) {
  const r = feature[lang].result;
  return (
    <span className="inline-flex items-center gap-2 text-[13px] font-semibold">
      <span className="text-[#8A8F86] line-through decoration-[#F0503C]/70 decoration-2">{r.before}</span>
      <ArrowRight className="h-3.5 w-3.5 text-[#8A8F86]" />
      <span className="text-[#3F7800]">{r.after}</span>
    </span>
  );
}

function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-[13px] text-[#575C54]">
      {items.map((item, i) => (
        <span key={item.label} className="inline-flex items-center gap-2">
          {i > 0 && <span className="text-black/25">/</span>}
          {item.href ? (
            <Link href={item.href} className="hover:text-[#141414]">
              {item.label}
            </Link>
          ) : (
            <span className="font-semibold text-[#141414]">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

/* ========================================================================= */
/* /features — all features, grouped by the 5 growth levels                  */
/* ========================================================================= */
export function FeaturesHubView() {
  const { lang } = useSite();
  const bn = lang === "bn";

  return (
    <>
      <section className={`w-full bg-[#FAF9F5] pt-12 pb-6 md:pt-16 ${PAGE_X}`}>
        <Breadcrumb items={[{ label: bn ? "হোম" : "Home", href: "/" }, { label: bn ? "ফিচার" : "Features" }]} />
        <h1 className="max-w-3xl text-[36px] leading-[1.1] font-bold tracking-[-0.03em] text-[#141414] sm:text-[52px]">
          {bn ? (
            <>
              প্রতিটি ফিচার,{" "}
              <span className="oc-light text-[#4D9100]">একটি বাস্তব সমস্যার সমাধান।</span>
            </>
          ) : (
            <>
              Every feature, <span className="oc-light text-[#4D9100]">a real problem solved.</span>
            </>
          )}
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-[#575C54]">
          {bn
            ? "ব্যবসা যেমন বাড়ে, ওপেন কমার্সও তেমন ৫টি লেভেলে আপনার সাথে বাড়ে।"
            : "Open Commerce grows with your business, across 5 levels."}
        </p>
      </section>

      <section className={`w-full bg-[#FAF9F5] pb-20 ${PAGE_X}`}>
        <div className="divide-y divide-black/10 border-t border-black/10">
          {LEVEL_NUMBERS.map((level) => (
            <div key={level} id={`level-${level}`} className="grid grid-cols-1 gap-6 py-10 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <LevelChip level={level} lang={lang} />
                <p className="mt-4 flex items-start gap-2 text-[15px] text-[#575C54]">
                  <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#F0503C] text-white">
                    <X className="h-2.5 w-2.5" strokeWidth={3.5} aria-hidden="true" />
                  </span>
                  {LEVELS[lang][level].problem}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8 xl:grid-cols-3">
                {featuresByLevel(level).map((f) => {
                  const Icon = FEATURE_ICONS[f.icon];
                  return (
                    <Link
                      key={f.slug}
                      href={`/features/${f.slug}`}
                      className="group flex flex-col rounded-[20px] border border-black/[0.08] bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#78D400]/70 hover:shadow-[0_12px_30px_-16px_rgba(20,20,20,0.25)]"
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#78D400]/15 text-[#3F7800] transition-colors group-hover:bg-[#78D400] group-hover:text-[#0B0D0A]">
                        <Icon className="h-5 w-5" strokeWidth={2.2} />
                      </span>
                      <h2 className="mt-4 text-[19px] font-bold text-[#141414]">{f[lang].name}</h2>
                      <p className="mt-1.5 line-clamp-2 text-[14px] leading-relaxed text-[#575C54]">{f[lang].promise}</p>
                      <div className="mt-auto flex items-center justify-between pt-5">
                        <ResultPill feature={f} lang={lang} />
                        <ArrowRight className="h-4 w-4 text-black/30 transition-transform group-hover:translate-x-0.5 group-hover:text-[#3F7800]" />
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      <FinalCtaBand />
    </>
  );
}

/* ========================================================================= */
/* /features/[slug] — one feature, one story                                 */
/*   1. What it is (+ the at-a-glance difference)                            */
/*   2. The problem in a merchant's words → before vs. with Open Commerce    */
/*   3. How we came up with it + video                                       */
/* ========================================================================= */
export function FeatureStoryView({ slug }: { slug: FeatureSlug }) {
  const { lang } = useSite();
  const bn = lang === "bn";
  const feature = getFeatureBySlug(slug);
  if (!feature) return null;

  const c = feature[lang];
  const Icon = FEATURE_ICONS[feature.icon];
  const idx = FEATURES.findIndex((f) => f.slug === slug);
  const siblings = featuresByLevel(feature.level).filter((f) => f.slug !== slug);
  // Same-level features first, then whatever comes next in the journey — always 3 cards.
  const following = [...FEATURES.slice(idx + 1), ...FEATURES.slice(0, idx)].filter(
    (f) => f.level !== feature.level
  );
  const explore = [...siblings, ...following].slice(0, 3);

  return (
    <>
      {/* 1 — What it is */}
      <section className={`w-full bg-[#FAF9F5] pt-12 pb-14 md:pt-16 md:pb-20 ${PAGE_X}`}>
        <Breadcrumb
          items={[
            { label: bn ? "হোম" : "Home", href: "/" },
            { label: bn ? "ফিচার" : "Features", href: "/features" },
            { label: c.name },
          ]}
        />

        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Link href={`/features#level-${feature.level}`} className="inline-block transition-opacity hover:opacity-85">
              <LevelChip level={feature.level} lang={lang} />
            </Link>
            <h1 className="mt-6 flex items-center gap-4 text-[38px] leading-[1.08] font-bold tracking-[-0.03em] text-[#141414] sm:text-[56px]">
              <span className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#78D400] text-[#0B0D0A] sm:flex">
                <Icon className="h-7 w-7" strokeWidth={2.2} />
              </span>
              {c.name}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#575C54] sm:text-xl">{c.promise}</p>
          </div>

          {/* At-a-glance difference */}
          <div className="lg:col-span-5">
            <div className="rounded-[24px] bg-[#141414] p-6 sm:p-7">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-[12px] font-semibold text-white/45">{bn ? "আগে" : "Before"}</p>
                  <p className="mt-1 text-[22px] font-bold text-white/55 line-through decoration-[#F0503C] decoration-2 sm:text-[26px]">
                    {c.result.before}
                  </p>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/[0.08] text-[#78D400]">
                  <ArrowRight className="h-5 w-5" />
                </span>
                <div className="text-right">
                  <p className="text-[12px] font-semibold text-white/45">{bn ? "এখন" : "Now"}</p>
                  <p className="mt-1 text-[22px] font-bold text-[#78D400] sm:text-[26px]">{c.result.after}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2 — The problem → before vs. with Open Commerce */}
      <section className={`w-full border-t border-black/[0.06] bg-white py-16 md:py-24 ${PAGE_X}`}>
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#C93A28]">
            <span className="h-2 w-2 rounded-full bg-[#F0503C]" />
            {bn ? "সমস্যা" : "The problem"}
          </p>
          <blockquote className="relative mt-5">
            <p className="rounded-[28px] rounded-bl-md bg-[#F1F0EA] px-7 py-6 text-left text-[22px] leading-[1.45] font-semibold text-[#141414] sm:px-9 sm:py-8 sm:text-[28px]">
              {c.quote}
            </p>
            <footer className="mt-3 text-left text-[13px] text-[#767C73]">
              {bn ? "— বাংলাদেশের একজন অনলাইন উদ্যোক্তা" : "— an online seller in Bangladesh"}
            </footer>
          </blockquote>
        </div>

        <div className="mx-auto mt-14 grid max-w-6xl grid-cols-1 gap-5 lg:grid-cols-2">
          {/* Before */}
          <div className="rounded-[24px] border border-black/[0.08] bg-[#FAF9F5] p-6 sm:p-8">
            <p className="flex items-center gap-2.5 text-[15px] font-bold text-[#141414]">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F0503C] text-white">
                <X className="h-3.5 w-3.5" strokeWidth={3} />
              </span>
              {bn ? "এখন যেভাবে হয়" : "How it's done today"}
            </p>
            <ol className="mt-6">
              {c.before.map((step, i) => (
                <li key={step.text} className="relative flex gap-4 pb-6 last:pb-0">
                  {i < c.before.length - 1 && (
                    <span className="absolute top-8 bottom-0 left-[15px] w-px border-l-2 border-dashed border-black/15" aria-hidden="true" />
                  )}
                  <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white font-latin text-[12px] font-bold text-[#767C73]">
                    {bn ? ["১", "২", "৩", "৪", "৫"][i] : i + 1}
                  </span>
                  <div className="pt-0.5">
                    <span className="inline-block rounded-md bg-black/[0.06] px-2 py-0.5 text-[12px] font-semibold text-[#575C54]">
                      {step.where}
                    </span>
                    <p className="mt-1.5 text-[16px] leading-snug text-[#3A3F37]">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* With Open Commerce */}
          <div className="rounded-[24px] bg-[#141414] p-6 sm:p-8">
            <p className="flex items-center gap-2.5 text-[15px] font-bold text-white">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#78D400] text-[#0B0D0A]">
                <Check className="h-3.5 w-3.5" strokeWidth={3} />
              </span>
              {bn ? "ওপেন কমার্সে" : "With Open Commerce"}
            </p>
            <ol className="mt-6 space-y-3">
              {c.after.map((step) => (
                <li key={step} className="flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-[#1C1C1C] px-4 py-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#78D400]/15 text-[#78D400]">
                    <Check className="h-4 w-4" strokeWidth={3} />
                  </span>
                  <p className="text-[16px] leading-snug font-semibold text-white">{step}</p>
                </li>
              ))}
            </ol>
            {c.soon && (
              <p className="mt-5 inline-flex rounded-full border border-[#78D400]/30 px-3 py-1 text-[12.5px] font-semibold text-[#A9EC52]">
                {c.soon}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* 3 — How we came up with it + video */}
      <section className={`w-full bg-[#FAF9F5] py-16 md:py-24 ${PAGE_X}`}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-[26px] leading-tight font-bold tracking-[-0.02em] text-[#141414] sm:text-[32px]">
              {bn ? "যেভাবে এলো এই ফিচার" : "How we came up with it"}
            </h2>
            <p className="mt-4 text-[17px] leading-[1.75] text-[#3A3F37]">{c.story}</p>
          </div>
          <div className="lg:col-span-7">
            {feature.videoUrl ? (
              <div className="aspect-video overflow-hidden rounded-[24px] bg-[#141414]">
                <iframe
                  src={feature.videoUrl}
                  title={c.name}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="relative flex aspect-video flex-col items-center justify-center overflow-hidden rounded-[24px] bg-[#141414] text-center">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(120,212,0,0.18),transparent_60%)]"
                />
                <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#78D400] text-[#0B0D0A]">
                  <Play className="ml-1 h-7 w-7" fill="currentColor" />
                </span>
                <p className="relative mt-4 text-[15px] font-semibold text-white">{c.name}</p>
                <p className="relative mt-1 text-[13px] text-white/50">{bn ? "ভিডিও আসছে শীঘ্রই" : "Video coming soon"}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Keep exploring */}
      <section className={`w-full border-t border-black/[0.06] bg-[#FAF9F5] py-14 ${PAGE_X}`}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {explore.map((f) => {
            const FIcon = FEATURE_ICONS[f.icon];
            return (
              <Link
                key={f.slug}
                href={`/features/${f.slug}`}
                className="group flex items-center gap-4 rounded-[20px] border border-black/[0.08] bg-white p-4 transition-colors hover:border-[#78D400]/70"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#78D400]/15 text-[#3F7800]">
                  <FIcon className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] text-[#767C73]">
                    {f.level === feature.level ? (bn ? "একই লেভেলে" : "Same level") : bn ? "পরের ফিচার" : "Next feature"}
                  </span>
                  <span className="block truncate text-[16px] font-bold text-[#141414]">{f[lang].name}</span>
                </span>
                <ArrowRight className="h-4 w-4 text-black/30 transition-transform group-hover:translate-x-0.5 group-hover:text-[#3F7800]" />
              </Link>
            );
          })}
        </div>
      </section>

      <FinalCtaBand />
    </>
  );
}
