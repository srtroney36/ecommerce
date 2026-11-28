"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { useSite } from "@/components/SiteContext";
import { FEATURE_ICONS } from "@/components/FeatureViews";
import { SOLUTION_ICONS, SolutionStatusChip } from "@/components/SolutionBits";
import { SOLUTIONS } from "@/data/solutions";
import { LEVELS, LEVEL_DIGITS, LEVEL_NUMBERS, featuresByLevel } from "@/data/features";

type MegaMenuKey = "features" | "solutions" | null;

export function Navbar() {
  const { lang, setLang, openLogin, openSignup } = useSite();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<MegaMenuKey>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const bn = lang === "bn";

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const closeAll = () => {
    setOpenMenu(null);
    setMobileOpen(false);
  };

  const isActive = (prefix: string) =>
    pathname === prefix || pathname.startsWith(`${prefix}/`);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 w-full bg-[#141414]/95 pt-2.5 backdrop-blur-md"
    >
      {/* Full-width 3-column sleek slim bar aligned identically with page & footer padding */}
      <div className="grid h-[54px] w-full grid-cols-2 items-center gap-4 px-5 sm:px-8 lg:grid-cols-[1fr_auto_1fr] lg:px-14 xl:px-20">
        {/* Left: Transparent Brand Logo */}
        <div className="flex items-center justify-start">
          <Link
            href="/"
            onClick={closeAll}
            aria-label={bn ? "Open Commerce হোমপেজ" : "Open Commerce Homepage"}
            className="flex items-center transition-opacity hover:opacity-90"
          >
            <BrandLogo compact />
          </Link>
        </div>

        {/* Center: Centered Sleek Menu Items (Click to open dropdowns, dedicated SEO routes) */}
        <nav
          className="hidden h-full items-center justify-center gap-1 lg:flex xl:gap-2"
          aria-label={bn ? "প্রধান নেভিগেশন" : "Main navigation"}
        >
          {/* Features mega menu trigger */}
          <button
            type="button"
            onClick={() => setOpenMenu((prev) => (prev === "features" ? null : "features"))}
            aria-expanded={openMenu === "features"}
            className={`relative flex h-full cursor-pointer items-center gap-1.5 px-3.5 text-[14px] font-medium transition-colors ${
              openMenu === "features" || isActive("/features") ? "text-white" : "text-white/75 hover:text-white"
            }`}
          >
            <span>{bn ? "ফিচার" : "Features"}</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-150 ${
                openMenu === "features" ? "rotate-180 text-[#78D400]" : "text-white/55"
              }`}
            />
            {(openMenu === "features" || isActive("/features")) && (
              <span className="absolute right-3.5 bottom-0 left-3.5 h-[2px] rounded-full bg-[#78D400]" />
            )}
          </button>

          {/* Solutions mega menu trigger */}
          <button
            type="button"
            onClick={() => setOpenMenu((prev) => (prev === "solutions" ? null : "solutions"))}
            aria-expanded={openMenu === "solutions"}
            className={`relative flex h-full cursor-pointer items-center gap-1.5 px-3.5 text-[14px] font-medium transition-colors ${
              openMenu === "solutions" || isActive("/solutions") ? "text-white" : "text-white/75 hover:text-white"
            }`}
          >
            <span>{bn ? "সলিউশন" : "Solutions"}</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-150 ${
                openMenu === "solutions" ? "rotate-180 text-[#78D400]" : "text-white/55"
              }`}
            />
            {(openMenu === "solutions" || isActive("/solutions")) && (
              <span className="absolute right-3.5 bottom-0 left-3.5 h-[2px] rounded-full bg-[#78D400]" />
            )}
          </button>

          <Link
            href="/docs"
            onClick={closeAll}
            className={`relative flex h-full items-center px-3.5 text-[14px] font-medium transition-colors ${
              isActive("/docs") ? "text-white" : "text-white/75 hover:text-white"
            }`}
          >
            <span>{bn ? "ডকুমেন্টেশন" : "Documentation"}</span>
            {isActive("/docs") && (
              <span className="absolute right-3.5 bottom-0 left-3.5 h-[2px] rounded-full bg-[#78D400]" />
            )}
          </Link>

          <Link
            href="/how-it-works"
            onClick={closeAll}
            className={`relative flex h-full items-center px-3.5 text-[14px] font-medium transition-colors ${
              isActive("/how-it-works") ? "text-white" : "text-white/75 hover:text-white"
            }`}
          >
            <span>{bn ? "কীভাবে কাজ করে" : "How It Works"}</span>
            {isActive("/how-it-works") && (
              <span className="absolute right-3.5 bottom-0 left-3.5 h-[2px] rounded-full bg-[#78D400]" />
            )}
          </Link>

          <Link
            href="/pricing"
            onClick={closeAll}
            className={`relative flex h-full items-center px-3.5 text-[14px] font-medium transition-colors ${
              isActive("/pricing") ? "text-white" : "text-white/75 hover:text-white"
            }`}
          >
            <span>{bn ? "মূল্য" : "Pricing"}</span>
            {isActive("/pricing") && (
              <span className="absolute right-3.5 bottom-0 left-3.5 h-[2px] rounded-full bg-[#78D400]" />
            )}
          </Link>
        </nav>

        {/* Right: EN | বাংলা Pill Switcher + Login + Lime CTA */}
        <div className="flex items-center justify-end gap-3 lg:gap-4">
          <div
            className="inline-flex items-center rounded-full border border-white/15 bg-[#0B0D0A] p-0.5 text-xs font-semibold"
            role="group"
            aria-label="Language switch"
          >
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`rounded-full px-2.5 py-1 font-latin transition-colors cursor-pointer ${
                lang === "en"
                  ? "bg-white text-[#0B0D0A]"
                  : "text-white/70 hover:text-white"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("bn")}
              className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                lang === "bn"
                  ? "bg-white text-[#0B0D0A]"
                  : "text-white/70 hover:text-white"
              }`}
            >
              বাংলা
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              closeAll();
              openLogin();
            }}
            className="hidden text-[14px] font-medium text-white/80 transition-colors hover:text-white cursor-pointer lg:inline-block"
          >
            {bn ? "লগইন" : "Log in"}
          </button>

          <button
            type="button"
            onClick={() => {
              closeAll();
              openSignup();
            }}
            className="hidden rounded-full bg-[#78D400] px-5 py-1.5 text-[13.5px] font-bold text-[#0B0D0A] transition-colors hover:bg-[#86E600] cursor-pointer lg:inline-block"
          >
            {bn ? "স্টোর তৈরি করুন" : "Create Store"}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={bn ? "মেনু খুলুন" : "Toggle menu"}
            className="rounded-lg p-2 text-white/80 hover:bg-white/10 cursor-pointer lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Features mega menu — one column per growth level */}
      {openMenu === "features" && (
        <div className="absolute top-full right-0 left-0 z-50 hidden w-full bg-[#1E1E1E] lg:block">
          <div className="w-full px-5 pt-10 pb-8 sm:px-8 lg:px-14 xl:px-20">
            <div className="grid grid-cols-5 gap-8">
              {LEVEL_NUMBERS.map((level) => (
                <div key={level}>
                  <Link
                    href={`/features#level-${level}`}
                    onClick={closeAll}
                    className="inline-flex items-center gap-2 text-[13px] font-semibold text-white/50 transition-colors hover:text-white"
                  >
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#78D400] font-latin text-[10px] font-bold text-[#0B0D0A]">
                      {LEVEL_DIGITS[lang][level - 1]}
                    </span>
                    {LEVELS[lang][level].stage}
                  </Link>
                  <ul className="mt-5 space-y-1">
                    {featuresByLevel(level).map((f) => {
                      const Icon = FEATURE_ICONS[f.icon];
                      return (
                        <li key={f.slug}>
                          <Link
                            href={`/features/${f.slug}`}
                            onClick={closeAll}
                            className={`-mx-2.5 flex items-center gap-3 rounded-xl px-2.5 py-2.5 text-[15px] leading-snug transition-colors hover:bg-white/[0.06] hover:text-white ${
                              pathname === `/features/${f.slug}` ? "bg-white/[0.06] text-white" : "text-white/80"
                            }`}
                          >
                            <Icon className="h-4 w-4 shrink-0 text-[#78D400]" />
                            {f[lang].name}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
              <p className="text-[13px] text-white/45">
                {bn ? "ব্যবসা যেমন বাড়ে, ফিচারও তেমন — ৫টি লেভেলে।" : "Features that grow with your business — across 5 levels."}
              </p>
              <Link
                href="/features"
                onClick={closeAll}
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#78D400] hover:underline"
              >
                {bn ? "সব ফিচার দেখুন" : "See all features"}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Solutions mega menu — packaged offers on the same platform */}
      {openMenu === "solutions" && (
        <div className="absolute top-full right-0 left-0 z-50 hidden w-full bg-[#1E1E1E] lg:block">
          <div className="w-full px-5 pt-8 pb-8 sm:px-8 lg:px-14 xl:px-20">
            <div className="grid grid-cols-3 gap-3">
              {SOLUTIONS.map((sol) => {
                const Icon = SOLUTION_ICONS[sol.icon];
                return (
                  <Link
                    key={sol.slug}
                    href={`/solutions/${sol.slug}`}
                    onClick={closeAll}
                    className={`flex items-start gap-4 rounded-2xl p-4 transition-colors hover:bg-white/[0.06] ${
                      pathname === `/solutions/${sol.slug}` ? "bg-white/[0.06]" : ""
                    }`}
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/[0.07] text-[#78D400]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="flex flex-wrap items-center gap-2 text-[15px] font-semibold text-white">
                        {sol[lang].name}
                        {sol.status !== "available" && <SolutionStatusChip status={sol.status} lang={lang} tone="dark" />}
                      </span>
                      <span className="mt-1 block text-[13px] leading-snug text-white/50">{sol[lang].forWho}</span>
                    </span>
                  </Link>
                );
              })}
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
              <p className="text-[13px] text-white/45">
                {bn ? "একই প্ল্যাটফর্ম — যেটুকু দরকার, সেটুকু নিন।" : "One platform — take just the part you need."}
              </p>
              <Link
                href="/solutions"
                onClick={closeAll}
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#78D400] hover:underline"
              >
                {bn ? "সব সলিউশন দেখুন" : "See all solutions"}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="space-y-1.5 bg-[#222222] px-5 py-5 lg:hidden">
          <Link href="/features" onClick={closeAll} className="block rounded-lg px-3 py-2.5 text-base font-medium text-white/85 hover:bg-white/5 hover:text-[#78D400]">
            {bn ? "ফিচার" : "Features"}
          </Link>
          <Link href="/solutions" onClick={closeAll} className="block rounded-lg px-3 py-2.5 text-base font-medium text-white/85 hover:bg-white/5 hover:text-[#78D400]">
            {bn ? "সলিউশন" : "Solutions"}
          </Link>
          <Link href="/docs" onClick={closeAll} className="block rounded-lg px-3 py-2.5 text-base font-medium text-white/85 hover:bg-white/5 hover:text-[#78D400]">
            {bn ? "ডকুমেন্টেশন" : "Documentation"}
          </Link>
          <Link href="/how-it-works" onClick={closeAll} className="block rounded-lg px-3 py-2.5 text-base font-medium text-white/85 hover:bg-white/5 hover:text-[#78D400]">
            {bn ? "কীভাবে কাজ করে" : "How It Works"}
          </Link>
          <Link href="/pricing" onClick={closeAll} className="block rounded-lg px-3 py-2.5 text-base font-medium text-white/85 hover:bg-white/5 hover:text-[#78D400]">
            {bn ? "মূল্য" : "Pricing"}
          </Link>
          <div className="mt-3 flex flex-col gap-2 border-t border-white/10 pt-3">
            <button
              type="button"
              onClick={() => {
                closeAll();
                openLogin();
              }}
              className="w-full rounded-full border border-white/15 py-2.5 text-sm font-semibold text-white hover:bg-white/5 cursor-pointer"
            >
              {bn ? "লগইন" : "Log in"}
            </button>
            <button
              type="button"
              onClick={() => {
                closeAll();
                openSignup();
              }}
              className="w-full rounded-full bg-[#78D400] py-2.5 text-sm font-bold text-[#0B0D0A] cursor-pointer"
            >
              {bn ? "স্টোর তৈরি করুন" : "Create Store"}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
