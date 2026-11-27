"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { ArrowRight, Building2, Check, ChevronDown } from "lucide-react";
import { useSite } from "@/components/SiteContext";
import { SOLUTION_ICONS, SolutionStatusChip } from "@/components/SolutionBits";
import { SOLUTIONS } from "@/data/solutions";

/**
 * Business / Custom plan — set apart from the self-serve plans and built to invite an
 * application: a lime-edged panel with one strong "Apply" action.
 */
export function BusinessPlanPanel() {
  const { lang, openSignup } = useSite();
  const bn = lang === "bn";

  const points = bn
    ? ["ওয়ান-টাইম সিস্টেম, নিজের মালিকানায়", "নিয়মিত মেইনটেন্যান্স সাপোর্ট", "ব্যবহার অনুযায়ী এআই ক্রেডিট", "সম্পূর্ণ সেলস ইনসাইটস"]
    : ["A one-time system you own", "Ongoing maintenance support", "Pay-as-you-use AI credits", "Full sales insights"];

  return (
    <div className="relative overflow-hidden rounded-[28px] border border-[#78D400]/40 bg-[linear-gradient(135deg,#1F2619_0%,#171A15_55%,#141414_100%)] p-6 sm:p-9 lg:p-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[radial-gradient(closest-side,rgba(120,212,0,0.22),transparent)]"
      />
      <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.07] px-3 py-1 text-[13px] font-semibold text-white">
            <Building2 className="h-4 w-4 text-[#78D400]" />
            {bn ? "বিজনেস / কাস্টম প্ল্যান" : "Business / Custom plan"}
          </span>
          <h3 className="mt-4 text-[26px] leading-tight font-bold tracking-[-0.02em] text-white sm:text-[34px]">
            {bn ? (
              <>
                বড় ব্র্যান্ড?{" "}
                <span className="oc-light text-[#78D400]">নিন সম্পূর্ণ নিজস্ব সিস্টেম।</span>
              </>
            ) : (
              <>
                A bigger brand?{" "}
                <span className="oc-light text-[#78D400]">Get a system that&apos;s all yours.</span>
              </>
            )}
          </h3>
          <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
            {points.map((p) => (
              <li key={p} className="flex items-center gap-2.5 text-[15px] text-white/80">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#78D400]/15 text-[#78D400]">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
          <button
            type="button"
            onClick={() => openSignup(bn ? "বিজনেস / কাস্টম প্ল্যান" : "Business / Custom Plan")}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#78D400] px-8 py-4 text-base font-bold text-[#0B0D0A] shadow-[0_12px_30px_-12px_rgba(120,212,0,0.6)] transition-colors hover:bg-[#86E600] sm:w-auto"
          >
            {bn ? "আবেদন করুন" : "Apply now"}
            <ArrowRight className="h-4 w-4" />
          </button>
          <p className="text-[13px] text-white/50">
            {bn ? "আমাদের টিম আপনার সাথে যোগাযোগ করবে" : "Our team will get in touch with you"}
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * Solution packs — focused offers on the same platform. Collapsed by default so the main
 * plan choice stays simple; one tap reveals all six.
 */
export function SolutionPacks() {
  const { lang } = useSite();
  const bn = lang === "bn";
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div className="rounded-[28px] border border-white/10 bg-[#181818]">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={panelId}
        className="flex w-full cursor-pointer flex-col items-start justify-between gap-4 p-6 text-left sm:flex-row sm:items-center sm:p-8"
      >
        <span>
          <span className="block text-[20px] font-bold text-white sm:text-[22px]">
            {bn ? "নির্দিষ্ট প্রয়োজনে আলাদা সলিউশন প্যাক" : "Solution packs for specific needs"}
          </span>
          <span className="mt-1 block text-[14px] text-white/55">
            {bn
              ? "প্রিন্টিং, মেটা অ্যাড সেটআপ, ওয়েবসাইট, ইনভেন্টরি, POS — যেটুকু দরকার, শুধু সেটুকু।"
              : "Printing, Meta ads setup, website, inventory, POS — just the part you need."}
          </span>
        </span>
        <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:border-[#78D400] hover:text-[#78D400]">
          {open ? (bn ? "লুকান" : "Hide packs") : bn ? `${SOLUTIONS.length}টি প্যাক দেখুন` : `See ${SOLUTIONS.length} packs`}
          <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
        </span>
      </button>

      {/* Smooth height reveal (grid 0fr → 1fr) */}
      <div
        id={panelId}
        className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden" inert={!open ? true : undefined}>
          <div className="grid grid-cols-1 gap-3 px-6 pb-6 sm:grid-cols-2 sm:px-8 sm:pb-8 lg:grid-cols-3">
            {SOLUTIONS.map((s, i) => {
              const Icon = SOLUTION_ICONS[s.icon];
              return (
                <Link
                  key={s.slug}
                  href={`/solutions/${s.slug}`}
                  className={`group flex items-start gap-4 rounded-2xl border border-white/[0.08] bg-[#1F1F1F] p-4 transition-all duration-500 hover:border-[#78D400]/60 ${
                    open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                  }`}
                  style={{ transitionDelay: open ? `${120 + i * 50}ms` : "0ms" }}
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-[#78D400] transition-colors group-hover:bg-[#78D400] group-hover:text-[#0B0D0A]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[15px] leading-snug font-semibold text-white">{s[lang].name}</span>
                    <span className="mt-1 block text-[13px] leading-snug text-white/50">{s[lang].forWho}</span>
                    <span className="mt-2.5 block">
                      <SolutionStatusChip status={s.status} lang={lang} tone="dark" />
                    </span>
                  </span>
                  <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-white/30 transition-transform group-hover:translate-x-0.5 group-hover:text-[#78D400]" />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
