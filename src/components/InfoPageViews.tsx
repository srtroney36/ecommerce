"use client";

import Link from "next/link";
import { ArrowRight, Mail, MapPin, ShieldCheck } from "lucide-react";
import { useSite } from "@/components/SiteContext";
import { FinalCtaBand } from "@/components/PageViews";

export type InfoPageSlug =
  | "about"
  | "blog"
  | "contact"
  | "team"
  | "registration"
  | "payment-policy"
  | "licensing"
  | "cookie-policy"
  | "security";

interface InfoPageContent {
  bnGroup: string;
  enGroup: string;
  bnTitle: string;
  enTitle: string;
  bnLead: string;
  enLead: string;
  bnSections: { heading: string; body: string }[];
  enSections: { heading: string; body: string }[];
}

const INFO_CONTENT: Record<InfoPageSlug, InfoPageContent> = {
  about: {
    bnGroup: "কোম্পানি",
    enGroup: "Company",
    bnTitle: "আমাদের সম্পর্কে",
    enTitle: "About Open Commerce",
    bnLead:
      "ওপেন কমার্স বাংলাদেশের ফেসবুক ও সোশ্যাল মিডিয়াভিত্তিক উদ্যোক্তাদের জন্য তৈরি একটি একীভূত কমার্স ম্যানেজমেন্ট প্ল্যাটফর্ম।",
    enLead:
      "Open Commerce is built to give Bangladesh's Facebook and social-commerce merchants one calm workspace for every message, order, and delivery.",
    bnSections: [
      {
        heading: "আমাদের লক্ষ্য",
        body: "খাতা, আলাদা চ্যাট আর কুরিয়ার পোর্টালের ঝামেলা কমিয়ে যেন ছোট ও মাঝারি উদ্যোক্তারা পণ্য ও কাস্টমারের ওপর মনোযোগ দিতে পারেন—এটাই আমাদের মূল লক্ষ্য।",
      },
      {
        heading: "কেন ওপেন কমার্স",
        body: "শুরুতেই ওয়েবসাইট না বানিয়েও যেন মেসেঞ্জার, ফেসবুক কমেন্ট, স্টক, কুরিয়ার ও এআই একসাথে সামলানো যায়—সেভাবেই প্রতিটি ফিচার তৈরি করা হয়েছে।",
      },
    ],
    enSections: [
      {
        heading: "Our Mission",
        body: "Replace scattered notebooks, buried Messenger threads, and repetitive courier entry with one unified workflow so merchants can focus on growing their brand.",
      },
      {
        heading: "Built for Local Realities",
        body: "From Bangla & English support to local courier integrations and starting without a website, every workflow is crafted around how social commerce actually runs in Bangladesh.",
      },
    ],
  },
  blog: {
    bnGroup: "কোম্পানি",
    enGroup: "Company",
    bnTitle: "ব্লগ ও ইনসাইটস",
    enTitle: "Blog & Insights",
    bnLead:
      "ফেসবুক ব্যবসা বড় করা, অর্ডার ম্যানেজমেন্ট, কুরিয়ার রিটার্ন কমানো এবং এআই অটোমেশন নিয়ে আমাদের নিয়মিত লেখা।",
    enLead:
      "Practical playbooks on scaling Facebook shops, reducing courier returns, and running calm e-commerce operations.",
    bnSections: [
      {
        heading: "খাতা থেকে ডিজিটাল অর্ডার ম্যানেজমেন্টে যাওয়ার ৫টি ধাপ",
        body: "কীভাবে চ্যাট থেকে সরাসরি অর্ডার ও কুরিয়ার বুকিং করে প্রতিদিন অন্তত ২ ঘণ্টা সময় বাঁচাবেন।",
      },
      {
        heading: "ফেসবুক কমেন্ট থেকে বিক্রি বাড়ানোর কার্যকর কৌশল",
        body: "কমেন্টের আসল পোস্ট ও পণ্যের তথ্য চ্যাটে যুক্ত থাকলে দ্রুত উত্তর দিয়ে কনভার্সন বাড়ানো সহজ হয়।",
      },
      {
        heading: "কুরিয়ার রিটার্ন কমাতে অর্ডার কনফার্মেশন ও ট্র্যাকিংয়ের ভূমিকা",
        body: "সময়মতো কনফার্মেশন ও ডেলিভারি আপডেট কাস্টমারের আস্থা বাড়ায় এবং রিটার্ন হার কমায়।",
      },
    ],
    enSections: [
      {
        heading: "5 Steps to Move from Order Notebooks to Chat-to-Order",
        body: "How unifying Messenger inquiries with one-click courier booking saves hours every evening.",
      },
      {
        heading: "Turning Facebook Post Comments into Confirmed Orders",
        body: "Why keeping post context and live product cards beside chat dramatically improves response speed.",
      },
      {
        heading: "Reducing Courier Returns with Clear Order Confirmations",
        body: "Linked tracking and timely updates build buyer confidence and cut avoidable parcel returns.",
      },
    ],
  },
  team: {
    bnGroup: "কোম্পানি",
    enGroup: "Company",
    bnTitle: "আমাদের টিম",
    enTitle: "Our Team",
    bnLead:
      "ইঞ্জিনিয়ার, ডিজাইনার ও ই-কমার্স অপারেশন বিশেষজ্ঞদের নিয়ে গঠিত আমাদের টিম বাংলাদেশের উদ্যোক্তাদের প্রতিদিনের কাজ সহজ করতে কাজ করছে।",
    enLead:
      "A focused team of engineers, designers, and commerce specialists building calm software for social-commerce entrepreneurs.",
    bnSections: [
      {
        heading: "প্রোডাক্ট ও ইঞ্জিনিয়ারিং",
        body: "দ্রুত, নির্ভরযোগ্য ও সহজ বাংলা-ইংরেজি ইন্টারফেস তৈরি করতে কাজ করছে আমাদের প্রোডাক্ট ও ইঞ্জিনিয়ারিং দল।",
      },
      {
        heading: "মার্চেন্ট সাকসেস ও অনবোর্ডিং",
        body: "পেজ কানেকশন, ক্যাটালগ সেটআপ এবং কুরিয়ার ইন্টিগ্রেশনে সরাসরি সহায়তা দিতে পাশে আছে আমাদের সাপোর্ট টিম।",
      },
    ],
    enSections: [
      {
        heading: "Product & Engineering",
        body: "Building fast, reliable, bilingual tools tailored for high-volume Messenger and order workflows.",
      },
      {
        heading: "Merchant Success & Onboarding",
        body: "Hands-on support helping shops connect Facebook Pages, import products, and go live smoothly.",
      },
    ],
  },
  contact: {
    bnGroup: "কোম্পানি",
    enGroup: "Company",
    bnTitle: "যোগাযোগ করুন",
    enTitle: "Contact Us",
    bnLead:
      "ডেমো দেখতে, অনবোর্ডিং সহায়তা নিতে বা পার্টনারশিপের বিষয়ে কথা বলতে আমাদের সাথে যোগাযোগ করুন।",
    enLead:
      "Reach out for a live walkthrough, onboarding support, courier partnerships, or enterprise inquiries.",
    bnSections: [
      {
        heading: "সাপোর্ট ও সেলস",
        body: "ইমেইল: support@opencommerce.bd · সময়: শনিবার–বৃহস্পতিবার, সকাল ১০টা – সন্ধ্যা ৭টা (BST)।",
      },
      {
        heading: "অফিস",
        body: "ঢাকা, বাংলাদেশ। অনবোর্ডিং ও সরাসরি ডেমোর জন্য নিচের বাটনে ক্লিক করে রিকোয়েস্ট পাঠান।",
      },
    ],
    enSections: [
      {
        heading: "Support & Sales",
        body: "Email: support@opencommerce.bd · Hours: Saturday–Thursday, 10:00 AM – 7:00 PM (BST).",
      },
      {
        heading: "Location",
        body: "Dhaka, Bangladesh. Use the button below to schedule a guided onboarding session.",
      },
    ],
  },
  registration: {
    bnGroup: "কোম্পানি",
    enGroup: "Company",
    bnTitle: "কোম্পানি রেজিস্ট্রেশন ও আইনি তথ্য",
    enTitle: "Company Registration & Trade Details",
    bnLead:
      "স্বচ্ছতা ও নির্ভরযোগ্যতার জন্য ওপেন কমার্সের প্রাতিষ্ঠানিক ও রেজিস্ট্রেশন সংক্রান্ত তথ্য নিচে সংরক্ষিত থাকবে।",
    enLead:
      "Official business registration, trade license, and compliance identifiers for Open Commerce.",
    bnSections: [
      {
        heading: "প্রতিষ্ঠানের নাম",
        body: "Open Commerce (বাংলাদেশ)। লঞ্চের পূর্বে চূড়ান্ত ট্রেড লাইসেন্স নম্বর, BIN/TIN ও নিবন্ধিত ঠিকানা এখানে প্রকাশ করা হবে।",
      },
      {
        heading: "পেমেন্ট ও কমপ্লায়েন্স যাচাইকরণ",
        body: "আমাদের সকল পেমেন্ট, প্রাইভেসি এবং রিফান্ড নীতিমালা বাংলাদেশের প্রচলিত ডিজিটাল কমার্স নির্দেশিকা অনুযায়ী পরিচালিত হয়।",
      },
    ],
    enSections: [
      {
        heading: "Legal Entity",
        body: "Open Commerce (Bangladesh). Final Trade License number, BIN/TIN, and registered office address will be published here prior to public billing launch.",
      },
      {
        heading: "Compliance Verification",
        body: "All billing, privacy, and refund policies align with Bangladesh digital commerce guidelines and payment gateway requirements.",
      },
    ],
  },
  "payment-policy": {
    bnGroup: "আইন ও নীতিমালা",
    enGroup: "Legal & Policies",
    bnTitle: "পেমেন্ট ও রিফান্ড পলিসি",
    enTitle: "Payment & Refund Policy",
    bnLead:
      "ওপেন কমার্সের সাবস্ক্রিপশন বিলিং, পেমেন্ট মাধ্যম এবং রিফান্ড সংক্রান্ত স্পষ্ট নীতিমালা।",
    enLead:
      "Transparent terms covering Open Commerce subscription billing, accepted payment methods, and refunds.",
    bnSections: [
      {
        heading: "বিলিং ও পেমেন্ট মাধ্যম",
        body: "মাসিক ও বাৎসরিক সাবস্ক্রিপশন বাংলাদেশি টাকায় (BDT) অনুমোদিত পেমেন্ট গেটওয়ে (bKash, Nagad, কার্ড ও ব্যাংক ট্রান্সফার) এর মাধ্যমে পরিশোধ করা যাবে। কোনো লুকানো চার্জ নেই।",
      },
      {
        heading: "বাতিলকরণ ও রিফান্ড",
        body: "যেকোনো সময় ড্যাশবোর্ড থেকে পরবর্তী বিলিং সাইকেলের আগে সাবস্ক্রিপশন বাতিল করা যাবে। ডাবল চার্জ বা টেকনিক্যাল বিলিং ত্রুটির ক্ষেত্রে ৭–১০ কর্মদিবসের মধ্যে রিফান্ড প্রক্রিয়া সম্পন্ন করা হয়।",
      },
    ],
    enSections: [
      {
        heading: "Billing & Payment Methods",
        body: "Monthly and annual plans are billed in BDT through authorized payment gateways (bKash, Nagad, debit/credit cards, and bank transfer) with zero hidden fees.",
      },
      {
        heading: "Cancellations & Refunds",
        body: "You may cancel anytime before the next billing cycle from your workspace settings. Verified duplicate charges or billing errors are refunded within 7–10 business days.",
      },
    ],
  },
  licensing: {
    bnGroup: "আইন ও নীতিমালা",
    enGroup: "Legal & Policies",
    bnTitle: "লাইসেন্সিং",
    enTitle: "Licensing",
    bnLead:
      "ওপেন কমার্স সফটওয়্যার, ব্র্যান্ড অ্যাসেট এবং তৃতীয় পক্ষের ওপেন-সোর্স লাইব্রেরির ব্যবহার সংক্রান্ত তথ্য।",
    enLead:
      "Information governing the use of Open Commerce software, brand assets, and third-party open-source components.",
    bnSections: [
      {
        heading: "সফটওয়্যার ব্যবহারের লাইসেন্স",
        body: "সক্রিয় সাবস্ক্রিপশনের আওতায় প্রতিটি মার্চেন্টকে তাদের নিজস্ব ব্যবসা পরিচালনার জন্য ওপেন কমার্স প্ল্যাটফর্ম ব্যবহারের অ-হস্তান্তরযোগ্য লাইসেন্স প্রদান করা হয়।",
      },
      {
        heading: "ডেটা মালিকানা",
        body: "আপনার ক্যাটালগ, কাস্টমার তথ্য এবং অর্ডার রেকর্ডের সম্পূর্ণ মালিকানা আপনার ব্যবসারই থাকবে।",
      },
    ],
    enSections: [
      {
        heading: "Platform Usage License",
        body: "Active subscribers receive a non-transferable license to use Open Commerce for managing their own commerce operations.",
      },
      {
        heading: "Merchant Data Ownership",
        body: "You retain 100% ownership of your product catalog, customer profiles, and order records at all times.",
      },
    ],
  },
  "cookie-policy": {
    bnGroup: "আইন ও নীতিমালা",
    enGroup: "Legal & Policies",
    bnTitle: "কুকি ও ডেটা পলিসি",
    enTitle: "Cookie & Data Policy",
    bnLead:
      "সাইটের ভাষা পছন্দ, সেশন নিরাপত্তা এবং পারফরম্যান্স বজায় রাখতে আমরা কীভাবে কুকি ব্যবহার করি।",
    enLead:
      "How Open Commerce uses essential cookies for language preferences, secure sessions, and reliability.",
    bnSections: [
      {
        heading: "প্রয়োজনীয় কুকি",
        body: "লগইন সেশন সুরক্ষিত রাখা এবং আপনার নির্বাচিত ভাষা (বাংলা/English) মনে রাখার জন্য প্রয়োজনীয় কুকি ব্যবহৃত হয়।",
      },
      {
        heading: "তৃতীয় পক্ষের বিজ্ঞাপন ট্র্যাকিং নয়",
        body: "আপনার মার্চেন্ট ড্যাশবোর্ডের ভেতরের ডেটা কোনো তৃতীয় পক্ষের বিজ্ঞাপন নেটওয়ার্কে বিক্রি করা হয় না।",
      },
    ],
    enSections: [
      {
        heading: "Essential Cookies",
        body: "We use strictly necessary cookies to keep your workspace session secure and remember your language preference.",
      },
      {
        heading: "No Data Selling",
        body: "Merchant dashboard data is never sold to third-party advertising brokers.",
      },
    ],
  },
  security: {
    bnGroup: "আইন ও নীতিমালা",
    enGroup: "Legal & Policies",
    bnTitle: "সিকিউরিটি ও কমপ্লায়েন্স",
    enTitle: "Security & Compliance",
    bnLead:
      "আপনার শপের অর্ডার, কাস্টমার চ্যাট এবং কুরিয়ার API কী সুরক্ষিত রাখতে আমাদের নিরাপত্তা ব্যবস্থা।",
    enLead:
      "How we safeguard your store orders, customer chats, and connected courier credentials.",
    bnSections: [
      {
        heading: "এনক্রিপশন ও অ্যাক্সেস কন্ট্রোল",
        body: "সকল ডেটা ট্রান্সমিট HTTPS/TLS এনক্রিপশনের মাধ্যমে সুরক্ষিত থাকে এবং টিম মেম্বারদের জন্য রোল-ভিত্তিক অ্যাক্সেস কন্ট্রোল সমর্থিত।",
      },
      {
        heading: "প্ল্যাটফর্ম নীতিমালা অনুসরণ",
        body: "মেটা (Facebook/Messenger) এবং কুরিয়ার পার্টনারদের অফিসিয়াল API ও নিরাপত্তা নির্দেশিকা মেনেই সকল সংযোগ পরিচালিত হয়।",
      },
    ],
    enSections: [
      {
        heading: "Encryption & Access Control",
        body: "All traffic is encrypted over HTTPS/TLS, with role-based permissions to keep team access scoped and auditable.",
      },
      {
        heading: "Official API Standards",
        body: "Connections with Meta (Facebook/Messenger) and courier partners strictly use official APIs and scoped permissions.",
      },
    ],
  },
};

