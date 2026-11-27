import type { Lang } from "@/data/content";

/* ========================================================================= */
/* 5 levels of growth — mirrors the 5 main tabs of the Open Commerce app.    */
/* Single source for the home page level headers, the Features menu & pages. */
/* ========================================================================= */

export type LevelNumber = 1 | 2 | 3 | 4 | 5;

export interface LevelCopy {
  stage: string;
  problem: string;
  solutionTop: string;
  solutionBottom: string;
  /** Optional fuller paragraph shown under the headline instead of the short problem line. */
  description?: string;
}

export const LEVELS: Record<Lang, Record<LevelNumber, LevelCopy>> = {
  bn: {
    1: {
      stage: "সব একজায়গায়",
      problem: "মেসেজ, অর্ডার, কুরিয়ার — সব আলাদা জায়গায়",
      solutionTop: "চ্যাট, অর্ডার আর কুরিয়ার",
      solutionBottom: "একই স্ক্রিনে।",
      description:
        "অর্ডার খাতায়, ঠিকানা মেসেঞ্জারে, ডেলিভারির খবর কুরিয়ারে। সবকিছু আলাদা করে খোঁজার দিন শেষ। এখন কাস্টমারের মেসেজ থেকে অর্ডার, ডেলিভারি আর ফলোআপ—সব সামলান এক জায়গা থেকেই।",
    },
    2: {
      stage: "পরিশ্রম কমায়",
      problem: "প্রতিটি পার্সেল হাতে হাতে বুক করা",
      solutionTop: "অর্ডার নেওয়া শেষ?",
      solutionBottom: "বাকি কাজ এক ক্লিকেই।",
      description:
        "প্রতিটি অর্ডার আলাদা করে কুরিয়ারে বুক করা, প্যাকিং লিস্ট বানানো, ঠিকানা লেখা আর ট্র্যাকিং লিংক পাঠানো—কত কাজ! এখন শুধু অর্ডার কনফার্ম করুন, বাকি কাজ ওপেন কমার্স গুছিয়ে দেবে।",
    },
    3: {
      stage: "বিক্রির সুযোগ বাড়ায়",
      problem: "রাতের মেসেজ আর কমেন্ট উত্তর ছাড়াই হারায়",
      solutionTop: "আপনার প্রতিটি কমেন্ট ও মেসেজেই",
      solutionBottom: "আছে বিক্রির সম্ভাবনা।",
      description:
        "সব কমেন্টের উত্তর দেওয়া, আগ্রহী কাস্টমারের খোঁজ রাখা, পুরোনো অনুরোধ মনে রাখা আর সময়মতো ফলোআপ করা—সবকিছুর জন্য হয়তো আপনার সময় হয় না। এআইকে দিন সেই দায়িত্ব। কাজে লাগান আরও বেশি বিক্রির সুযোগ, বিজ্ঞাপনে খরচ না বাড়িয়েই।",
    },
    4: {
      stage: "ব্যবসার পরিধি বাড়ায়",
      problem: "শুধু একটা ফেসবুক পেজের ওপর ভরসা",
      solutionTop: "ফেসবুকে ব্যবসা করছেন।",
      solutionBottom: "এবার মার্কেটিং হোক আরও অ্যাডভান্সড।",
      description:
        "বিজ্ঞাপনে টাকা খরচ করছেন, কিন্তু কোন বিজ্ঞাপন থেকে কত বিক্রি হচ্ছে, তার সঠিক হিসাব পাচ্ছেন না। নিয়মিত কনটেন্ট দেওয়ারও সময় হচ্ছে না। এবার নিজের ওয়েবসাইট, অ্যাডভান্সড বিজ্ঞাপন ট্র্যাকিং আর এআইয়ের সাহায্যে পরিকল্পিত মার্কেটিংয়ের সুবিধা নিন, সব এক প্ল্যাটফর্ম থেকেই।",
    },
    5: {
      stage: "আরও স্বাধীনতা দেয়",
      problem: "বিক্রি বাড়লে কাজের চাপও বাড়ে",
      solutionTop: "ব্যবসা চলুক নিজের গতিতে,",
      solutionBottom: "আপনি ভাবুন আরও বড় কিছু।",
      description:
        "ব্যবসা বড় হলে মেসেজ বাড়ে, অর্ডার বাড়ে, সাথে বাড়ে কাজের চাপ। কমেন্টের উত্তর, অর্ডার নেওয়া, ইনভয়েস পাঠানো আর কুরিয়ারে তোলা—সব নিজে করতে গেলে বড় কিছু ভাবার সময় থাকে না। এখন আপনার দোকানের তথ্যে শেখানো এআই সামলাবে প্রতিদিনের কাজ, আর দরকার হলে এক ক্লিকেই নিয়ন্ত্রণ নিন নিজের হাতে।",
    },
  },
  en: {
    1: {
      stage: "Brings it all together",
      problem: "Chats, orders and courier live in different places",
      solutionTop: "Chat, order and courier",
      solutionBottom: "on one screen.",
      description:
        "Orders in a notebook, addresses in Messenger, delivery updates with the courier. No more hunting for each one. Now handle everything — from a customer's message to the order, delivery and follow-up — in one place.",
    },
    2: {
      stage: "Cuts the effort",
      problem: "Booking every parcel by hand",
      solutionTop: "Orders taken?",
      solutionBottom: "Finish the rest in one click.",
      description:
        "Booking each order with the courier, making packing lists, writing addresses, sending tracking links — so much work! Now just confirm the order, and Open Commerce takes care of the rest.",
    },
    3: {
      stage: "Opens more sales chances",
      problem: "Late-night chats and comments go unanswered",
      solutionTop: "Every comment and message",
      solutionBottom: "holds a chance to sell.",
      description:
        "Replying to every comment, keeping track of interested buyers, remembering old requests, following up on time — there may not be time for it all. Hand that job to AI, and turn more of those chances into sales without spending more on ads.",
    },
    4: {
      stage: "Expands your reach",
      problem: "Depending on a single Facebook page",
      solutionTop: "You're selling on Facebook.",
      solutionBottom: "Now make your marketing advanced.",
      description:
        "You're spending on ads, but you can't see exactly how many sales each ad brings. There's no time to post content regularly either. Now get your own website, advanced ad tracking and AI-planned marketing — all from one platform.",
    },
    5: {
      stage: "Gives you freedom",
      problem: "More sales means more work",
      solutionTop: "Let the business run itself,",
      solutionBottom: "while you think bigger.",
      description:
        "As a business grows, so do the messages, the orders and the workload. Replying to comments, taking orders, sending invoices, booking couriers — doing it all yourself leaves no time to think bigger. Now AI trained on your shop handles the daily work, and you can take control in one click whenever you need.",
    },
  },
};

