"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { useSite } from "@/components/SiteContext";

type MegaMenuKey = "solutions" | "resources" | null;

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
          {/* Solutions Mega Menu Trigger (click to open) */}
          <button
            type="button"
            onClick={() =>
              setOpenMenu((prev) => (prev === "solutions" ? null : "solutions"))
            }
            aria-expanded={openMenu === "solutions"}
            className={`relative flex h-full items-center gap-1.5 px-3.5 text-[14px] font-medium transition-colors cursor-pointer ${
              openMenu === "solutions" || isActive("/solutions")
                ? "text-white"
                : "text-white/75 hover:text-white"
            }`}
          >
            <span>{bn ? "সমাধানসমূহ" : "Solutions"}</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-150 ${
                openMenu === "solutions"
                  ? "rotate-180 text-[#78D400]"
                  : "text-white/55"
              }`}
            />
            {(openMenu === "solutions" || isActive("/solutions")) && (
              <span className="absolute right-3.5 bottom-0 left-3.5 h-[2px] rounded-full bg-[#78D400]" />
            )}
          </button>

          <Link
            href="/how-it-works"
            onClick={closeAll}
            className={`relative flex h-full items-center px-3.5 text-[14px] font-medium transition-colors ${
              isActive("/how-it-works")
                ? "text-white"
                : "text-white/75 hover:text-white"
            }`}
          >
            <span>{bn ? "কীভাবে কাজ করে" : "How It Works"}</span>
            {isActive("/how-it-works") && (
              <span className="absolute right-3.5 bottom-0 left-3.5 h-[2px] rounded-full bg-[#78D400]" />
            )}
          </Link>

          <Link
            href="/solutions/order-management"
            onClick={closeAll}
            className={`relative flex h-full items-center px-3.5 text-[14px] font-medium transition-colors ${
              pathname === "/solutions/order-management"
                ? "text-white"
                : "text-white/75 hover:text-white"
            }`}
          >
            <span>{bn ? "অর্ডার ও কুরিয়ার" : "Orders & Courier"}</span>
          </Link>

          <Link
            href="/pricing"
            onClick={closeAll}
            className={`relative flex h-full items-center px-3.5 text-[14px] font-medium transition-colors ${
              isActive("/pricing")
                ? "text-white"
                : "text-white/75 hover:text-white"
            }`}
          >
            <span>{bn ? "মূল্য" : "Pricing"}</span>
            {isActive("/pricing") && (
              <span className="absolute right-3.5 bottom-0 left-3.5 h-[2px] rounded-full bg-[#78D400]" />
            )}
          </Link>

          {/* Resources Mega Menu Trigger (click to open) */}
          <button
            type="button"
            onClick={() =>
              setOpenMenu((prev) => (prev === "resources" ? null : "resources"))
            }
            aria-expanded={openMenu === "resources"}
            className={`relative flex h-full items-center gap-1.5 px-3.5 text-[14px] font-medium transition-colors cursor-pointer ${
              openMenu === "resources" ||
              isActive("/resources") ||
              isActive("/faq")
                ? "text-white"
                : "text-white/75 hover:text-white"
            }`}
          >
            <span>{bn ? "রিসোর্স" : "Resources"}</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-150 ${
                openMenu === "resources"
                  ? "rotate-180 text-[#78D400]"
                  : "text-white/55"
              }`}
            />
            {(openMenu === "resources" ||
              isActive("/resources") ||
              isActive("/faq")) && (
              <span className="absolute right-3.5 bottom-0 left-3.5 h-[2px] rounded-full bg-[#78D400]" />
            )}
          </button>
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
            className="rounded-full bg-[#78D400] px-4 py-1.5 text-xs font-bold text-[#0B0D0A] transition-colors hover:bg-[#86E600] cursor-pointer lg:px-5 lg:py-1.5 lg:text-[13.5px]"
          >
            {bn ? "শুরু করুন" : "Get started"}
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

      {/* Full-width Spacious Mega Menu Dropdown — Solutions */}
      {openMenu === "solutions" && (
        <div className="absolute top-full right-0 left-0 z-50 hidden w-full bg-[#222222] lg:block">
          <div className="grid w-full grid-cols-12 gap-12 px-5 py-12 sm:px-8 lg:px-14 xl:px-20">
            <div className="col-span-3 space-y-6">
              <Link
                href="/solutions"
                onClick={closeAll}
                className="inline-flex items-center gap-2 text-[18px] font-bold text-white transition-colors hover:text-[#78D400]"
              >
                <span>{bn ? "সব সমাধান দেখুন" : "All Solutions"}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <ul className="space-y-5 text-[17px] leading-snug text-white/80">
                <li>
                  <Link
                    href="/solutions/unified-inbox"
                    onClick={closeAll}
                    className="block transition-colors hover:text-white"
                  >
                    {bn ? "ইউনিফায়েড ইনবক্স" : "Unified Inbox"}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/solutions/order-management"
                    onClick={closeAll}
                    className="block transition-colors hover:text-white"
                  >
                    {bn ? "চ্যাট থেকে অর্ডার" : "Chat-to-Order"}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/solutions/courier-delivery"
                    onClick={closeAll}
                    className="block transition-colors hover:text-white"
                  >
                    {bn ? "কুরিয়ার ও ডেলিভারি ট্র্যাকিং" : "Courier & Tracking"}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/solutions/customer-retention"
                    onClick={closeAll}
                    className="block transition-colors hover:text-white"
                  >
                    {bn
                      ? "কাস্টমার হিস্ট্রি ও ফলোআপ"
                      : "Customer History & Follow-ups"}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/solutions/ai-assistant"
                    onClick={closeAll}
                    className="block transition-colors hover:text-white"
                  >
                    {bn ? "মানুষের তত্ত্বাবধানে এআই" : "Human-in-the-Loop AI"}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-3 space-y-6">
              <Link
                href="/solutions/growth-tools"
                onClick={closeAll}
                className="inline-flex items-center gap-2 text-[18px] font-bold text-white transition-colors hover:text-[#78D400]"
              >
                <span>{bn ? "ব্যবসা বড় করার টুল" : "Growth Tools"}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <ul className="space-y-5 text-[17px] leading-snug text-white/80">
                <li>
                  <Link
                    href="/solutions/growth-tools"
                    onClick={closeAll}
                    className="block transition-colors hover:text-white"
                  >
                    {bn ? "পণ্য ও স্টক ব্যবস্থাপনা" : "Products & Inventory"}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/solutions/growth-tools"
                    onClick={closeAll}
                    className="block transition-colors hover:text-white"
                  >
                    {bn ? "কনটেন্ট প্ল্যানিং" : "Content Planning"}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/solutions/growth-tools"
                    onClick={closeAll}
                    className="block transition-colors hover:text-white"
                  >
                    {bn ? "মেটা বিজ্ঞাপন ট্র্যাকিং" : "Meta Ads Tracking"}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/solutions/growth-tools"
                    onClick={closeAll}
                    className="block transition-colors hover:text-white"
                  >
                    {bn ? "নিজস্ব অনলাইন স্টোর" : "Your Own Storefront"}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-3 space-y-6 border-l border-white/[0.1] pl-10">
              <p className="text-[14px] font-medium tracking-wide text-white/45">
                {bn ? "যাদের জন্য তৈরি" : "Built For"}
              </p>
              <ul className="space-y-5 text-[17px] leading-snug text-white/80">
                <li>
                  <Link
                    href="/solutions"
                    onClick={closeAll}
                    className="block transition-colors hover:text-white"
                  >
                    {bn ? "ফেসবুক পেজ উদ্যোক্তা" : "Facebook Page Sellers"}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/solutions/unified-inbox"
                    onClick={closeAll}
                    className="block transition-colors hover:text-white"
                  >
                    {bn
                      ? "মেসেঞ্জার ও কমেন্টভিত্তিক শপ"
                      : "Messenger & Comment Shops"}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/pricing"
                    onClick={closeAll}
                    className="block transition-colors hover:text-white"
                  >
                    {bn ? "বাড়তে থাকা ই-কমার্স টিম" : "Growing E-Commerce Teams"}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/solutions/growth-tools"
                    onClick={closeAll}
                    className="block transition-colors hover:text-white"
                  >
                    {bn ? "ওয়েবসাইট চালুর প্রস্তুতি" : "Brands Scaling to Web"}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-3 space-y-6">
              <p className="text-[14px] font-medium tracking-wide text-white/45">
                {bn ? "দৈনন্দিন সমস্যার সমাধান" : "Everyday Challenges Solved"}
              </p>
              <ul className="space-y-5 text-[17px] leading-snug text-white/80">
                <li>
                  <Link
                    href="/solutions"
                    onClick={closeAll}
                    className="block transition-colors hover:text-white"
                  >
                    {bn ? "দেখে জানাবেন বলে ভুলে যাওয়া" : "Forgotten Follow-Ups"}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/solutions/order-management"
                    onClick={closeAll}
                    className="block transition-colors hover:text-white"
                  >
                    {bn
                      ? "খাতা → চ্যাট → কুরিয়ার এন্ট্রি"
                      : "Manual Courier Retyping"}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/solutions/courier-delivery"
                    onClick={closeAll}
                    className="block transition-colors hover:text-white"
                  >
                    {bn ? "রিটার্ন ও অভিযোগ সামলানো" : "Returns & Complaints"}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/solutions/unified-inbox"
                    onClick={closeAll}
                    className="block transition-colors hover:text-white"
                  >
                    {bn
                      ? "দাম-সাইজ বারবার খুঁজে বলা"
                      : "Repeated Price & Stock Lookups"}
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Full-width Spacious Mega Menu Dropdown — Resources */}
      {openMenu === "resources" && (
        <div className="absolute top-full right-0 left-0 z-50 hidden w-full bg-[#222222] lg:block">
          <div className="grid w-full grid-cols-12 gap-12 px-5 py-12 sm:px-8 lg:px-14 xl:px-20">
            <div className="col-span-4 space-y-6">
              <Link
                href="/resources"
                onClick={closeAll}
                className="inline-flex items-center gap-2 text-[18px] font-bold text-white transition-colors hover:text-[#78D400]"
              >
                <span>{bn ? "ডকুমেন্টেশন ও গাইড" : "Documentation & Guides"}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <ul className="space-y-5 text-[17px] leading-snug text-white/80">
                <li>
                  <Link
                    href="/resources/getting-started"
                    onClick={closeAll}
                    className="block transition-colors hover:text-white"
                  >
                    {bn ? "শুরু করার গাইড" : "Getting Started Guide"}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/resources/inbox-setup"
                    onClick={closeAll}
                    className="block transition-colors hover:text-white"
                  >
                    {bn ? "ইনবক্স সেটআপ" : "Inbox Setup"}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/resources/products-stock"
                    onClick={closeAll}
                    className="block transition-colors hover:text-white"
                  >
                    {bn ? "পণ্য ও স্টক" : "Products & Stock"}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/resources/order-management"
                    onClick={closeAll}
                    className="block transition-colors hover:text-white"
                  >
                    {bn ? "অর্ডার ম্যানেজমেন্ট" : "Order Management"}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-4 space-y-6">
              <Link
                href="/resources"
                onClick={closeAll}
                className="inline-flex items-center gap-2 text-[18px] font-bold text-white transition-colors hover:text-[#78D400]"
              >
                <span>{bn ? "অপারেশন ও সেটআপ" : "Operations & Setup"}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <ul className="space-y-5 text-[17px] leading-snug text-white/80">
                <li>
                  <Link
                    href="/resources/courier-returns"
                    onClick={closeAll}
                    className="block transition-colors hover:text-white"
                  >
                    {bn ? "কুরিয়ার ও রিটার্ন" : "Courier & Returns"}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/resources/ai-setup"
                    onClick={closeAll}
                    className="block transition-colors hover:text-white"
                  >
                    {bn ? "এআই সেটআপ" : "AI Setup"}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/resources/online-storefront"
                    onClick={closeAll}
                    className="block transition-colors hover:text-white"
                  >
                    {bn ? "ওয়েবসাইট তৈরি" : "Online Storefront"}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/resources/billing-plans"
                    onClick={closeAll}
                    className="block transition-colors hover:text-white"
                  >
                    {bn ? "বিলিং ও সাবস্ক্রিপশন" : "Billing & Subscriptions"}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-4 space-y-6 border-l border-white/[0.1] pl-10">
              <p className="text-[14px] font-medium tracking-wide text-white/45">
                {bn ? "সহায়তা ও ডেমো" : "Support & Walkthrough"}
              </p>
              <ul className="space-y-5 text-[17px] leading-snug text-white/80">
                <li>
                  <Link
                    href="/faq"
                    onClick={closeAll}
                    className="block transition-colors hover:text-white"
                  >
                    {bn ? "সাধারণ জিজ্ঞাসা (FAQ)" : "Frequently Asked Questions"}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/how-it-works"
                    onClick={closeAll}
                    className="block transition-colors hover:text-white"
                  >
                    {bn ? "ইন্টারঅ্যাক্টিভ ডেমো ট্যুর" : "Interactive Product Tour"}
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      closeAll();
                      openSignup();
                    }}
                    className="block text-left font-semibold text-[#78D400] hover:underline cursor-pointer"
                  >
                    {bn
                      ? "অনবোর্ডিংয়ের জন্য যোগাযোগ করুন →"
                      : "Request Guided Onboarding →"}
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="space-y-1.5 bg-[#222222] px-5 py-5 lg:hidden">
          <Link
            href="/solutions"
            onClick={closeAll}
            className="block rounded-lg px-3 py-2.5 text-base font-medium text-white/85 hover:bg-white/5 hover:text-[#78D400]"
          >
            {bn ? "সমাধানসমূহ" : "Solutions"}
          </Link>
          <Link
            href="/how-it-works"
            onClick={closeAll}
            className="block rounded-lg px-3 py-2.5 text-base font-medium text-white/85 hover:bg-white/5 hover:text-[#78D400]"
          >
            {bn ? "কীভাবে কাজ করে" : "How It Works"}
          </Link>
          <Link
            href="/solutions/order-management"
            onClick={closeAll}
            className="block rounded-lg px-3 py-2.5 text-base font-medium text-white/85 hover:bg-white/5 hover:text-[#78D400]"
          >
            {bn ? "অর্ডার ও কুরিয়ার" : "Orders & Courier"}
          </Link>
          <Link
            href="/pricing"
            onClick={closeAll}
            className="block rounded-lg px-3 py-2.5 text-base font-medium text-white/85 hover:bg-white/5 hover:text-[#78D400]"
          >
            {bn ? "মূল্য" : "Pricing"}
          </Link>
          <Link
            href="/resources"
            onClick={closeAll}
            className="block rounded-lg px-3 py-2.5 text-base font-medium text-white/85 hover:bg-white/5 hover:text-[#78D400]"
          >
            {bn ? "রিসোর্স" : "Resources"}
          </Link>
          <Link
            href="/faq"
            onClick={closeAll}
            className="block rounded-lg px-3 py-2.5 text-base font-medium text-white/85 hover:bg-white/5 hover:text-[#78D400]"
          >
            {bn ? "সাধারণ জিজ্ঞাসা" : "FAQ"}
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
              {bn ? "শুরু করুন" : "Get started"}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