export function InfoPageView({ slug }: { slug: InfoPageSlug }) {
  const { lang, openSignup } = useSite();
  const bn = lang === "bn";
  const content = INFO_CONTENT[slug];
  const sections = bn ? content.bnSections : content.enSections;

  return (
    <>
      <section className="w-full bg-[#FAF9F5] py-14 md:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <nav className="mb-6 flex items-center gap-2 text-xs text-[#575C54]">
            <Link href="/" className="hover:text-[#141414]">
              {bn ? "হোম" : "Home"}
            </Link>
            <span>/</span>
            <span className="text-[#575C54]">
              {bn ? content.bnGroup : content.enGroup}
            </span>
            <span>/</span>
            <span className="font-semibold text-[#3F7800]">
              {bn ? content.bnTitle : content.enTitle}
            </span>
          </nav>

          <h1 className="text-3xl font-extrabold text-[#141414] sm:text-5xl">
            {bn ? content.bnTitle : content.enTitle}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#575C54] sm:text-lg">
            {bn ? content.bnLead : content.enLead}
          </p>

          <div className="mt-10 space-y-5">
            {sections.map((sec) => (
              <div
                key={sec.heading}
                className="rounded-2xl border border-black/10 bg-white p-6 shadow-2xs sm:p-7"
              >
                <h2 className="text-lg font-bold text-[#141414] sm:text-xl">
                  {sec.heading}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#575C54] sm:text-base">
                  {sec.body}
                </p>
              </div>
            ))}
          </div>

          {slug === "contact" && (
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#78D400]/55 bg-[#F2FAE6] p-6">
              <div className="space-y-1.5 text-sm text-[#141414]">
                <p className="flex items-center gap-2 font-semibold text-[#141414]">
                  <Mail className="h-4 w-4 text-[#468200]" />
                  support@opencommerce.bd
                </p>
                <p className="flex items-center gap-2 text-xs text-[#575C54]">
                  <MapPin className="h-4 w-4 text-[#468200]" />
                  {bn ? "ঢাকা, বাংলাদেশ" : "Dhaka, Bangladesh"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => openSignup()}
                className="inline-flex items-center gap-2 rounded-full bg-[#78D400] px-6 py-2.5 text-sm font-bold text-[#0B0D0A] hover:bg-[#69BE00] cursor-pointer"
              >
                <span>{bn ? "ডেমো রিকোয়েস্ট করুন" : "Request a Demo"}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}

          {slug === "security" && (
            <div className="mt-8 flex items-center gap-3 rounded-2xl border border-black/10 bg-white p-5 text-xs text-[#575C54]">
              <ShieldCheck className="h-5 w-5 shrink-0 text-[#468200]" />
              <span>
                {bn
                  ? "নিরাপত্তা সংক্রান্ত কোনো প্রশ্ন বা রিপোর্টের জন্য যোগাযোগ করুন: security@opencommerce.bd"
                  : "For security inquiries or responsible disclosure, contact security@opencommerce.bd"}
              </span>
            </div>
          )}
        </div>
      </section>

      <FinalCtaBand />
    </>
  );
}