export const LEVEL_DIGITS: Record<Lang, readonly string[]> = {
  bn: ["০১", "০২", "০৩", "০৪", "০৫"],
  en: ["01", "02", "03", "04", "05"],
};

/* ========================================================================= */
/* Features — each page tells one real story: the pain → how we got here →   */
/* what Open Commerce does about it.                                         */
/* ========================================================================= */

export type FeatureSlug =
  | "unified-inbox"
  | "chat-to-order"
  | "products-stock"
  | "courier-tracking"
  | "one-click-printing"
  | "returns"
  | "customer-groups"
  | "follow-ups-offers"
  | "storefront"
  | "meta-ads"
  | "content-planner"
  | "ai-agent";

export type FeatureIcon =
  | "inbox"
  | "bag"
  | "package"
  | "truck"
  | "printer"
  | "returns"
  | "users"
  | "megaphone"
  | "store"
  | "chart"
  | "calendar"
  | "bot";

export interface FeatureStep {
  /** Where this step happens today — a notebook, Messenger, a courier portal… */
  where: string;
  text: string;
}

export interface FeatureCopy {
  name: string;
  /** One-line promise shown under the title. */
  promise: string;
  /** The pain in a merchant's own words. */
  quote: string;
  /** How it's done today. */
  before: FeatureStep[];
  /** How we came up with it. */
  story: string;
  /** How Open Commerce does it. */
  after: string[];
  /** The at-a-glance difference. */
  result: { before: string; after: string };
  /** Optional roadmap note. */
  soon?: string;
}

export interface Feature {
  slug: FeatureSlug;
  level: LevelNumber;
  icon: FeatureIcon;
  seoTitle: string;
  seoDescription: string;
  /** YouTube/Vimeo embed URL once the feature video is ready. */
  videoUrl?: string;
  bn: FeatureCopy;
  en: FeatureCopy;
}

