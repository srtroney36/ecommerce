import type { Lang, ResourceIconKey } from "@/data/content";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://opencommerce.bd";

export type SolutionSlug =
  | "unified-inbox"
  | "order-management"
  | "courier-delivery"
  | "customer-retention"
  | "ai-assistant"
  | "growth-tools";

export interface SolutionMeta {
  slug: SolutionSlug;
  seoTitle: string;
  seoDescription: string;
  bnTitle: string;
  enTitle: string;
  bnSubtitle: string;
  enSubtitle: string;
  bnTag: string;
  enTag: string;
}

export const SOLUTIONS_LIST: SolutionMeta[] = [
  {
    slug: "unified-inbox",
    seoTitle: "Unified Inbox for Facebook & Messenger Sellers — Open Commerce",
    seoDescription:
      "Manage Facebook Messenger chats, post comments, follow-up labels, and live product cards in one unified inbox built for Bangladesh's social-commerce shops.",
    bnTag: "ইনবক্স ও যোগাযোগ",
    enTag: "Unified Inbox",
    bnTitle: "ইউনিফায়েড ইনবক্স",
    enTitle: "Unified Inbox",
    bnSubtitle: "ফেসবুক মেসেজ, কমেন্ট ও ফলোআপ—সব এক শান্ত ইনবক্সে, পাশে পণ্যের তথ্য।",
    enSubtitle:
      "Every Facebook message, comment, and follow-up in one calm inbox with live catalog cards.",
  },
  {
    slug: "order-management",
    seoTitle: "Chat-to-Order Management Software Bangladesh — Open Commerce",
    seoDescription:
      "Stop writing orders in notebooks. Create orders directly from Messenger chat, send confirmations, book couriers, and print labels in one click.",
    bnTag: "অর্ডার ও কুরিয়ার",
    enTag: "Order Management",
    bnTitle: "চ্যাট থেকে অর্ডার ম্যানেজমেন্ট",
    enTitle: "Chat-to-Order Management",
    bnSubtitle: "খাতায় লেখা বা বারবার এন্ট্রি নয়—চ্যাট থেকেই অর্ডার, বিল ও কুরিয়ার বুকিং।",
    enSubtitle:
      "Replace order notebooks—turn chats into confirmed orders, invoices, and courier bookings.",
  },
  {
    slug: "courier-delivery",
    seoTitle: "Courier Booking, Parcel Tracking & Returns — Open Commerce",
    seoDescription:
      "Connect local couriers in Bangladesh, sync parcel tracking with customer chats, and resolve returns or exchanges from one linked order screen.",
    bnTag: "কুরিয়ার ও রিটার্ন",
    enTag: "Courier & Delivery",
    bnTitle: "কুরিয়ার, ট্র্যাকিং ও রিটার্ন",
    enTitle: "Courier, Tracking & Returns",
    bnSubtitle: "অর্ডার কোথায় আছে আর রিটার্ন কী অবস্থায়—সব তথ্য একই অর্ডারের সাথে যুক্ত।",
    enSubtitle:
      "Keep courier tracking, delivery updates, and return requests linked to the exact order.",
  },
  {
    slug: "customer-retention",
    seoTitle: "F-Commerce CRM & Customer Retention — Open Commerce",
    seoDescription:
      "View every returning buyer's order history beside chat, segment customers by interest, and drive repeat sales with permission-based follow-ups.",
    bnTag: "কাস্টমার রিটেনশন",
    enTag: "Customer Retention",
    bnTitle: "কাস্টমার হিস্ট্রি ও রিপিট সেল",
    enTitle: "Customer History & Repeat Sales",
    bnSubtitle: "পুরোনো ক্রেতাদের পছন্দ ও অর্ডার হিস্ট্রি দেখে নতুন বিক্রির সুযোগ তৈরি করুন।",
    enSubtitle:
      "See past orders at a glance, group buyers by interest, and turn one-time shoppers into regulars.",
  },
  {
    slug: "ai-assistant",
    seoTitle: "Bangla AI Assistant for Facebook Commerce — Open Commerce",
    seoDescription:
      "Human-in-the-loop Bangla & English AI assistant that answers pricing and stock questions, captures orders, and lets you take over any chat in one click.",
    bnTag: "এআই অটোমেশন",
    enTag: "AI Assistant",
    bnTitle: "মানুষের তত্ত্বাবধানে এআই সহকারী",
    enTitle: "Human-in-the-Loop AI Assistant",
    bnSubtitle: "সাধারণ উত্তর ও অর্ডার নেওয়ার কাজে এআই সাহায্য করবে—নিয়ন্ত্রণ থাকবে আপনার হাতেই।",
    enSubtitle:
      "Automate routine replies and order capture while stepping in personally with one click.",
  },
  {
    slug: "growth-tools",
    seoTitle: "Inventory, Meta Ads Tracking & Online Storefront — Open Commerce",
    seoDescription:
      "Start selling on Facebook without a website, organize products & stock, plan content, track Meta ads, and launch your own online store whenever ready.",
    bnTag: "গ্রোথ টুলস",
    enTag: "Growth Tools",
    bnTitle: "ব্যবসা বড় করার টুলস",
    enTitle: "Commerce Growth Tools",
    bnSubtitle: "পণ্য ও স্টক, কনটেন্ট প্ল্যানিং, মেটা অ্যাড ট্র্যাকিং এবং নিজের ওয়েবসাইট।",
    enSubtitle:
      "Products & inventory, content planning, Meta ads tracking, and your own online storefront.",
  },
];

