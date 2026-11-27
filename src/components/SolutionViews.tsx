"use client";

import Link from "next/link";
import { ArrowRight, Check, X } from "lucide-react";
import { useSite } from "@/components/SiteContext";
import { FinalCtaBand } from "@/components/PageViews";
import { FEATURE_ICONS } from "@/components/FeatureViews";
import { getFeatureBySlug } from "@/data/features";
import { SOLUTIONS, getSolutionBySlug, type SolutionSlug } from "@/data/solutions";
import { SOLUTION_ICONS, SolutionStatusChip } from "@/components/SolutionBits";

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
/* /solutions — packaged offers on the same platform                         */
/* ========================================================================= */
const PAGE_X = "px-5 sm:px-8 lg:px-14 xl:px-20";

export function SolutionsHubView() {
  const { lang } = useSite();
  const bn = lang === "bn";

  return (
    <>
      <section className={`w-full bg-[#FAF9F5] pt-12 pb-20 md:pt-16 ${PAGE_X}`}>
        <Breadcrumb items={[{ label: bn ? "হোম" : "Home", href: "/" }, { label: bn ? "সলিউশন" : "Solutions" }]} />
        <h1 className="max-w-3xl text-[36px] leading-[1.1] font-bold tracking-[-0.03em] text-[#141414] sm:text-[52px]">
          {bn ? (
            <>
              একই প্ল্যাটফর্ম, <span className="oc-light text-[#4D9100]">আপনার প্রয়োজন মতো।</span>
            </>
          ) : (
            <>
              One platform, <span className="oc-light text-[#4D9100]">shaped to what you need.</span>
            </>
          )}
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-[#575C54]">
          {bn
            ? "পুরো ওপেন কমার্স না লাগলে, যেটুকু দরকার শুধু সেটুকু নিন।"
            : "Don't need all of Open Commerce? Take just the part you need."}
        </p>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SOLUTIONS.map((s) => {
            const Icon = SOLUTION_ICONS[s.icon];
            const c = s[lang];
            return (
              <Link
                key={s.slug}
                href={`/solutions/${s.slug}`}
                className="group flex flex-col rounded-[24px] border border-black/[0.08] bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#78D400]/70 hover:shadow-[0_12px_30px_-16px_rgba(20,20,20,0.25)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#141414] text-[#78D400] transition-colors group-hover:bg-[#78D400] group-hover:text-[#0B0D0A]">
                    <Icon className="h-6 w-6" strokeWidth={2} />
                  </span>
                  <SolutionStatusChip status={s.status} lang={lang} />
                </div>
                <h2 className="mt-5 text-[21px] leading-snug font-bold text-[#141414]">{c.name}</h2>
                <p className="mt-2 mb-6 text-[15px] leading-relaxed text-[#575C54]">{c.promise}</p>
                <div className="mt-auto flex items-center justify-between gap-3 border-t border-black/[0.06] pt-4">
                  <span className="text-[13px] text-[#767C73]">{c.forWho}</span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-black/30 transition-transform group-hover:translate-x-0.5 group-hover:text-[#3F7800]" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <FinalCtaBand />
    </>
  );
}

/* ========================================================================= */
/* /solutions/[slug] — what it is, what's in the package, what it's built on */
/* ========================================================================= */
export function SolutionDetailView({ slug }: { slug: SolutionSlug }) {
  const { lang } = useSite();
  const bn = lang === "bn";
  const solution = getSolutionBySlug(slug);
  if (!solution) return null;

  const c = solution[lang];
  const Icon = SOLUTION_ICONS[solution.icon];
  const others = SOLUTIONS.filter((s) => s.slug !== slug);
  const builtOn = solution.builtOn.map(getFeatureBySlug).filter((f) => f !== undefined);

  return (
    <>
      {/* 1 — What it is + what's in the package */}
      <section className={`w-full bg-[#FAF9F5] pt-12 pb-16 md:pt-16 md:pb-24 ${PAGE_X}`}>
        <Breadcrumb
          items={[
            { label: bn ? "হোম" : "Home", href: "/" },
            { label: bn ? "সলিউশন" : "Solutions", href: "/solutions" },
            { label: c.name },
          ]}
        />

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <SolutionStatusChip status={solution.status} lang={lang} />
              <span className="inline-flex items-center gap-2 text-[14px] text-[#575C54]">
                <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#F0503C] text-white">
                  <X className="h-2.5 w-2.5" strokeWidth={3.5} aria-hidden="true" />
                </span>
                <span className="sr-only">{bn ? "সমস্যা:" : "Problem:"}</span>
                {c.problem}
              </span>
            </div>
            <h1 className="mt-6 text-[36px] leading-[1.1] font-bold tracking-[-0.03em] text-[#141414] sm:text-[52px]">
              {c.name}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#575C54] sm:text-xl">{c.promise}</p>
            <p className="mt-6 text-[15px] text-[#3A3F37]">
              <span className="font-semibold text-[#141414]">{bn ? "যাদের জন্য: " : "Made for: "}</span>
              {c.forWho}
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#141414] px-7 py-3.5 text-[15px] font-bold text-white transition-colors hover:bg-[#2A2A2A]"
            >
              {solution.status === "soon"
                ? bn
                  ? "আগ্রহ জানান"
                  : "Register interest"
                : bn
                  ? "কথা বলুন"
                  : "Talk to us"}
              <ArrowRight className="h-4 w-4 text-[#78D400]" />
            </Link>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[28px] bg-[#141414] p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#78D400] text-[#0B0D0A]">
                  <Icon className="h-5 w-5" strokeWidth={2.2} />
                </span>
                <p className="text-[15px] font-bold text-white">{bn ? "যা যা পাচ্ছেন" : "What's included"}</p>
              </div>
              <ul className="mt-6 space-y-3">
                {c.includes.map((item) => (
                  <li key={item} className="flex items-center gap-3.5 rounded-2xl border border-white/[0.08] bg-[#1C1C1C] px-4 py-3.5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#78D400]/15 text-[#78D400]">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    </span>
                    <span className="text-[15px] leading-snug font-semibold text-white">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 2 — Built on the same platform */}
      <section className={`w-full border-t border-black/[0.06] bg-white py-16 md:py-20 ${PAGE_X}`}>
        <div className="mx-auto max-w-6xl">
          <h2 className="text-[26px] leading-tight font-bold tracking-[-0.02em] text-[#141414] sm:text-[32px]">
            {bn ? "যে ফিচারগুলো দিয়ে তৈরি" : "Built on these features"}
          </h2>
          <p className="mt-2 text-[16px] text-[#575C54]">
            {bn
              ? "ওপেন কমার্সের একই পরীক্ষিত সিস্টেম — আলাদা করে সাজানো।"
              : "The same proven Open Commerce system — packaged differently."}
          </p>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {builtOn.map((f) => {
              const FIcon = FEATURE_ICONS[f.icon];
              return (
                <Link
                  key={f.slug}
                  href={`/features/${f.slug}`}
                  className="group flex flex-col rounded-[20px] border border-black/[0.08] bg-[#FAF9F5] p-5 transition-colors hover:border-[#78D400]/70"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#78D400]/15 text-[#3F7800]">
                    <FIcon className="h-5 w-5" />
                  </span>
                  <span className="mt-4 text-[17px] font-bold text-[#141414]">{f[lang].name}</span>
                  <span className="mt-1 text-[14px] leading-relaxed text-[#575C54]">{f[lang].promise}</span>
                  <span className="mt-4 inline-flex items-center gap-1 text-[13px] font-semibold text-[#3F7800]">
                    {bn ? "ফিচারটি দেখুন" : "See the feature"}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3 — Other solutions */}
      <section className={`w-full border-t border-black/[0.06] bg-[#FAF9F5] py-14 ${PAGE_X}`}>
        <div className="mx-auto max-w-6xl">
          <p className="mb-5 text-[14px] font-semibold text-[#767C73]">{bn ? "অন্যান্য সলিউশন" : "Other solutions"}</p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {others.map((s) => {
              const SIcon = SOLUTION_ICONS[s.icon];
              return (
                <Link
                  key={s.slug}
                  href={`/solutions/${s.slug}`}
                  className="group flex items-center gap-3 rounded-2xl border border-black/[0.08] bg-white p-3.5 transition-colors hover:border-[#78D400]/70"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#141414] text-[#78D400]">
                    <SIcon className="h-4 w-4" />
                  </span>
                  <span className="text-[14px] leading-snug font-semibold text-[#141414]">{s[lang].name}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <FinalCtaBand />
    </>
  );
}