export const FEATURES: Feature[] = [
  /* ---------------------------- Level 1 ---------------------------- */
  {
    slug: "unified-inbox",
    level: 1,
    icon: "inbox",
    seoTitle: "Unified Inbox for Facebook, Instagram & WhatsApp Sellers — Open Commerce",
    seoDescription:
      "Every message from Facebook, Instagram, WhatsApp and your website in one inbox, sorted with labels and customer timelines. Built for Bangladesh's social-commerce sellers.",
    bn: {
      name: "ইউনিফায়েড ইনবক্স",
      promise: "ফেসবুক, ইনস্টাগ্রাম, হোয়াটসঅ্যাপ আর ওয়েবসাইটের সব মেসেজ এক ইনবক্সে।",
      quote: "“দেখে পরে জানাচ্ছি” বলি — তারপর আর জানানোই হয় না।",
      before: [
        { where: "মেসেঞ্জার", text: "কাস্টমার প্রশ্ন করলেন, ‘পরে জানাবো’ বললাম" },
        { where: "হোয়াটসঅ্যাপ", text: "আরেকজনের রিকোয়েস্ট অন্য অ্যাপে চাপা পড়ল" },
        { where: "ইনস্টাগ্রাম", text: "পরে খুঁজতে গিয়ে আর পাওয়াই গেল না" },
      ],
      story:
        "দিনে শত শত মেসেজ আসত, আর চারটা অ্যাপে ঘুরে ঘুরে উত্তর দিতে গিয়ে আগ্রহী কাস্টমার হারাতাম। তাই সব চ্যাট এক জায়গায় আনলাম, আর যেগুলোর উত্তর বাকি সেগুলো আলাদা করে চোখের সামনে রাখলাম।",
      after: [
        "সব চ্যানেলের মেসেজ এক তালিকায়",
        "উত্তর বাকি, ফলোআপ, ইস্যু — লেবেলে সাজানো",
        "প্রতিটি কাস্টমারের পুরো টাইমলাইন এক ক্লিকে",
      ],
      result: { before: "৪টি অ্যাপ", after: "১টি ইনবক্স" },
    },
    en: {
      name: "Unified Inbox",
      promise: "Every message from Facebook, Instagram, WhatsApp and your website in one inbox.",
      quote: "We say “let me check and get back to you” — and then we never do.",
      before: [
        { where: "Messenger", text: "A buyer asks; we promise to reply later" },
        { where: "WhatsApp", text: "Another request gets buried in a different app" },
        { where: "Instagram", text: "Later, we can't even find it" },
      ],
      story:
        "Hundreds of messages a day, four apps to jump between — and interested buyers slipping away. So we brought every chat into one place and kept the unanswered ones right in front of you.",
      after: [
        "Every channel in one list",
        "Sorted by labels: unanswered, follow-up, issue",
        "Each customer's full timeline in one click",
      ],
      result: { before: "4 apps", after: "1 inbox" },
    },
  },
  {
    slug: "chat-to-order",
    level: 1,
    icon: "bag",
    seoTitle: "Chat-to-Order: Product Cards & Billing Inside Messenger — Open Commerce",
    seoDescription:
      "Send product cards, prices and sizes from a side panel beside the chat and bill customers in a few clicks. Every order stays linked to its conversation.",
    bn: {
      name: "চ্যাট থেকে অর্ডার",
      promise: "চ্যাটের পাশেই পণ্য কার্ড পাঠান, কয়েক ক্লিকে বিল করুন।",
      quote: "দাম, সাইজ, কাপড় — একই প্রশ্নের উত্তর দিনে পঞ্চাশবার খুঁজে খুঁজে দিই।",
      before: [
        { where: "ফোন গ্যালারি", text: "পণ্যের ছবি খুঁজে খুঁজে পাঠানো" },
        { where: "খাতা", text: "দাম আর স্টক হাতে মিলিয়ে দেখা" },
        { where: "মেসেঞ্জার", text: "ঠিকানা-ফোন টাইপ করে অর্ডার লিখে রাখা" },
      ],
      story:
        "মেটার সাধারণ ইনবক্সে পণ্য বেছে অর্ডার নেওয়া ঝামেলার। তাই ইনবক্সের পাশেই পণ্যের তালিকা বসালাম — খুঁজুন, কার্ড পাঠান, বিল করুন। প্রতিটি অর্ডার সেই চ্যাটের সাথেই জোড়া থাকে, তাই পরে আগে-পিছে যাওয়া সহজ।",
      after: [
        "সাইড প্যানেল থেকে পণ্য খুঁজে কার্ড পাঠান",
        "দাম, সাইজ, ডেলিভারি চার্জসহ বিল কয়েক ক্লিকে",
        "অর্ডার চ্যাটের সাথে যুক্ত — পরে খুঁজতে হয় না",
      ],
      result: { before: "৩টি জায়গা", after: "১টি চ্যাট" },
    },
    en: {
      name: "Chat-to-Order",
      promise: "Send product cards and bill the customer — right beside the chat.",
      quote: "Price, size, fabric — we look up the same answers fifty times a day.",
      before: [
        { where: "Phone gallery", text: "Digging up product photos" },
        { where: "Notebook", text: "Checking price and stock by hand" },
        { where: "Messenger", text: "Typing out address and phone to note the order" },
      ],
      story:
        "Picking products and taking orders in Meta's inbox is clumsy. So we put the catalog right next to the chat — search, send a card, bill. Every order stays linked to its conversation, so going back and forth is easy.",
      after: [
        "Find products in the side panel and send a card",
        "Bill with price, size and delivery charge in a few clicks",
        "The order stays linked to the chat — nothing to dig up later",
      ],
      result: { before: "3 places", after: "1 chat" },
    },
  },
  {
    slug: "products-stock",
    level: 1,
    icon: "package",
    seoTitle: "Product & Stock Management Without a Website — Open Commerce",
    seoDescription:
      "Enterprise-grade product, variant and stock management for Facebook sellers — no storefront needed. Stock updates automatically as orders are confirmed.",
    bn: {
      name: "পণ্য ও স্টক",
      promise: "ওয়েবসাইট ছাড়াই বড় ই-কমার্সের মতো পণ্য ও স্টক ব্যবস্থাপনা।",
      quote: "কোন সাইজ কয়টা আছে জানতে গোডাউনে ফোন দিতে হয়।",
      before: [
        { where: "খাতা", text: "স্টকের হিসাব হাতে লেখা" },
        { where: "এক্সেল", text: "দাম আর সাইজ-রঙ আলাদা শিটে" },
        { where: "ফোন", text: "স্টক শেষ — অথচ অর্ডার নিয়ে ফেলেছি" },
      ],
      story:
        "ভালো পণ্য ব্যবস্থাপনা পেতে আগে ওয়েবসাইট কিনতে হতো। আমরা চেয়েছি ফেসবুকে ব্যবসা করা উদ্যোক্তাও শুরু থেকেই সেটা পাক — কম খরচে, কোনো স্টোরফ্রন্ট ছাড়াই।",
      after: [
        "পণ্য, ছবি, দাম, সাইজ-রঙ এক জায়গায়",
        "অর্ডার কনফার্ম হলেই স্টক নিজে থেকে কমে",
        "স্টক কমে এলে আগেই জানিয়ে দেয়",
      ],
      result: { before: "খাতা + এক্সেল", after: "১টি তালিকা" },
      soon: "শীঘ্রই: বারকোড স্ক্যান করে পণ্য যোগ",
    },
    en: {
      name: "Products & Stock",
      promise: "Product and stock management like a big e-commerce site — no website needed.",
      quote: "To know how many of a size are left, we have to call the warehouse.",
      before: [
        { where: "Notebook", text: "Stock counted by hand" },
        { where: "Excel", text: "Prices, sizes and colours in separate sheets" },
        { where: "Phone", text: "Sold out — after we already took the order" },
      ],
      story:
        "Proper product management used to mean buying a website first. We wanted Facebook sellers to have it from day one — affordably, with no storefront.",
      after: [
        "Products, photos, prices, sizes and colours in one place",
        "Stock drops automatically when an order is confirmed",
        "Low-stock alerts before you run out",
      ],
      result: { before: "Notebook + Excel", after: "1 catalog" },
      soon: "Coming soon: add products by scanning barcodes",
    },
  },

  /* ---------------------------- Level 2 ---------------------------- */
  {
    slug: "courier-tracking",
    level: 2,
    icon: "truck",
    seoTitle: "Steadfast Courier Booking & Automatic Tracking Updates — Open Commerce",
    seoDescription:
      "Book confirmed orders with your courier in one click. Tracking links and delivery updates reach customers automatically because every order is linked to its chat.",
    bn: {
      name: "কুরিয়ার ও ট্র্যাকিং",
      promise: "এক ক্লিকে কুরিয়ারে বুকিং — ট্র্যাকিং লিংক কাস্টমারের কাছে নিজে থেকেই।",
      quote:
        "খাতা দেখে চ্যাট খুঁজি, Steadfast-এ এন্ট্রি দিই, তারপর ডেলিভারি হলো কি না একটা একটা করে চেক করি।",
      before: [
        { where: "খাতা", text: "অর্ডারের নাম খাতায় লেখা" },
        { where: "মেসেঞ্জার", text: "নাম ধরে চ্যাট খুঁজে ঠিকানা কপি" },
        { where: "কুরিয়ার পোর্টাল", text: "সব তথ্য আবার এন্ট্রি" },
        { where: "আবার মেসেঞ্জার", text: "দেরি হলে কাস্টমার খুঁজে আপডেট দেওয়া" },
      ],
      story:
        "এই চক্রটা প্রতিদিন চলত — খাতা, চ্যাট, কুরিয়ার পোর্টাল, আবার চ্যাট। আমাদের সিস্টেমে অর্ডার আর কথোপকথন একসাথে জোড়া, তাই কুরিয়ারের প্রতিটি আপডেট সরাসরি সঠিক কাস্টমারের কাছে চলে যায়।",
      after: [
        "কনফার্মড অর্ডার এক ক্লিকে কুরিয়ারে",
        "ট্র্যাকিং লিংক নিজে থেকেই কাস্টমারের ইনবক্সে",
        "কোন পার্সেল কোথায় — এক স্ক্রিনে",
      ],
      result: { before: "৪টি ধাপ", after: "১ ক্লিক" },
    },
    en: {
      name: "Courier & Tracking",
      promise: "Book the courier in one click — tracking links reach customers on their own.",
      quote:
        "We find the chat from the notebook, enter it into Steadfast, then check every delivery one by one.",
      before: [
        { where: "Notebook", text: "Write the customer's name down" },
        { where: "Messenger", text: "Search the chat, copy the address" },
        { where: "Courier portal", text: "Re-enter everything" },
        { where: "Messenger again", text: "When it's late, hunt down the buyer to update them" },
      ],
      story:
        "We ran this loop every day — notebook, chat, courier portal, chat again. In Open Commerce, orders and conversations are linked, so every courier update goes straight to the right customer.",
      after: [
        "Confirmed orders go to the courier in one click",
        "Tracking links land in the customer's inbox automatically",
        "Every parcel's status on one screen",
      ],
      result: { before: "4 steps", after: "1 click" },
    },
  },
  {
    slug: "one-click-printing",
    level: 2,
    icon: "printer",
    seoTitle: "One-Click Invoice, Label & Packing List Printing — Open Commerce",
    seoDescription:
      "Print invoices, courier labels and packing lists for every order at once. Simple printing setup — and printers available on demand.",
    bn: {
      name: "এক ক্লিকে প্রিন্ট",
      promise: "ইনভয়েস, লেবেল আর প্যাকিং লিস্ট — সব একসাথে এক ক্লিকে প্রিন্ট।",
      quote: "প্রতিটা পার্সেলের লেবেল হাতে লিখতে লিখতে রাত হয়ে যায়।",
      before: [
        { where: "কলম", text: "প্রতিটি লেবেল হাতে লেখা" },
        { where: "এক্সেল", text: "প্যাকিং লিস্ট আলাদা বানানো" },
        { where: "প্রিন্টার", text: "একটা একটা করে প্রিন্ট" },
      ],
      story:
        "অর্ডার বাড়লে সবচেয়ে বেশি সময় যায় প্যাকিংয়ে। তাই প্রিন্টিং সেটআপটাই সহজ করে দিলাম — আর যাদের প্রিন্টার নেই, প্রয়োজনে আমরাই প্রিন্টার দিই।",
      after: [
        "সব অর্ডারের লেবেল একসাথে",
        "প্যাকিং লিস্ট নিজে থেকেই তৈরি",
        "প্রিন্টার লাগলে আমাদের কাছ থেকেই",
      ],
      result: { before: "হাতে লেখা", after: "১ ক্লিক" },
    },
    en: {
      name: "One-Click Printing",
      promise: "Invoices, labels and packing lists — print them all in one click.",
      quote: "Hand-writing a label for every parcel keeps us up late into the night.",
      before: [
        { where: "Pen", text: "Every label written by hand" },
        { where: "Excel", text: "Packing list built separately" },
        { where: "Printer", text: "Printed one at a time" },
      ],
      story:
        "When orders grow, packing eats the most time. So we made the printing setup simple — and if you don't have a printer, we can provide one.",
      after: [
        "Labels for every order at once",
        "Packing list made for you",
        "Need a printer? We'll provide one",
      ],
      result: { before: "Hand-written", after: "1 click" },
    },
  },
  {
    slug: "returns",
    level: 2,
    icon: "returns",
    seoTitle: "Returns, Exchanges & After-Sales for Bangladeshi Sellers — Open Commerce",
    seoDescription:
      "Handle returns, exchanges and complaints with the order, chat and delivery history on one page — built around real Bangladeshi return scenarios.",
    bn: {
      name: "রিটার্ন ও আফটার-সেলস",
      promise: "রিটার্ন বা অভিযোগ এলে অর্ডার, চ্যাট আর ডেলিভারির ইতিহাস — সব এক জায়গায়।",
      quote: "রিটার্ন এলে খাতা, চ্যাট আর কুরিয়ার — তিন জায়গা মিলিয়ে দেখতে হয় আসলে কী হয়েছিল।",
      before: [
        { where: "খাতা", text: "কোন অর্ডার ছিল খুঁজে বের করা" },
        { where: "মেসেঞ্জার", text: "কাস্টমার কী বলেছিলেন খোঁজা" },
        { where: "কুরিয়ার পোর্টাল", text: "পার্সেলের অবস্থা মেলানো" },
      ],
      story:
        "বাংলাদেশে রিটার্ন মানে শুধু ফেরত না — এক্সচেঞ্জ, আংশিক রিটার্ন, ডেলিভারি চার্জ নিয়ে আলোচনা। এই বাস্তব পরিস্থিতিগুলো ধরেই রিটার্ন ব্যবস্থাপনা বানিয়েছি, যাতে আর ক্রস-চেক করতে না হয়।",
      after: [
        "অর্ডারের পাশেই পুরো চ্যাট ও ডেলিভারি টাইমলাইন",
        "রিটার্ন, এক্সচেঞ্জ, আংশিক রিটার্ন — আলাদা করে সামলানো",
        "অভিযোগ আর সমাধান সেই অর্ডারেই লেখা থাকে",
      ],
      result: { before: "৩ জায়গায় খোঁজা", after: "১টি অর্ডার পেজ" },
    },
    en: {
      name: "Returns & After-Sales",
      promise: "When a return or complaint comes in, the order, chat and delivery history are in one place.",
      quote: "When a return comes back, we cross-check the notebook, the chat and the courier to work out what happened.",
      before: [
        { where: "Notebook", text: "Find which order it was" },
        { where: "Messenger", text: "Find what the customer said" },
        { where: "Courier portal", text: "Match the parcel status" },
      ],
      story:
        "In Bangladesh a return is rarely just a return — there are exchanges, partial returns and delivery-charge discussions. We built returns around these real situations, so no more cross-checking.",
      after: [
        "Full chat and delivery timeline beside the order",
        "Returns, exchanges and partial returns handled separately",
        "Complaints and fixes logged on the same order",
      ],
      result: { before: "3 places to check", after: "1 order page" },
    },
  },

  /* ---------------------------- Level 3 ---------------------------- */
  {
    slug: "customer-groups",
    level: 3,
    icon: "users",
    seoTitle: "Customer Groups, Labels & Order History for F-Commerce — Open Commerce",
    seoDescription:
      "See who ordered what and when at a glance. Sort leads by buying intent and group customers — VIP, repeat, interested — for smarter marketing.",
    bn: {
      name: "কাস্টমার গ্রুপ ও হিস্ট্রি",
      promise: "কে কবে কী কিনেছেন, এক নজরে — আর সেই অনুযায়ী কাস্টমার গ্রুপ।",
      quote: "কে কবে অর্ডার করেছিলেন, এক নজরে দেখার কোনো উপায় নেই।",
      before: [
        { where: "মেসেঞ্জার", text: "পুরোনো চ্যাট স্ক্রল করে খোঁজা" },
        { where: "খাতা", text: "পাতা উল্টে অর্ডার মেলানো" },
        { where: "মনে রাখা", text: "ভিআইপি কারা — আন্দাজে বলা" },
      ],
      story:
        "প্রতিটি অর্ডার চ্যাটের সাথে যুক্ত, তাই আমরা ঠিক জানি কে কেনেন আর কে শুধু দাম জিজ্ঞেস করেন। সেই তথ্য দিয়েই কাস্টমারদের লেবেল, টাইমলাইন আর গ্রুপে সাজানো যায়।",
      after: [
        "প্রতিটি কাস্টমারের অর্ডার টাইমলাইন",
        "কেনার আগ্রহ দেখে লিড আলাদা করা",
        "ভিআইপি, রিপিট, আগ্রহী — নিজের মতো গ্রুপ",
      ],
      result: { before: "আন্দাজ", after: "সঠিক তালিকা" },
    },
    en: {
      name: "Customer Groups & History",
      promise: "Who bought what, and when, at a glance — grouped the way you need.",
      quote: "There's no way to see who ordered when, at a glance.",
      before: [
        { where: "Messenger", text: "Scroll back through old chats" },
        { where: "Notebook", text: "Flip pages to match orders" },
        { where: "Memory", text: "Guess who the VIPs are" },
      ],
      story:
        "Every order is linked to a chat, so we know exactly who buys and who only asks the price. That's what lets you sort customers with labels, timelines and groups.",
      after: [
        "An order timeline for every customer",
        "Leads sorted by buying intent",
        "VIP, repeat, interested — groups your way",
      ],
      result: { before: "Guesswork", after: "A real list" },
    },
  },
  {
    slug: "follow-ups-offers",
    level: 3,
    icon: "megaphone",
    seoTitle: "Inbox Offers, Follow-ups & Review Collection — Open Commerce",
    seoDescription:
      "Message past customers in their inbox, send timed offers after an order, and collect reviews after successful delivery.",
    bn: {
      name: "ফলোআপ, অফার ও রিভিউ",
      promise: "পুরোনো কাস্টমারদের ইনবক্সেই অফার পাঠান, ডেলিভারির পর রিভিউ নিন।",
      quote: "সিম দিয়ে বাল্ক SMS পাঠানো যায়, কিন্তু ইনবক্সে পুরোনো কাস্টমারকে অফার পাঠানো যায় না।",
      before: [
        { where: "সিম কার্ড", text: "বাল্ক SMS — কে পড়ল জানি না" },
        { where: "মেসেঞ্জার", text: "পুরোনো কাস্টমারকে একে একে মেসেজ" },
        { where: "ভুলে যাওয়া", text: "ডেলিভারির পর রিভিউ চাওয়াই হয় না" },
      ],
      story:
        "আমরা জানি কে অর্ডার করেছেন — তাই নির্দিষ্ট কাস্টমার গ্রুপকে সরাসরি ইনবক্সে অফার পাঠানো যায়। অর্ডারের কিছুদিন পর অফার, আর ডেলিভারি সফল হলে খোঁজ নেওয়া ও রিভিউ চাওয়া — সব নিয়ম করে, সময়মতো।",
      after: [
        "কাস্টমার গ্রুপকে সরাসরি ইনবক্সে অফার",
        "অর্ডারের নির্দিষ্ট দিন পর নিজে থেকেই অফার",
        "ডেলিভারির পর খোঁজ নেওয়া ও রিভিউ সংগ্রহ",
      ],
      result: { before: "শুধু SMS", after: "সরাসরি ইনবক্সে" },
    },
    en: {
      name: "Follow-ups, Offers & Reviews",
      promise: "Send offers to past customers in their inbox, and collect reviews after delivery.",
      quote: "We can send bulk SMS from a SIM, but we can't message past customers in the inbox.",
      before: [
        { where: "SIM card", text: "Bulk SMS — no idea who read it" },
        { where: "Messenger", text: "Messaging old customers one by one" },
        { where: "Forgotten", text: "Never asking for a review after delivery" },
      ],
      story:
        "We know who ordered — so you can send offers to a specific customer group right in their inbox. An offer a set time after the order, a check-in and a review request after delivery — all on schedule.",
      after: [
        "Offers to a customer group, straight to the inbox",
        "Automatic offers a set number of days after an order",
        "Check-ins and review requests after delivery",
      ],
      result: { before: "SMS only", after: "Straight to inbox" },
    },
  },

  /* ---------------------------- Level 4 ---------------------------- */
  {
    slug: "storefront",
    level: 4,
    icon: "store",
    seoTitle: "Launch Your Own Online Store from 6 Templates — Open Commerce",
    seoDescription:
      "Create your own website from 6 templates and design it yourself with a simple CMS — using the same products and the same orders list as your social shop.",
    bn: {
      name: "নিজের ওয়েবসাইট",
      promise: "৬টি টেমপ্লেট থেকে বেছে নিজেই সাজান — একই পণ্য, একই অর্ডার তালিকা।",
      quote: "ওয়েবসাইট বানাতে অনেক টাকা আর ডেভেলপারের পেছনে মাসের পর মাস।",
      before: [
        { where: "ডেভেলপার", text: "আলাদা খরচে ওয়েবসাইট বানানো" },
        { where: "নতুন প্যানেল", text: "সব পণ্য আবার নতুন করে তোলা" },
        { where: "দুই জায়গা", text: "ফেসবুক আর ওয়েবসাইটের অর্ডার আলাদা" },
      ],
      story:
        "ব্যবসা বড় হলে নিজের ওয়েবসাইট লাগে। কিন্তু আপনার পণ্য তো আগে থেকেই আমাদের সিস্টেমে আছে — তাই ওয়েবসাইট চালু করা শুধু একটা টেমপ্লেট বেছে নেওয়ার ব্যাপার।",
      after: [
        "৬টি রেডি টেমপ্লেট",
        "সহজ CMS দিয়ে নিজেই সাজান",
        "ওয়েবসাইটের অর্ডারও একই তালিকায়",
      ],
      result: { before: "আলাদা খরচ ও প্যানেল", after: "১টি সিস্টেম" },
    },
    en: {
      name: "Your Own Website",
      promise: "Pick from 6 templates and design it yourself — same products, same orders list.",
      quote: "A website means a lot of money and months of chasing a developer.",
      before: [
        { where: "Developer", text: "Pay separately to build a website" },
        { where: "New panel", text: "Upload every product all over again" },
        { where: "Two places", text: "Facebook and website orders kept apart" },
      ],
      story:
        "As a business grows it needs its own website. But your products are already in Open Commerce — so launching a site is just a matter of choosing a template.",
      after: [
        "6 ready-made templates",
        "Design it yourself with a simple CMS",
        "Website orders land in the same list",
      ],
      result: { before: "Extra cost & panel", after: "1 system" },
    },
  },
  {
    slug: "meta-ads",
    level: 4,
    icon: "chart",
    seoTitle: "Meta Ads with Server-Side Tracking for Bangladesh — Open Commerce",
    seoDescription:
      "Run Meta ads with proper server-side tracking set up for you, so Meta learns from real orders and you know which ad actually sold.",
    bn: {
      name: "মেটা অ্যাড ট্র্যাকিং",
      promise: "সার্ভার-সাইড ট্র্যাকিং সেটআপ করা — বিজ্ঞাপনের টাকা কোথায় কাজ করছে, ঠিকঠাক জানুন।",
      quote: "বুস্ট করি, মেসেজও আসে — কিন্তু কোন বিজ্ঞাপন থেকে আসলে বিক্রি হলো, বুঝি না।",
      before: [
        { where: "বুস্ট বাটন", text: "আন্দাজে বিজ্ঞাপন চালানো" },
        { where: "পিক্সেল", text: "ভুল বা অসম্পূর্ণ ট্র্যাকিং" },
        { where: "ফলাফল", text: "কোন অ্যাড কাজ করল জানা নেই" },
      ],
      story:
        "সঠিক ট্র্যাকিং ছাড়া মেটা ঠিক ক্রেতা খুঁজে পায় না। আমাদের সিস্টেম আসল অর্ডারের তথ্য সার্ভার থেকে মেটাকে জানায় — তাই বিজ্ঞাপন শেখে আর আপনি বোঝেন কোনটা কাজ করছে।",
      after: [
        "সার্ভার-সাইড ট্র্যাকিং সহজ সেটআপ",
        "আসল অর্ডার মেটাকে জানানো হয়",
        "কোন বিজ্ঞাপন থেকে বিক্রি — স্পষ্ট",
      ],
      result: { before: "আন্দাজ", after: "সঠিক তথ্য" },
      soon: "শীঘ্রই: প্ল্যাটফর্ম থেকেই রেডি অ্যাড প্রিসেট",
    },
    en: {
      name: "Meta Ads Tracking",
      promise: "Server-side tracking, set up for you — know exactly where your ad money works.",
      quote: "We boost, messages come in — but we can't tell which ad actually sold.",
      before: [
        { where: "Boost button", text: "Running ads on a hunch" },
        { where: "Pixel", text: "Broken or partial tracking" },
        { where: "Results", text: "No idea which ad worked" },
      ],
      story:
        "Without proper tracking, Meta can't find the right buyers. Open Commerce sends real order data to Meta from the server — so your ads learn, and you see what's working.",
      after: [
        "Easy server-side tracking setup",
        "Real orders reported to Meta",
        "Clear view of which ad drove sales",
      ],
      result: { before: "Guesswork", after: "Real data" },
      soon: "Coming soon: run ready-made ad presets from the platform",
    },
  },
  {
    slug: "content-planner",
    level: 4,
    icon: "calendar",
    seoTitle: "Social Content Planner with AI Captions & Hashtags — Open Commerce",
    seoDescription:
      "Plan and schedule posts ahead. AI writes names, descriptions, SEO and hashtags from your product data — you just tweak and schedule.",
    bn: {
      name: "কনটেন্ট প্ল্যানার",
      promise: "পোস্ট আগে থেকেই শিডিউল করুন — ক্যাপশন, SEO আর হ্যাশট্যাগ লিখে দেবে এআই।",
      quote: "প্রতিদিন পোস্ট দেওয়ার কথা, কিন্তু ব্যস্ততায় নিয়মিত থাকা হয় না।",
      before: [
        { where: "শেষ মুহূর্ত", text: "কী পোস্ট দেবো — তখনই ভাবা" },
        { where: "ফোন", text: "ক্যাপশন আর হ্যাশট্যাগ হাতে লেখা" },
        { where: "ব্যস্ত দিন", text: "পোস্টে কোনো নিয়মিততা নেই" },
      ],
      story:
        "আপনার পণ্যের তথ্য আমাদের কাছে আগে থেকেই আছে। সেখান থেকে এআই পোস্টের লেখা, SEO আর হ্যাশট্যাগ তৈরি করে দেয় — আপনি হালকা বদলে শিডিউল করে দিন।",
      after: [
        "পুরো সপ্তাহের প্ল্যান এক ক্যালেন্ডারে",
        "এআই লেখে ক্যাপশন, SEO ও হ্যাশট্যাগ",
        "সময়মতো নিজে থেকেই পোস্ট",
      ],
      result: { before: "শেষ মুহূর্তে", after: "আগে থেকেই" },
    },
    en: {
      name: "Content Planner",
      promise: "Schedule posts ahead — AI writes the caption, SEO and hashtags.",
      quote: "We're meant to post every day, but when we're busy we can't keep it regular.",
      before: [
        { where: "Last minute", text: "Deciding what to post on the spot" },
        { where: "Phone", text: "Writing captions and hashtags by hand" },
        { where: "Busy days", text: "No regular posting rhythm" },
      ],
      story:
        "Your product data is already in Open Commerce. From it, AI drafts the post text, SEO and hashtags — you tweak a little and schedule.",
      after: [
        "A whole week planned on one calendar",
        "AI writes captions, SEO and hashtags",
        "Posts go out on time automatically",
      ],
      result: { before: "Last minute", after: "Planned ahead" },
    },
  },

  /* ---------------------------- Level 5 ---------------------------- */
  {
    slug: "ai-agent",
    level: 5,
    icon: "bot",
    seoTitle: "Bangla AI Agent for Comments, Inbox & Orders — Open Commerce",
    seoDescription:
      "An AI agent trained on your shop handles comments, inbox replies, orders, cross-sells and follow-ups — fully automatic or with a human in the loop.",
    bn: {
      name: "এআই এজেন্ট",
      promise: "কমেন্ট, ইনবক্স, অর্ডার আর ফলোআপ — এআই সামলায়, নিয়ন্ত্রণ আপনার হাতে।",
      quote:
        "কমেন্টে “দাম কত” — কোন পোস্টের কোন পণ্য খুঁজে ইনবক্সে পাঠাতে পাঠাতে কাস্টমার চলে যায়।",
      before: [
        { where: "কমেন্ট", text: "কোন পণ্যের কমেন্ট, বোঝা যায় না" },
        { where: "অটো-রিপ্লাই", text: "সবাইকে একই রেডিমেড উত্তর" },
        { where: "রাত ২টা", text: "মেসেজ আসে, উত্তর দেওয়ার কেউ নেই" },
      ],
      story:
        "কমেন্টে কাস্টমারকে ধরে রাখা, ইনবক্সে ধৈর্য নিয়ে কথা বলা, নিয়ম করে ফলোআপ — এগুলো এআই আমাদের চেয়েও নিয়মিত করতে পারে। তাই আপনার দোকানের তথ্যে শেখানো এআই এজেন্ট বানালাম, যেটা দরকারে এক ক্লিকে দায়িত্ব আপনার হাতে দেয়।",
      after: [
        "কোন পোস্টের পণ্য বুঝে কমেন্ট থেকে ইনবক্সে",
        "উত্তর, অর্ডার, অফার আর ক্রস-সেল ২৪/৭",
        "পুরো অটো, নাকি আপনার অনুমতি নিয়ে — আপনি ঠিক করুন",
      ],
      result: { before: "রাতে কেউ নেই", after: "২৪/৭ উত্তর" },
    },
    en: {
      name: "AI Agent",
      promise: "Comments, inbox, orders and follow-ups — AI handles them, you stay in control.",
      quote:
        "Someone comments “price?” — by the time we work out which product and DM it, they're gone.",
      before: [
        { where: "Comments", text: "Can't tell which product they mean" },
        { where: "Auto-reply", text: "The same canned answer for everyone" },
        { where: "2 AM", text: "Messages arrive, no one to reply" },
      ],
      story:
        "Keeping buyers engaged in comments, patient conversations in the inbox, regular follow-ups — AI can do these more consistently than we can. So we built an AI agent trained on your shop that hands control back to you in one click.",
      after: [
        "Knows the post's product and moves comments to the inbox",
        "Replies, orders, offers and cross-sells 24/7",
        "Fully automatic or with your approval — your choice",
      ],
      result: { before: "No one at night", after: "24/7 replies" },
    },
  },
];

export function getFeatureBySlug(slug: string): Feature | undefined {
  return FEATURES.find((f) => f.slug === slug);
}

export function featuresByLevel(level: LevelNumber): Feature[] {
  return FEATURES.filter((f) => f.level === level);
}

export const LEVEL_NUMBERS: LevelNumber[] = [1, 2, 3, 4, 5];
