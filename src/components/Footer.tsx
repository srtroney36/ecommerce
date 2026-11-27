"use client";

import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { useSite } from "@/components/SiteContext";
import { FEATURES } from "@/data/features";
import { SOLUTIONS } from "@/data/solutions";

export function Footer() {
  const { lang } = useSite();
  const bn = lang === "bn";

  return (
    <footer className="w-full border-t border-white/[0.08] bg-[#141414] text-[#9AA396]">
      <div className="w-full px-5 py-14 sm:px-8 lg:px-14 xl:px-20">
        <div className="grid grid-cols-2 gap-10 border-b border-white/10 pb-12 md:grid-cols-5 xl:grid-cols-7">
          {/* Brand Column */}
          <div className="col-span-2 space-y-4 md:col-span-5 xl:col-span-2">
            <Link href="/" aria-label="Open Commerce">
              <BrandLogo />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-[#8E978B]">
              {bn
                ? "ফেসবুক ও সোশ্যাল মিডিয়াভিত্তিক ব্যবসার জন্য কাস্টমার যোগাযোগ, অর্ডার, কুরিয়ার ও ফলোআপ পরিচালনার একীভূত প্ল্যাটফর্ম।"
                : "The unified platform for Facebook and social-commerce businesses—inbox, orders, courier, and customer follow-ups in one place."}
            </p>
          </div>

          {/* Features */}
          <div className="col-span-1 space-y-2.5 text-sm">
            <p className="mb-3 font-bold text-white">{bn ? "ফিচার" : "Features"}</p>
            {FEATURES.filter((f) =>
              ["unified-inbox", "chat-to-order", "courier-tracking", "returns", "storefront", "ai-agent"].includes(f.slug)
            ).map((f) => (
              <Link key={f.slug} href={`/features/${f.slug}`} className="block transition-colors hover:text-[#78D400]">
                {f[lang].name}
              </Link>
            ))}
          </div>

          {/* Solutions */}
          <div className="col-span-1 space-y-2.5 text-sm">
            <p className="mb-3 font-bold text-white">{bn ? "সলিউশন" : "Solutions"}</p>
            {SOLUTIONS.map((sol) => (
              <Link key={sol.slug} href={`/solutions/${sol.slug}`} className="block transition-colors hover:text-[#78D400]">
                {sol[lang].name}
              </Link>
            ))}
          </div>

          {/* Platform */}
          <div className="col-span-1 space-y-2.5 text-sm">
            <p className="mb-3 font-bold text-white">
              {bn ? "প্ল্যাটফর্ম" : "Platform"}
            </p>
            <Link
              href="/features"
              className="block transition-colors hover:text-[#78D400]"
            >
              {bn ? "সব ফিচার" : "All Features"}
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
              href="/docs"
              className="block transition-colors hover:text-[#78D400]"
            >
              {bn ? "ডকুমেন্টেশন" : "Documentation"}
            </Link>
            <Link
              href="/faq"
              className="block transition-colors hover:text-[#78D400]"
            >
              {bn ? "সাধারণ জিজ্ঞাসা" : "FAQ"}
            </Link>
          </div>

          {/* Company (New!) */}
          <div className="col-span-1 space-y-2.5 text-sm">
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
          <div className="col-span-1 space-y-2.5 text-sm">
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
