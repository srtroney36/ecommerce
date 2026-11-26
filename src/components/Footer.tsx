"use client";

import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { useSite } from "@/components/SiteContext";

export function Footer() {
  const { lang } = useSite();
  const bn = lang === "bn";

  return (
    <footer className="w-full border-t border-white/[0.08] bg-[#141414] text-[#9AA396]">
      <div className="w-full px-5 py-14 sm:px-8 lg:px-14 xl:px-20">
        <div className="grid grid-cols-2 gap-10 border-b border-white/10 pb-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="col-span-2 space-y-4 md:col-span-3">
            <Link href="/" aria-label="Open Commerce">
              <BrandLogo />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-[#8E978B]">
              {bn
                ? "ফেসবুক ও সোশ্যাল মিডিয়াভিত্তিক ব্যবসার জন্য কাস্টমার যোগাযোগ, অর্ডার, কুরিয়ার ও ফলোআপ পরিচালনার একীভূত প্ল্যাটফর্ম।"
                : "The unified platform for Facebook and social-commerce businesses—inbox, orders, courier, and customer follow-ups in one place."}
            </p>
          </div>

          {/* Solutions */}
          <div className="col-span-1 space-y-2.5 text-sm md:col-span-2">
            <p className="mb-3 font-bold text-white">
              {bn ? "সমাধানসমূহ" : "Solutions"}
            </p>
            <Link
              href="/solutions/unified-inbox"
              className="block transition-colors hover:text-[#78D400]"
            >
              {bn ? "ইউনিফায়েড ইনবক্স" : "Unified Inbox"}
            </Link>
            <Link
              href="/solutions/order-management"
              className="block transition-colors hover:text-[#78D400]"
            >
              {bn ? "অর্ডার ম্যানেজমেন্ট" : "Order Management"}
            </Link>
            <Link
              href="/solutions/courier-delivery"
              className="block transition-colors hover:text-[#78D400]"
            >
              {bn ? "কুরিয়ার ও রিটার্ন" : "Courier & Returns"}
            </Link>
            <Link
              href="/solutions/customer-retention"
              className="block transition-colors hover:text-[#78D400]"
            >
              {bn ? "কাস্টমার রিটেনশন" : "Customer Retention"}
            </Link>
            <Link
              href="/solutions/ai-assistant"
              className="block transition-colors hover:text-[#78D400]"
            >
              {bn ? "এআই সহকারী" : "AI Assistant"}
            </Link>
            <Link
              href="/solutions/growth-tools"
              className="block transition-colors hover:text-[#78D400]"
            >
              {bn ? "গ্রোথ টুলস" : "Growth Tools"}
            </Link>
          </div>

          {/* Platform */}
          <div className="col-span-1 space-y-2.5 text-sm md:col-span-2">
            <p className="mb-3 font-bold text-white">
              {bn ? "প্ল্যাটফর্ম" : "Platform"}
            </p>
            <Link
              href="/solutions"
              className="block transition-colors hover:text-[#78D400]"
            >
              {bn ? "সব সমাধান" : "All Solutions"}
            </Link>
            <Link
              href="/how-it-works"
              className="block transition-colors hover:text-[#78D400]"
            >
              {bn ? "কীভাবে কাজ করে" : "How It Works"}
            </Link>
            <Link
              href="/pricing"
              className="block transition-colors hover:text-[#78D400]"
            >
              {bn ? "মূল্য" : "Pricing"}
            </Link>
            <Link
              href="/resources"
              className="block transition-colors hover:text-[#78D400]"
            >
              {bn ? "ডকুমেন্টেশন ও গাইড" : "Help Center & Guides"}
            </Link>
            <Link
              href="/faq"
              className="block transition-colors hover:text-[#78D400]"
            >
              {bn ? "সাধারণ জিজ্ঞাসা" : "FAQ"}
            </Link>
          </div>

          {/* Company (New!) */}
          <div className="col-span-1 space-y-2.5 text-sm md:col-span-2">
            <p className="mb-3 font-bold text-white">
              {bn ? "কোম্পানি" : "Company"}
            </p>
            <Link
              href="/about"
              className="block transition-colors hover:text-[#78D400]"
            >
              {bn ? "আমাদের সম্পর্কে" : "About Us"}
            </Link>
            <Link
              href="/blog"
              className="block transition-colors hover:text-[#78D400]"
            >
              {bn ? "ব্লগ" : "Blog"}
            </Link>
            <Link
              href="/team"
              className="block transition-colors hover:text-[#78D400]"
            >
              {bn ? "আমাদের টিম" : "Team"}
            </Link>
            <Link
              href="/contact"
              className="block transition-colors hover:text-[#78D400]"
            >
              {bn ? "যোগাযোগ" : "Contact"}
            </Link>
            <Link
              href="/registration"
              className="block transition-colors hover:text-[#78D400]"
            >
              {bn ? "রেজিস্ট্রেশন ও ট্রেড তথ্য" : "Company Registration"}
            </Link>
          </div>

          {/* Legal & Policies (New dedicated section!) */}
          <div className="col-span-1 space-y-2.5 text-sm md:col-span-3">
            <p className="mb-3 font-bold text-white">
              {bn ? "আইন ও নীতিমালা" : "Legal & Policies"}
            </p>
            <Link
              href="/terms"
              className="block transition-colors hover:text-[#78D400]"
            >
              {bn ? "ব্যবহারের শর্তাবলি" : "Terms & Conditions"}
            </Link>
            <Link
              href="/privacy"
              className="block transition-colors hover:text-[#78D400]"
            >
              {bn ? "প্রাইভেসি পলিসি" : "Privacy Policy"}
            </Link>
            <Link
              href="/payment-policy"
              className="block transition-colors hover:text-[#78D400]"
            >
              {bn ? "পেমেন্ট ও রিফান্ড পলিসি" : "Payment & Refund Policy"}
            </Link>
            <Link
              href="/licensing"
              className="block transition-colors hover:text-[#78D400]"
            >
              {bn ? "লাইসেন্সিং" : "Licensing"}
            </Link>
            <Link
              href="/cookie-policy"
              className="block transition-colors hover:text-[#78D400]"
            >
              {bn ? "কুকি ও ডেটা পলিসি" : "Cookie & Data Policy"}
            </Link>
            <Link
              href="/security"
              className="block transition-colors hover:text-[#78D400]"
            >
              {bn ? "সিকিউরিটি ও কমপ্লায়েন্স" : "Security & Compliance"}
            </Link>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 pt-6 text-xs text-white/45 sm:flex-row">
          <p className="font-latin">
            © 2026 Open Commerce.{" "}
            {bn ? "সর্বস্বত্ব সংরক্ষিত।" : "All rights reserved."}
          </p>
          <p>
            {bn
              ? "বাংলাদেশের উদ্যোক্তাদের জন্য তৈরি"
              : "Built for Bangladesh's social-commerce merchants"}
          </p>
        </div>
      </div>
    </footer>
  );
}
