import type { FeatureSlug } from "@/data/features";

/* ========================================================================= */
/* Solutions — packaged offers built on the same Open Commerce platform.     */
/* Features explain the SaaS; Solutions sell a focused slice of it, often    */
/* bundled with hardware, setup or a storefront.                             */
/* ========================================================================= */

export type SolutionSlug =
  | "packing-slip-printing"
  | "meta-ads-setup"
  | "ecommerce-website"
  | "custom-ecommerce"
  | "inventory-management"
  | "pos-outlet-sync";

export type SolutionIcon = "printer" | "target" | "globe" | "wrench" | "boxes" | "pos";

/** available: buy today · on-request: scoped per client · soon: on the roadmap */
export type SolutionStatus = "available" | "on-request" | "soon";

export interface SolutionCopy {
  name: string;
  /** One short pain this solves. */
  problem: string;
  promise: string;
  /** Who it's for. */
  forWho: string;
  /** What's in the package. */
  includes: string[];
}

export interface Solution {
  slug: SolutionSlug;
  icon: SolutionIcon;
  status: SolutionStatus;
  /** Platform features this solution is built on — links to /features/[slug]. */
  builtOn: FeatureSlug[];
  seoTitle: string;
  seoDescription: string;
  bn: SolutionCopy;
  en: SolutionCopy;
}