export interface ResourceGuideMeta {
  slug: string;
  icon: ResourceIconKey;
  seoTitle: string;
  seoDescription: string;
  bnTitle: string;
  enTitle: string;
  bnDesc: string;
  enDesc: string;
  bnSteps: string[];
  enSteps: string[];
  /** YouTube/Vimeo embed URL once the tutorial video is ready. */
  videoUrl?: string;
}

export const RESOURCE_GUIDES: ResourceGuideMeta[] = [
  {
    slug: "getting-started",
    icon: "rocket",
    seoTitle: "Getting Started Guide — Open Commerce Help Center",
    seoDescription:
      "Create your Open Commerce workspace, connect your Facebook Page, add your first products, and take your first chat order in minutes.",
    bnTitle: "শুরু করার গাইড",
    enTitle: "Getting Started",
    bnDesc: "অ্যাকাউন্ট তৈরি, প্রথম পেজ যুক্ত ও প্রথম অর্ডার নেওয়ার ধাপ।",
    enDesc: "Create your workspace, connect your first page, and take your first order.",
    bnSteps: [
      "আপনার ব্যবসার নাম ও মোবাইল নম্বর দিয়ে ওপেন কমার্স অ্যাকাউন্ট চালু করুন।",
      "এক ক্লিকে আপনার বর্তমান ফেসবুক পেজ কানেক্ট করুন—নতুন পেজ খোলার দরকার নেই।",
      "আপনার সবচেয়ে বেশি বিক্রি হওয়া ৫–১০টি পণ্য, দাম ও স্টক যোগ করুন।",
      "ইনবক্সে আসা প্রথম মেসেজ থেকেই অর্ডার তৈরি করে কুরিয়ারে পাঠান।",
    ],
    enSteps: [
      "Create your Open Commerce workspace with your shop name and contact details.",
      "Connect your existing Facebook Page in one click—no need to start over.",
      "Add your top 5–10 products with pricing, variants, and current stock counts.",
      "Turn your very next Messenger inquiry into a confirmed order and courier booking.",
    ],
  },
  {
    slug: "inbox-setup",
    icon: "messages",
    seoTitle: "Unified Inbox Setup Guide — Open Commerce Help Center",
    seoDescription:
      "Learn how to unify Facebook Messenger messages and post comments, apply follow-up labels, and send product cards from chat.",
    bnTitle: "ইনবক্স সেটআপ",
    enTitle: "Inbox Setup",
    bnDesc: "ফেসবুক মেসেজ ও কমেন্ট এক ইনবক্সে গুছিয়ে নেওয়ার নিয়ম।",
    enDesc: "Bring Facebook messages and post comments together in one clean inbox.",
    bnSteps: [
      "মেসেঞ্জার এবং ফেসবুক পোস্ট কমেন্ট পারমিশন চালু করুন।",
      "‘ফলোআপ বাকি’, ‘আগ্রহী ক্রেতা’ এবং ‘অর্ডার কনফার্মড’—এই লেবেলগুলো সাজিয়ে নিন।",
      "ইনবক্সের ডান পাশে থাকা প্রোডাক্ট ক্যাটালগ থেকে এক ক্লিকে প্রোডাক্ট কার্ড পাঠানো পরীক্ষা করুন।",
    ],
    enSteps: [
      "Enable Messenger and Facebook post comment permissions for your connected page.",
      "Configure clear status labels such as Follow-up Due, Warm Lead, and Confirmed.",
      "Test sending live product cards directly from the catalog sidebar beside any chat.",
    ],
  },
  {
    slug: "products-stock",
    icon: "package",
    seoTitle: "Products & Stock Management Guide — Open Commerce",
    seoDescription:
      "Organize product prices, sizes, color variants, and real-time stock counts without needing a website.",
    bnTitle: "পণ্য ও স্টক",
    enTitle: "Products & Stock",
    bnDesc: "পণ্যের দাম, সাইজ, রঙ ও স্টক আপডেট রাখার পদ্ধতি।",
    enDesc: "Organize prices, sizes, color variants, and live inventory counts.",
    bnSteps: [
      "প্রতিটি পণ্যের নাম, ছবি, মূল্য এবং সাইজ/রঙের ভ্যারিয়েন্ট যোগ করুন।",
      "স্টক সংখ্যা সেট করুন যাতে অর্ডার কনফার্ম হলেই স্টক স্বয়ংক্রিয়ভাবে আপডেট হয়।",
      "স্টক কম থাকলে রিমাইন্ডার দেখে আগে থেকেই রিস্টক পরিকল্পনা করুন।",
    ],
    enSteps: [
      "Add each product with photos, base price, and size or color variants.",
      "Enter available quantities so stock deducts automatically when orders confirm.",
      "Review low-stock alerts to restock bestsellers before running out.",
    ],
  },
  {
    slug: "order-management",
    icon: "bag",
    seoTitle: "Order Management & Label Printing — Open Commerce",
    seoDescription:
      "Create orders directly from chat, confirm with customers, manage pending/shipped queues, and print invoices in one click.",
    bnTitle: "অর্ডার ম্যানেজমেন্ট",
    enTitle: "Order Management",
    bnDesc: "চ্যাট থেকে অর্ডার তৈরি, কনফার্মেশন ও ইনভয়েস প্রিন্ট।",
    enDesc: "Create orders from chat, confirm with buyers, and print invoices in one click.",
    bnSteps: [
      "চ্যাটের ভেতর থেকেই কাস্টমারের ঠিকানা ও ফোন নম্বর যাচাই করে অর্ডার তৈরি করুন।",
      "‘কনফার্ম বাকি’, ‘শিপ বাকি’ ও ‘শিপড’ ট্যাব দিয়ে প্রতিদিনের অর্ডার প্রসেস করুন।",
      "এক ক্লিকে বাল্ক ইনভয়েস ও শিপিং লেবেল প্রিন্ট করুন।",
    ],
    enSteps: [
      "Create orders straight inside chat with verified customer phone and address.",
      "Process daily queues cleanly across To Confirm, To Ship, and Shipped tabs.",
      "Print single or bulk invoices and courier labels in one click.",
    ],
  },
  {
    slug: "courier-returns",
    icon: "truck",
    seoTitle: "Courier Integration & Returns Guide — Open Commerce",
    seoDescription:
      "Connect local couriers like Steadfast, automate parcel booking without retyping, and track returns alongside customer chats.",
    bnTitle: "কুরিয়ার ও রিটার্ন",
    enTitle: "Courier & Returns",
    bnDesc: "কুরিয়ার সংযোগ, ট্র্যাকিং এবং রিটার্ন-অভিযোগ ব্যবস্থাপনা।",
    enDesc: "Connect couriers, track parcels, and handle exchanges or complaints smoothly.",
    bnSteps: [
      "সেটিংস থেকে আপনার সমর্থিত কুরিয়ার অ্যাকাউন্ট (যেমন Steadfast) যুক্ত করুন।",
      "কনফার্মড অর্ডারগুলো আলাদা করে না লিখেই সরাসরি কুরিয়ারে বুক করুন।",
      "রিটার্ন বা এক্সচেঞ্জ এলে মূল অর্ডার ও চ্যাট টাইমলাইন দেখে দ্রুত সমাধান করুন।",
    ],
    enSteps: [
      "Connect your supported courier partner account (such as Steadfast) in Settings.",
      "Send confirmed orders to courier without retyping customer details.",
      "Handle exchanges or returns with full chat and delivery history linked on one screen.",
    ],
  },
  {
    slug: "ai-setup",
    icon: "bot",
    seoTitle: "AI Assistant & Handover Setup — Open Commerce",
    seoDescription:
      "Train your shop's AI assistant with your catalog, delivery charges, and tone—and switch seamlessly to human replies anytime.",
    bnTitle: "এআই সেটআপ",
    enTitle: "AI Setup",
    bnDesc: "আপনার ব্যবসার তথ্য দিয়ে এআই নির্দেশনা ও হ্যান্ডওভার।",
    enDesc: "Configure AI replies with your shop rules and one-click human handover.",
    bnSteps: [
      "আপনার ডেলিভারি চার্জ, ডেলিভারির সময় এবং রিটার্ন নীতিমালা এআই নির্দেশনায় যোগ করুন।",
      "কোন ধরনের প্রশ্নে এআই উত্তর দেবে আর কখন আপনাকে নোটিফিকেশন দেবে তা নির্ধারণ করুন।",
      "যেকোনো চ্যাটে এক ক্লিকে ‘নিজে দায়িত্ব নিন’ ব্যবহার করে সরাসরি কথা বলুন।",
    ],
    enSteps: [
      "Add your delivery fees, timelines, and exchange policy to your AI instructions.",
      "Choose which routine inquiries AI handles and when it should alert your team.",
      "Click Take Over Chat anytime to reply personally while pausing AI on that thread.",
    ],
  },
  {
    slug: "online-storefront",
    icon: "store",
    seoTitle: "Launch Your Own Online Storefront — Open Commerce",
    seoDescription:
      "Turn your existing Open Commerce product catalog into a fast online store when you're ready to expand beyond Facebook.",
    bnTitle: "ওয়েবসাইট তৈরি",
    enTitle: "Online Storefront",
    bnDesc: "প্রয়োজন হলে নিজের অনলাইন স্টোর ও টেমপ্লেট সাজানো।",
    enDesc: "Launch your own website when you're ready using the same catalog.",
    bnSteps: [
      "আপনার বিদ্যমান পণ্যের তালিকা থেকেই স্টোরফ্রন্ট সক্রিয় করুন।",
      "আপনার লোগো, ব্র্যান্ডের রঙ এবং কাস্টম ডোমেইন যুক্ত করুন।",
      "ওয়েবসাইটের সব অর্ডার আপনার মেসেঞ্জার অর্ডারের সাথেই একই ড্যাশবোর্ডে সামলান।",
    ],
    enSteps: [
      "Activate your storefront directly from your existing Open Commerce product catalog.",
      "Customize your logo, brand colors, and custom domain.",
      "Manage website orders alongside Messenger orders in the exact same Orders list.",
    ],
  },
  {
    slug: "billing-plans",
    icon: "card",
    seoTitle: "Billing, Plans & Subscription Guide — Open Commerce",
    seoDescription:
      "Understand Starter, Growth, and Business plans, transparent billing, and upgrading as your order volume grows.",
    bnTitle: "বিলিং ও সাবস্ক্রিপশন",
    enTitle: "Billing & Plans",
    bnDesc: "প্ল্যান পরিবর্তন, বিলিং তথ্য ও অ্যাকাউন্ট পরিচালনা।",
    enDesc: "Manage subscriptions, plan upgrades, and account settings.",
    bnSteps: [
      "আপনার মাসিক অর্ডার ও টিমের আকার অনুযায়ী স্টার্টার, গ্রোথ বা বিজনেস প্ল্যান বেছে নিন।",
      "যেকোনো সময় ডেটা না হারিয়েই বড় প্ল্যানে আপগ্রেড করুন।",
      "বিলিং হিস্ট্রি ও ইনভয়েস আপনার ড্যাশবোর্ড থেকেই ডাউনলোড করুন।",
    ],
    enSteps: [
      "Pick Starter, Growth, or Business based on your monthly order volume and team size.",
      "Upgrade seamlessly anytime as your shop grows—without losing chat or order history.",
      "Download monthly invoices and review subscription details inside your workspace.",
    ],
  },
];

export function getSolutionBySlug(slug: string): SolutionMeta | undefined {
  return SOLUTIONS_LIST.find((s) => s.slug === slug);
}

export function getGuideBySlug(slug: string): ResourceGuideMeta | undefined {
  return RESOURCE_GUIDES.find((g) => g.slug === slug);
}

export function getOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Open Commerce",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: SITE_URL,
    description:
      "All-in-one social commerce & e-commerce management SaaS for Bangladesh: unified Facebook Messenger inbox, chat-to-order management, courier booking, and human-in-the-loop AI.",
    inLanguage: ["bn-BD", "en"],
    areaServed: "BD",
  };
}

export function getFaqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function getBreadcrumbJsonLd(
  crumbs: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: `${SITE_URL}${crumb.path}`,
    })),
  };
}

export function pickText(lang: Lang, bn: string, en: string) {
  return lang === "bn" ? bn : en;
}