export const SOLUTIONS: Solution[] = [
  {
    slug: "packing-slip-printing",
    icon: "printer",
    status: "available",
    builtOn: ["one-click-printing", "courier-tracking", "chat-to-order"],
    seoTitle: "One-Click Packing Slip Printing with Printer Included — Open Commerce",
    seoDescription:
      "A complete printing package for busy shops in Bangladesh: printer, setup, and one-click labels and packing slips straight from your orders.",
    bn: {
      name: "এক ক্লিকে প্যাকিং স্লিপ প্রিন্টিং",
      problem: "প্রতিদিন শত পার্সেলের লেবেল হাতে লেখা",
      promise: "প্রিন্টারসহ পুরো সেটআপ — অর্ডার থেকে লেবেল আর প্যাকিং স্লিপ এক ক্লিকে।",
      forWho: "যাদের প্রতিদিন অনেক পার্সেল যায়",
      includes: [
        "প্রিন্টার, আমাদের পক্ষ থেকে",
        "প্রিন্টার সেটআপ করে দেওয়া",
        "অর্ডার থেকে লেবেল ও প্যাকিং স্লিপ এক ক্লিকে",
        "কুরিয়ার বুকিংয়ের সাথে সরাসরি যুক্ত",
      ],
    },
    en: {
      name: "One-Click Packing Slip Printing",
      problem: "Hand-writing labels for hundreds of parcels a day",
      promise: "The full setup, printer included — labels and packing slips from your orders in one click.",
      forWho: "Shops shipping lots of parcels every day",
      includes: [
        "A printer, provided by us",
        "Printer set up for you",
        "Labels and packing slips from orders in one click",
        "Connected directly to courier booking",
      ],
    },
  },
  {
    slug: "meta-ads-setup",
    icon: "target",
    status: "available",
    builtOn: ["meta-ads", "storefront", "products-stock"],
    seoTitle: "Advanced Meta Ads Setup: Pixel, Conversions API & Storefront — Open Commerce",
    seoDescription:
      "Meta Pixel and Conversions API (CAPI) set up correctly, with a tracking-ready storefront, so Meta learns from real orders.",
    bn: {
      name: "অ্যাডভান্সড মেটা অ্যাড সেটআপ",
      problem: "বিজ্ঞাপনে টাকা যায়, কিন্তু ট্র্যাকিং ভুল",
      promise: "পিক্সেল, কনভার্সন API (CAPI) আর স্টোরফ্রন্ট — একবারে, সঠিকভাবে সেটআপ।",
      forWho: "যারা নিয়মিত মেটা বিজ্ঞাপন চালান",
      includes: [
        "মেটা পিক্সেল সেটআপ",
        "কনভার্সন API — সার্ভার-সাইড ট্র্যাকিং",
        "ট্র্যাকিং-রেডি স্টোরফ্রন্ট",
        "আসল অর্ডার মেটাকে রিপোর্ট",
      ],
    },
    en: {
      name: "Advanced Meta Ads Setup",
      problem: "Money goes into ads, but tracking is wrong",
      promise: "Pixel, Conversions API (CAPI) and a storefront — set up once, set up right.",
      forWho: "Sellers who run Meta ads regularly",
      includes: [
        "Meta Pixel setup",
        "Conversions API — server-side tracking",
        "A tracking-ready storefront",
        "Real orders reported back to Meta",
      ],
    },
  },
  {
    slug: "ecommerce-website",
    icon: "globe",
    status: "available",
    builtOn: ["storefront", "products-stock", "courier-tracking"],
    seoTitle: "Ready E-commerce Website for Bangladeshi Brands — Open Commerce",
    seoDescription:
      "A ready e-commerce website on the Open Commerce backend: 6 templates, a simple CMS, products, stock, orders and courier built in.",
    bn: {
      name: "ই-কমার্স ওয়েবসাইট",
      problem: "শুধু একটা ওয়েবসাইট দরকার — পুরো সফটওয়্যার না",
      promise: "ওপেন কমার্সের ব্যাকএন্ডে তৈরি রেডি ওয়েবসাইট — পণ্য, অর্ডার আর কুরিয়ার সবসহ।",
      forWho: "যারা শুধু নিজের ওয়েবসাইট চান",
      includes: [
        "৬টি টেমপ্লেট, সহজ CMS",
        "পণ্য, স্টক ও অর্ডার ব্যবস্থাপনা",
        "কুরিয়ার বুকিং ও প্রিন্টিং",
        "পরে চাইলে পুরো ওপেন কমার্সে আপগ্রেড",
      ],
    },
    en: {
      name: "E-commerce Website",
      problem: "You just need a website — not a whole software suite",
      promise: "A ready website on the Open Commerce backend — products, orders and courier included.",
      forWho: "Businesses that only want their own website",
      includes: [
        "6 templates and a simple CMS",
        "Product, stock and order management",
        "Courier booking and printing",
        "Upgrade to full Open Commerce anytime",
      ],
    },
  },
  {
    slug: "custom-ecommerce",
    icon: "wrench",
    status: "on-request",
    builtOn: ["storefront", "unified-inbox", "courier-tracking"],
    seoTitle: "Custom E-commerce System Development in Bangladesh — Open Commerce",
    seoDescription:
      "A custom e-commerce system built for your business on the proven Open Commerce platform — your design, your features, our backend.",
    bn: {
      name: "কাস্টম ই-কমার্স সিস্টেম",
      problem: "রেডিমেড সিস্টেম আপনার ব্যবসার সাথে মেলে না",
      promise: "আপনার ব্যবসার মাপে বানানো ই-কমার্স — ওপেন কমার্সের পরীক্ষিত প্ল্যাটফর্মের ওপর।",
      forWho: "বড় ব্র্যান্ড ও বিশেষ চাহিদার ব্যবসা",
      includes: [
        "আপনার মতো করে ডিজাইন",
        "বিশেষ ফিচার ও ইন্টিগ্রেশন",
        "ইনবক্স, অর্ডার আর কুরিয়ার আগে থেকেই তৈরি",
        "সেটআপ থেকে লঞ্চ — আমাদের টিম পাশে",
      ],
    },
    en: {
      name: "Custom E-commerce Build",
      problem: "Off-the-shelf systems don't fit your business",
      promise: "E-commerce built to fit your business — on the proven Open Commerce platform.",
      forWho: "Larger brands and businesses with special needs",
      includes: [
        "Designed your way",
        "Custom features and integrations",
        "Inbox, orders and courier already built",
        "Our team with you from setup to launch",
      ],
    },
  },
  {
    slug: "inventory-management",
    icon: "boxes",
    status: "available",
    builtOn: ["products-stock", "chat-to-order", "returns"],
    seoTitle: "Inventory Management System for Bangladeshi Businesses — Open Commerce",
    seoDescription:
      "Products, variants and stock managed like a big e-commerce company — stock updates automatically with every order and return.",
    bn: {
      name: "ইনভেন্টরি ম্যানেজমেন্ট সিস্টেম",
      problem: "স্টকে কত আছে, কেউ নিশ্চিত না",
      promise: "পণ্য, সাইজ-রঙ আর স্টকের হিসাব — বড় ই-কমার্সের মতো, ওয়েবসাইট ছাড়াই।",
      forWho: "যাদের মূল ঝামেলা স্টক আর পণ্যের হিসাব",
      includes: [
        "পণ্য ও ভ্যারিয়েন্ট এক তালিকায়",
        "অর্ডার ও রিটার্নের সাথে স্টক নিজে থেকে আপডেট",
        "স্টক কমার আগেই সতর্কতা",
        "শীঘ্রই: বারকোড স্ক্যান",
      ],
    },
    en: {
      name: "Inventory Management System",
      problem: "No one is sure how much stock is left",
      promise: "Products, sizes, colours and stock — managed like a big e-commerce company, no website needed.",
      forWho: "Businesses whose main headache is stock",
      includes: [
        "Products and variants in one list",
        "Stock updates automatically with orders and returns",
        "Alerts before stock runs low",
        "Coming soon: barcode scanning",
      ],
    },
  },
  {
    slug: "pos-outlet-sync",
    icon: "pos",
    status: "soon",
    builtOn: ["products-stock", "customer-groups"],
    seoTitle: "POS & Physical Outlet Sync for Online + Offline Shops — Open Commerce",
    seoDescription:
      "A point-of-sale system that keeps your physical outlet and online shop in sync — one stock, one customer list, one set of numbers.",
    bn: {
      name: "POS ও আউটলেট সিঙ্ক",
      problem: "দোকান আর অনলাইনের হিসাব আলাদা",
      promise: "দোকান আর অনলাইনের বিক্রি, স্টক ও কাস্টমার — এক সিস্টেমে।",
      forWho: "যাদের অনলাইনের পাশাপাশি দোকান আছে",
      includes: [
        "দোকানের জন্য POS",
        "দোকান ও অনলাইনের স্টক একসাথে",
        "সব বিক্রির হিসাব এক জায়গায়",
        "ওপেন কমার্স ব্যবহারকারীরা সরাসরি পাবেন",
      ],
    },
    en: {
      name: "POS & Outlet Sync",
      problem: "Shop and online numbers live apart",
      promise: "In-store and online sales, stock and customers — in one system.",
      forWho: "Businesses with a physical shop as well as online",
      includes: [
        "A POS for your shop counter",
        "One stock for shop and online",
        "Every sale counted in one place",
        "Included for Open Commerce users",
      ],
    },
  },
];

export function getSolutionBySlug(slug: string): Solution | undefined {
  return SOLUTIONS.find((s) => s.slug === slug);
}
