export type Lang = "bn" | "en";
export type ProblemCategory = "all" | "inbox" | "order" | "growth";

export interface ProblemItem {
  id: string;
  num: string;
  category: Exclude<ProblemCategory, "all">;
  catLabel: string;
  shortTitle: string;
  title: string;
  pain: string;
  solution: string;
  jump: string;
}

export interface InboxThread {
  name: string;
  preview: string;
  source: string;
  tag: string;
  tagTone: "amber" | "blue" | "lime";
  context: string;
  msg: string;
  prodTitle: string;
  prodPrice: string;
}

export type ResourceIconKey =
  | "rocket"
  | "messages"
  | "package"
  | "bag"
  | "truck"
  | "bot"
  | "store"
  | "card";

export interface ResourceCategory {
  icon: ResourceIconKey;
  title: string;
  desc: string;
}

export const PROBLEM_BANK: Record<Lang, ProblemItem[]> = {
  bn: [
    {
      id: "সমস্যা ০১",
      num: "০১",
      category: "inbox",
      catLabel: "ইনবক্স ও মেসেজ",
      shortTitle: "দেখে জানাবেন বলে ভুলে যাওয়া",
      title: "দেখে জানাবেন বলেছিলেন, পরে ভুলে গেছেন",
      pain: "কাস্টমার মেসেজ দিলেন। আপনি বললেন দেখে পরে জানাবেন। কিন্তু কাজের চাপে চ্যাটটি নিচে চলে গেল, আর জানানো হলো না।",
      solution:
        "এক ইনবক্সেই কথোপকথন, লেবেল ও ফলোআপ তালিকা। প্রয়োজনে এআই মনে করিয়ে দেবে বা প্রাথমিক উত্তর দেবে।",
      jump: "/solutions/unified-inbox",
    },
    {
      id: "সমস্যা ০২",
      num: "০২",
      category: "inbox",
      catLabel: "ইনবক্স ও মেসেজ",
      shortTitle: "কাস্টমারের পুরোনো চ্যাট না পাওয়া",
      title: "কাস্টমারের অনুরোধ বা চ্যাট খুঁজে পাওয়া যায় না",
      pain: "কাস্টমার কোনো নির্দিষ্ট পণ্য বা আপডেট চেয়েছিলেন। পরে আর মনে থাকে না, কিংবা শত চ্যাটের ভিড়ে খুঁজে পাওয়া যায় না।",
      solution:
        "সার্চযোগ্য চ্যাট হিস্ট্রি, লেবেল এবং ফলোআপ কিউ দিয়ে কাস্টমারের প্রতিটি অনুরোধ গুছিয়ে রাখুন।",
      jump: "/solutions/unified-inbox",
    },
    {
      id: "সমস্যা ০৩",
      num: "০৩",
      category: "order",
      catLabel: "অর্ডার ও কুরিয়ার",
      shortTitle: "খাতা → চ্যাট → কুরিয়ার এন্ট্রি",
      title: "খাতায় লিখে আবার কুরিয়ারে ম্যানুয়াল এন্ট্রি",
      pain: "অর্ডার খাতায় লেখা হয়, পরে চ্যাট খুঁজে কুরিয়ার পোর্টালে এন্ট্রি দিতে হয়। ডেলিভারির খবর দেখে আবার চ্যাট খুঁজে আপডেট দিতে হয়।",
      solution:
        "চ্যাট থেকেই অর্ডার তৈরি, যুক্ত কুরিয়ারে পাঠানো, প্রিন্ট এবং ট্র্যাকিং—সব একই কাজের ধারায়।",
      jump: "/solutions/order-management",
    },
    {
      id: "সমস্যা ০৪",
      num: "০৪",
      category: "order",
      catLabel: "অর্ডার ও কুরিয়ার",
      shortTitle: "রিটার্ন ও অভিযোগ সামলানো",
      title: "রিটার্ন বা অভিযোগ এলে আলাদা তথ্য খোঁজা",
      pain: "কোনো রিটার্ন বা অভিযোগ এলে কী হয়েছিল জানতে পুরোনো চ্যাট, অর্ডার খাতা আর কুরিয়ারের তথ্য আলাদা করে খুঁজতে হয়।",
      solution:
        "চ্যাট, অর্ডার এবং ডেলিভারির তথ্য একই জায়গায় যুক্ত থাকায় রিটার্ন ও বিক্রয়-পরবর্তী সেবা সহজ হয়।",
      jump: "/solutions/courier-delivery",
    },
    {
      id: "সমস্যা ০৫",
      num: "০৫",
      category: "growth",
      catLabel: "কাস্টমার ও ফলোআপ",
      shortTitle: "কাস্টমার গ্রুপ করা যায় না",
      title: "পছন্দ অনুযায়ী কাস্টমার গ্রুপ করা যায় না",
      pain: "কোন কাস্টমার কী কিনেছেন বা কোন ধরনের পণ্য পছন্দ করেন, সে অনুযায়ী আলাদা তালিকা করা সম্ভব হয় না।",
      solution:
        "অর্ডারের তথ্য, লেবেল ও কেনার আগ্রহ অনুযায়ী সহজেই কাস্টমার সেগমেন্ট তৈরি করুন।",
      jump: "/solutions/customer-retention",
    },
    {
      id: "সমস্যা ০৬",
      num: "০৬",
      category: "growth",
      catLabel: "কাস্টমার ও ফলোআপ",
      shortTitle: "এক নজরে আগের অর্ডার না দেখা",
      title: "কে কবে কী কিনেছেন, এক নজরে বোঝা যায় না",
      pain: "পুরোনো কাস্টমার আবার মেসেজ দিলে তার আগের অর্ডার জানতে পুরোনো মেসেজ স্ক্রল করে খুঁজতে হয়।",
      solution: "প্রতিটি কাস্টমারের আগের অর্ডার ও কথোপকথনের টাইমলাইন একসাথে দেখুন।",
      jump: "/solutions/customer-retention",
    },
    {
      id: "সমস্যা ০৭",
      num: "০৭",
      category: "growth",
      catLabel: "কাস্টমার ও ফলোআপ",
      shortTitle: "পুরোনো ক্রেতাকে অফার জানানো",
      title: "পুরোনো কাস্টমারদের প্রাসঙ্গিক অফার জানানো কঠিন",
      pain: "ফোন নম্বরে সাধারণ এসএমএস পাঠানো গেলেও, সোশ্যাল ইনবক্সে পুরোনো ক্রেতাদের আলাদা করে প্রাসঙ্গিক অফার জানানো কঠিন।",
      solution:
        "ক্রেতাদের গ্রুপ তৈরি করে প্ল্যাটফর্মের নিয়ম ও অনুমতি সাপেক্ষে অনুমোদিত চ্যানেলে প্রাসঙ্গিক অফার জানান।",
      jump: "/solutions/customer-retention",
    },
    {
      id: "সমস্যা ০৮",
      num: "০৮",
      category: "inbox",
      catLabel: "ইনবক্স ও মেসেজ",
      shortTitle: "কোন পণ্যের পোস্টে কমেন্ট?",
      title: "কমেন্টের পেছনের আসল পণ্য খুঁজতে হয়",
      pain: "কেউ পোস্টে কমেন্ট করলে অটো রিপ্লাই যায়। কিন্তু কোন পণ্যের জন্য কমেন্ট করেছেন, তা খুঁজে আবার ছবি ও দাম পাঠাতে হয়।",
      solution:
        "কমেন্টের প্রসঙ্গ ও পণ্যের তথ্য সরাসরি চ্যাটের সঙ্গে যুক্ত থাকে; সমর্থিত ক্ষেত্রে এআই সাহায্য করে।",
      jump: "/solutions/unified-inbox",
    },
    {
      id: "সমস্যা ০৯",
      num: "০৯",
      category: "inbox",
      catLabel: "ইনবক্স ও মেসেজ",
      shortTitle: "মেসেজ বাড়লে সাপোর্ট সামলানো",
      title: "মেসেজ আর অর্ডার বাড়লে মান ধরে রাখা কঠিন",
      pain: "ব্যবসা একটু বড় হলেই প্রতিটি কাস্টমারকে সময়মতো ও সঠিক উত্তর দেওয়া একা বা ছোট টিমের পক্ষে কঠিন হয়ে পড়ে।",
      solution:
        "চ্যাট, পণ্য ও অর্ডার একত্র করে মানুষের তত্ত্বাবধানে এআই সহায়তা; প্রয়োজনে যেকোনো সময় নিজেই দায়িত্ব নিন।",
      jump: "/solutions/ai-assistant",
    },
    {
      id: "সমস্যা ১০",
      num: "১০",
      category: "order",
      catLabel: "অর্ডার ও কুরিয়ার",
      shortTitle: "বারবার ডেলিভারি আপডেট পাঠানো",
      title: "কনফার্মেশন ও ট্র্যাকিং ম্যানুয়ালি পাঠানো",
      pain: "অর্ডার কনফার্মেশন, ডেলিভারির খবর আর ট্র্যাকিং লিংক প্রতিটি কাস্টমারকে আলাদা আলাদা করে পাঠাতে প্রচুর সময় যায়।",
      solution:
        "অর্ডারের সঙ্গে যোগাযোগ যুক্ত থাকায় অনুমোদিত আপডেট ও ট্র্যাকিং তথ্য দ্রুত পাঠানো যায়।",
      jump: "/solutions/courier-delivery",
    },
    {
      id: "সমস্যা ১৩",
      num: "১৩",
      category: "growth",
      catLabel: "কাস্টমার ও ফলোআপ",
      shortTitle: "আগ্রহী ক্রেতা হারিয়ে যাওয়া",
      title: "আগ্রহী লিডগুলোর ঠিকমতো ফলোআপ হয় না",
      pain: "কমেন্ট বা ইনবক্সে আগ্রহ দেখানো কাস্টমারদের সময়মতো ফলোআপ না করায় সম্ভাব্য বিক্রি হাতছাড়া হয়ে যায়।",
      solution:
        "সময়মতো ফলোআপ তালিকা, কেনার আগ্রহ বোঝা এবং প্রাসঙ্গিক পণ্য সাজেস্ট করার সহজ ব্যবস্থা।",
      jump: "/solutions/ai-assistant",
    },
    {
      id: "সমস্যা ১৬",
      num: "১৬",
      category: "inbox",
      catLabel: "ইনবক্স ও মেসেজ",
      shortTitle: "দাম-সাইজ বারবার খুঁজে বলা",
      title: "প্রতিবার দাম, সাইজ ও কাপড়ের তথ্য খোঁজা",
      pain: "কাস্টমার দাম, সাইজ বা ম্যাটেরিয়াল জানতে চাইলে প্রতিবার আলাদা করে স্টক বা নোট খুঁজে উত্তর দিতে হয়।",
      solution:
        "ইনবক্সের পাশেই পণ্যের দাম, সাইজ ও স্টকের তথ্য; কয়েক ক্লিকে প্রোডাক্ট কার্ড পাঠানো ও অর্ডার তৈরি।",
      jump: "/solutions/unified-inbox",
    },
  ],
  en: [
    {
      id: "Problem 01",
      num: "01",
      category: "inbox",
      catLabel: "Inbox & Messages",
      shortTitle: "Promised to check, then forgot",
      title: "You said “I'll check and let you know,” then forgot",
      pain: "A customer messaged you. You promised to check stock and reply later—but new chats pushed it down and the sale slipped away.",
      solution:
        "Keep every conversation, label, and follow-up queue in one calm inbox—with optional AI reminders and instant first replies.",
      jump: "/solutions/unified-inbox",
    },
    {
      id: "Problem 02",
      num: "02",
      category: "inbox",
      catLabel: "Inbox & Messages",
      shortTitle: "Can't find old customer chats",
      title: "Customer requests get buried in hundreds of chats",
      pain: "A customer asked for a specific size or restock update, and later you have to scroll endlessly through Messenger to find it.",
      solution:
        "Searchable chat history, clear status tags, and structured follow-up lists keep every request easy to find.",
      jump: "/solutions/unified-inbox",
    },
    {
      id: "Problem 03",
      num: "03",
      category: "order",
      catLabel: "Orders & Courier",
      shortTitle: "Notebook → Chat → Courier entry",
      title: "Writing in notebooks, then retyping into courier portals",
      pain: "Orders get jotted down by hand, then re-entered into courier dashboards—and delivery updates have to be copied back to chat.",
      solution:
        "Create orders straight from chat, book connected couriers without retyping, print labels in one click, and track delivery in place.",
      jump: "/solutions/order-management",
    },
    {
      id: "Problem 04",
      num: "04",
      category: "order",
      catLabel: "Orders & Courier",
      shortTitle: "Messy returns & complaints",
      title: "Digging across tools for every return or complaint",
      pain: "When a customer requests an exchange or reports an issue, you have to cross-check chats, notebooks, and courier records separately.",
      solution:
        "Original chats, order details, and courier records stay linked on one screen so after-sales support is fast and accurate.",
      jump: "/solutions/courier-delivery",
    },
    {
      id: "Problem 05",
      num: "05",
      category: "growth",
      catLabel: "Customers & Follow-ups",
      shortTitle: "No way to group customers",
      title: "Unable to segment buyers by what they actually like",
      pain: "You know who your loyal buyers are, but have no clean list grouped by product preference, size, or purchase frequency.",
      solution:
        "Automatically build customer segments from real order history, tags, and buying interests.",
      jump: "/solutions/customer-retention",
    },
    {
      id: "Problem 06",
      num: "06",
      category: "growth",
      catLabel: "Customers & Follow-ups",
      shortTitle: "Past orders hidden in chat",
      title: "Can't see a returning buyer's past orders at a glance",
      pain: "When a repeat customer messages again, you have to scroll back through months of messages to see what they bought before.",
      solution:
        "View every customer's complete order timeline and chat history side by side the moment they message.",
      jump: "/solutions/customer-retention",
    },
    {
      id: "Problem 07",
      num: "07",
      category: "growth",
      catLabel: "Customers & Follow-ups",
      shortTitle: "Hard to send relevant offers",
      title: "Reaching past buyers with relevant offers is tough",
      pain: "Generic bulk SMS feels impersonal, while manually messaging interested past buyers in social inboxes takes hours.",
      solution:
        "Segment your audience and send relevant, permission-based updates on approved channels following platform rules.",
      jump: "/solutions/customer-retention",
    },
    {
      id: "Problem 08",
      num: "08",
      category: "inbox",
      catLabel: "Inbox & Messages",
      shortTitle: "Which post did they comment on?",
      title: "Hunting for the exact product behind a comment",
      pain: "Someone comments “price please” and gets an auto-reply—but you still have to track down which post and product they meant.",
      solution:
        "Post context and product cards stay attached right inside the conversation, with optional AI assistance.",
      jump: "/solutions/unified-inbox",
    },
    {
      id: "Problem 09",
      num: "09",
      category: "inbox",
      catLabel: "Inbox & Messages",
      shortTitle: "Support slips as volume grows",
      title: "Hard to keep reply quality high when messages spike",
      pain: "As your page grows, replying quickly and accurately to every inquiry alone or with a small team becomes overwhelming.",
      solution:
        "Human-in-the-loop AI handles routine pricing, stock, and order capture—and lets you step in with one click anytime.",
      jump: "/solutions/ai-assistant",
    },
    {
      id: "Problem 10",
      num: "10",
      category: "order",
      catLabel: "Orders & Courier",
      shortTitle: "Manual delivery updates",
      title: "Sending order confirmations and tracking one by one",
      pain: "Copying tracking links and delivery statuses to dozens of customers every evening eats up hours of productive time.",
      solution:
        "Because orders and chats are linked, confirmations and approved tracking updates go out smoothly without manual chasing.",
      jump: "/solutions/courier-delivery",
    },
    {
      id: "Problem 13",
      num: "13",
      category: "growth",
      catLabel: "Customers & Follow-ups",
      shortTitle: "Warm leads go cold",
      title: "Interested leads never get a timely follow-up",
      pain: "Shoppers who comment or ask about a product get distracted, and without a structured follow-up queue, those sales vanish.",
      solution:
        "Dedicated follow-up queues help you spot purchase intent and re-engage warm leads before they buy elsewhere.",
      jump: "/solutions/ai-assistant",
    },
    {
      id: "Problem 16",
      num: "16",
      category: "inbox",
      catLabel: "Inbox & Messages",
      shortTitle: "Looking up price & stock repeatedly",
      title: "Checking price, size, and fabric details over and over",
      pain: "Every time a buyer asks about sizes, colors, or fabric, you jump between spreadsheets, notes, and photos to answer.",
      solution:
        "Live product catalog sits right beside your inbox—send clean product cards and create orders in a couple of clicks.",
      jump: "/solutions/unified-inbox",
    },
  ],
};

export const INBOX_THREADS: Record<Lang, InboxThread[]> = {
  bn: [
    {
      name: "আরিফ চৌধুরী",
      preview: "ভাই, L সাইজ স্টকে আছে কি না দেখে জানাবেন...",
      source: "Messenger · ফলোআপ রিমাইন্ডার সেট করা",
      tag: "ফলোআপ বাকি",
      tagTone: "amber",
      context: "রিমাইন্ডার: “L সাইজের স্টক চেক করে জানাতে হবে”",
      msg: "“ভাই, কটন পাঞ্জাবিটার L সাইজ কি এখন স্টকে আছে? থাকলে আজই অর্ডার করব।”",
      prodTitle: "প্রিমিয়াম কটন পাঞ্জাবি (L · স্টকে ৬টি)",
      prodPrice: "৳১,৩২০ · ১০০% কটন",
    },
    {
      name: "নুসরাত জাহান",
      preview: "কমেন্ট: “দাম কত আপু? ইনবক্স প্লিজ”",
      source: "Facebook পোস্ট কমেন্ট থেকে যুক্ত",
      tag: "পোস্ট কমেন্ট",
      tagTone: "blue",
      context: "মূল পোস্ট যুক্ত: “নতুন ঈদ জামদানি কালেকশন (পোস্ট #৪২)”",
      msg: "“কমেন্ট: দাম কত আপু? ইনবক্স প্লিজ। মেরুন রঙটা হবে?”",
      prodTitle: "জামদানি থ্রি-পিস (মেরুন · স্টকে ৪টি)",
      prodPrice: "৳১,৮৫০ · ফ্রি সাইজ ওড়নাসহ",
    },
    {
      name: "ফারজানা খান",
      preview: "কাপড়টা কি সুতি? ঢাকার বাইরে ডেলিভারি কত?",
      source: "Messenger · প্রথমবার যোগাযোগ",
      tag: "আগ্রহী ক্রেতা",
      tagTone: "lime",
      context: "পণ্যের তথ্য ইনবক্সের পাশেই প্রস্তুত—আলাদা খুঁজতে হবে না",
      msg: "“কাপড়টা কি সম্পূর্ণ সুতি? আর ঢাকার বাইরে ডেলিভারি চার্জ কত?”",
      prodTitle: "হ্যান্ডলুম কটন শাড়ি (স্টকে ৯টি)",
      prodPrice: "৳১,৫৯০ · ১০০% সুতি · বাইরে ডেলিভারি ৳১৩০",
    },
  ],
  en: [
    {
      name: "Arif Chowdhury",
      preview: "Hey, can you check if size L is in stock...",
      source: "Messenger · Follow-up reminder set",
      tag: "Follow-up due",
      tagTone: "amber",
      context: "Reminder: “Check size L stock and reply”",
      msg: "“Hi, is size L of the cotton panjabi in stock right now? If yes, I'll order today.”",
      prodTitle: "Premium Cotton Panjabi (L · 6 in stock)",
      prodPrice: "৳1,320 · 100% Cotton",
    },
    {
      name: "Nusrat Jahan",
      preview: "Comment: “Price please? Inbox me”",
      source: "Linked from Facebook Post Comment",
      tag: "Post comment",
      tagTone: "blue",
      context: "Original post linked: “New Eid Jamdani Collection (Post #42)”",
      msg: "“Comment: Price please? Do you have the maroon shade available?”",
      prodTitle: "Jamdani Three-Piece (Maroon · 4 in stock)",
      prodPrice: "৳1,850 · Includes matching orna",
    },
    {
      name: "Farzana Khan",
      preview: "Is it pure cotton? Delivery outside Dhaka?",
      source: "Messenger · First inquiry",
      tag: "Warm lead",
      tagTone: "lime",
      context: "Product details ready beside inbox—no tab switching needed",
      msg: "“Is the fabric pure cotton? And what's the delivery fee outside Dhaka?”",
      prodTitle: "Handloom Cotton Saree (9 in stock)",
      prodPrice: "৳1,590 · 100% Cotton · Outside Dhaka ৳130",
    },
  ],
};

export const TOUR_STEPS: Record<
  Lang,
  { counter: string; badge: string; label: string; title: string; caption: string; progress: number }[]
> = {
  bn: [
    {
      counter: "ধাপ ১ / ৪",
      badge: "পরিচিত সমস্যা",
      label: "১. কাস্টমার মেসেজ বা কমেন্ট করলেন",
      title: "“দেখে জানাবেন” বলেছিলেন, কিন্তু মেসেজটা হারিয়ে গেল",
      caption:
        "কাজের চাপে মেসেজ নিচে চলে যায়। কাস্টমার অপেক্ষায় থাকেন, কিন্তু আর যোগাযোগ করা হয় না।",
      progress: 25,
    },
    {
      counter: "ধাপ ২ / ৪",
      badge: "এক ইনবক্স",
      label: "২. এক ইনবক্সে পণ্যের কার্ড পাঠালেন",
      title: "সব মেসেজ ও কমেন্ট এক ইনবক্সে, পাশে পণ্যের তথ্য",
      caption:
        "কোন পোস্টে কমেন্ট এসেছে বা কী সাইজ জানতে চেয়েছেন—সব দেখে এক ক্লিকেই প্রোডাক্ট কার্ড পাঠান।",
      progress: 50,
    },
    {
      counter: "ধাপ ৩ / ৪",
      badge: "অর্ডার ও কুরিয়ার",
      label: "৩. চ্যাট থেকেই অর্ডার ও কুরিয়ার বুকিং",
      title: "চ্যাট থেকেই অর্ডার তৈরি ও কুরিয়ার বুকিং",
      caption:
        "খাতায় লেখা বা ঠিকানা কপি-পেস্টের ঝামেলা নেই। চ্যাট থেকেই কনফার্মেশন, লেবেল প্রিন্ট ও কুরিয়ার।",
      progress: 75,
    },
    {
      counter: "ধাপ ৪ / ৪",
      badge: "সম্পর্ক ও বিক্রি",
      label: "৪. ট্র্যাকিং, রিটার্ন ও পরবর্তী ফলোআপ",
      title: "ট্র্যাকিং, রিটার্ন ও পুরোনো কাস্টমারে নতুন বিক্রি",
      caption:
        "অর্ডারের সঙ্গে ডেলিভারির তথ্য যুক্ত থাকে; আর কাস্টমার হিস্ট্রি দেখে সময়মতো ফলোআপ করা যায়।",
      progress: 100,
    },
  ],
  en: [
    {
      counter: "Step 1 / 4",
      badge: "Familiar pain",
      label: "1. A customer messages or comments",
      title: "You promised to reply, then the chat got buried",
      caption:
        "Busy hours push messages down. The customer waits, and a warm order quietly slips away.",
      progress: 25,
    },
    {
      counter: "Step 2 / 4",
      badge: "Unified inbox",
      label: "2. Reply with product cards in one inbox",
      title: "Every message & comment in one place, with live catalog",
      caption:
        "See which post they commented on and send accurate pricing, size, and stock cards in one click.",
      progress: 50,
    },
    {
      counter: "Step 3 / 4",
      badge: "Orders & courier",
      label: "3. Create orders & book courier from chat",
      title: "Chat to confirmed order to courier without retyping",
      caption:
        "No notebooks or copy-pasting addresses. Confirm orders, book couriers, and print labels from one flow.",
      progress: 75,
    },
    {
      counter: "Step 4 / 4",
      badge: "Retention",
      label: "4. Track deliveries, returns & repeat sales",
      title: "Linked tracking, easy returns, and repeat buyers",
      caption:
        "Delivery history stays tied to the order, while customer profiles make timely follow-ups effortless.",
      progress: 100,
    },
  ],
};

export const PRICING_PLANS: Record<
  Lang,
  {
    name: string;
    audience: string;
    tagline: string;
    highlighted: boolean;
    cta: string;
    popularLabel: string;
    perMonth: string;
    features: string[];
  }[]
> = {
  bn: [
    {
      name: "স্টার্টার",
      audience: "ছোট ব্যবসার জন্য",
      tagline: "দৈনন্দিন ব্যবসা পরিচালনা",
      highlighted: false,
      cta: "শুরু করুন",
      popularLabel: "জনপ্রিয়",
      perMonth: "প্রতি মাসে",
      features: [
        "ইউনিফায়েড ইনবক্স ও ফলোআপ লেবেল",
        "ওয়েবসাইট ছাড়াই পণ্য ও স্টক ব্যবস্থাপনা",
        "চ্যাট থেকে অর্ডার তৈরি ও কুরিয়ার সংযোগ",
        "অর্ডার ও ডেলিভারি হিস্ট্রি ট্র্যাকিং",
      ],
    },
    {
      name: "গ্রোথ",
      audience: "বাড়তে থাকা ব্যবসার জন্য",
      tagline: "আরও অটোমেশন ও সেলস টুল",
      highlighted: true,
      cta: "শুরু করুন",
      popularLabel: "জনপ্রিয়",
      perMonth: "প্রতি মাসে",
      features: [
        "স্টার্টারের সব সুবিধা",
        "মানুষের তত্ত্বাবধানে এআই উত্তর ও অর্ডার সহায়তা",
        "কাস্টমার গ্রুপ ও প্রাসঙ্গিক ফলোআপ",
        "কনটেন্ট প্ল্যানিং ও মেটা অ্যাড ট্র্যাকিং সেটআপ",
      ],
    },
    {
      name: "বিজনেস",
      audience: "বড় ব্যবসা ও টিমের জন্য",
      tagline: "উন্নত পরিচালনা ও নিয়ন্ত্রণ",
      highlighted: false,
      cta: "শুরু করুন",
      popularLabel: "জনপ্রিয়",
      perMonth: "প্রতি মাসে",
      features: [
        "গ্রোথের সব সুবিধা",
        "একাধিক টিম মেম্বার ও দায়িত্ব বণ্টন",
        "নিজস্ব অনলাইন স্টোর ও উন্নত রিপোর্টিং",
        "ডেডিকেটেড অনবোর্ডিং ও অগ্রাধিকার সাপোর্ট",
      ],
    },
  ],
  en: [
    {
      name: "Starter",
      audience: "For small & solo shops",
      tagline: "Day-to-day commerce essentials",
      highlighted: false,
      cta: "Get started",
      popularLabel: "Popular",
      perMonth: "per month",
      features: [
        "Unified inbox with follow-up labels",
        "Product & stock management without a website",
        "Chat-to-order creation & courier booking",
        "Order & delivery history tracking",
      ],
    },
    {
      name: "Growth",
      audience: "For growing social brands",
      tagline: "More automation & sales tools",
      highlighted: true,
      cta: "Get started",
      popularLabel: "Popular",
      perMonth: "per month",
      features: [
        "Everything in Starter",
        "Human-in-the-loop AI replies & order capture",
        "Customer segments & relevant follow-ups",
        "Content planning & Meta ads tracking setup",
      ],
    },
    {
      name: "Business",
      audience: "For larger stores & teams",
      tagline: "Advanced control & collaboration",
      highlighted: false,
      cta: "Get started",
      popularLabel: "Popular",
      perMonth: "per month",
      features: [
        "Everything in Growth",
        "Multiple team members & role assignments",
        "Your own online storefront & advanced reports",
        "Dedicated onboarding & priority support",
      ],
    },
  ],
};

export const FAQ_ITEMS: Record<Lang, { q: string; a: string }[]> = {
  bn: [
    {
      q: "ওয়েবসাইট ছাড়াই কি ব্যবহার করতে পারব?",
      a: "হ্যাঁ, অবশ্যই। ওপেন কমার্স মূলত ফেসবুক ও সোশ্যাল মিডিয়াভিত্তিক ব্যবসার জন্য তৈরি। শুরুতেই ওয়েবসাইট কেনার প্রয়োজন নেই—ইনবক্স থেকেই পণ্য, অর্ডার ও কুরিয়ার সামলাতে পারবেন।",
    },
    {
      q: "আমার বর্তমান ফেসবুক পেজ কি কানেক্ট করতে পারব?",
      a: "হ্যাঁ, আপনার চলমান ফেসবুক পেজ সহজেই যুক্ত করা যাবে। এতে নতুন করে পেজ খোলার দরকার হবে না; বর্তমান কাস্টমারদের মেসেজ ও কমেন্ট এক জায়গাতেই চলে আসবে।",
    },
    {
      q: "কোন কোন কুরিয়ারের সঙ্গে কাজ করা যাবে?",
      a: "বাংলাদেশের প্রচলিত কুরিয়ার সার্ভিসের সঙ্গে সংযোগের সুবিধা থাকবে (যেমন Steadfast এবং সমর্থিত অন্যান্য কুরিয়ার)। অনবোর্ডিংয়ের সময় বর্তমান সমর্থিত কুরিয়ারের পূর্ণাঙ্গ তালিকা দেখতে পারবেন।",
    },
    {
      q: "এআই কি আমার হয়ে অর্ডার নিতে পারবে?",
      a: "সমর্থিত কাজে এআই আপনাকে পণ্যের সাধারণ তথ্য জানানো, প্রাথমিক উত্তর দেওয়া এবং অর্ডারের তথ্য সংগ্রহ করতে সাহায্য করবে। আপনি নিজের ব্যবসার নিয়ম অনুযায়ী এটি সেট করতে পারবেন।",
    },
    {
      q: "আমি কি নিজেই কাস্টমারের সঙ্গে কথা বলতে পারব?",
      a: "হ্যাঁ, পুরো নিয়ন্ত্রণ আপনার হাতেই থাকবে। যেকোনো সময় আপনি নিজেই চ্যাটে ঢুকে কাস্টমারের সঙ্গে সরাসরি কথা বলতে ও সিদ্ধান্ত নিতে পারবেন।",
    },
    {
      q: "আমার আগের পণ্য ও অর্ডারের তথ্য কি যোগ করতে পারব?",
      a: "হ্যাঁ, আপনার বর্তমান পণ্য, দাম, ভ্যারিয়েন্ট ও স্টকের তথ্য সহজেই যোগ করা যাবে, যেন ইনবক্সের পাশেই সব তথ্য প্রস্তুত থাকে।",
    },
    {
      q: "ব্যবহার করতে কি টেকনিক্যাল জ্ঞান লাগবে?",
      a: "না। ওপেন কমার্স সহজ বাংলা ও ইংরেজি ইন্টারফেসে তৈরি, যেন কোনো টেকনিক্যাল অভিজ্ঞতা ছাড়াই আপনি এবং আপনার টিম প্রথম দিন থেকেই ব্যবহার করতে পারেন।",
    },
    {
      q: "পরে কি নিজের ওয়েবসাইট তৈরি করতে পারব?",
      a: "হ্যাঁ। ব্যবসা বড় হলে যখন মনে হবে নিজের অনলাইন স্টোর দরকার, তখন একই পণ্যের তালিকা ও অর্ডার সিস্টেম দিয়েই ওপেন কমার্সে নিজের ওয়েবসাইট চালু করতে পারবেন।",
    },
    {
      q: "কোনো সমস্যা হলে সাপোর্ট পাব কীভাবে?",
      a: "আমাদের বাংলা ডকুমেন্টেশন, ধাপে ধাপে গাইড এবং ডেডিকেটেড সাপোর্ট টিম থাকবে। সেটআপ বা ব্যবহারে কোনো অসুবিধা হলে সরাসরি সাহায্য নিতে পারবেন।",
    },
  ],
  en: [
    {
      q: "Can I use Open Commerce without a website?",
      a: "Yes, absolutely. Open Commerce is built for Facebook and social-first businesses. You don't need a website to start—manage products, orders, and couriers straight from your inbox.",
    },
    {
      q: "Can I connect my existing Facebook Page?",
      a: "Yes. Connect your active Facebook Page in minutes without starting over—your existing customer messages and comments flow straight into one unified inbox.",
    },
    {
      q: "Which couriers are supported?",
      a: "Popular local couriers in Bangladesh (such as Steadfast and other supported partners) connect directly. You'll see the complete list of active couriers during onboarding.",
    },
    {
      q: "Can AI take orders on my behalf?",
      a: "For supported workflows, AI answers routine product questions, shares pricing/stock, and collects order details according to rules you control.",
    },
    {
      q: "Can I jump in and chat with customers myself?",
      a: "Yes—you are always in control. Step into any conversation with one click to reply personally whenever a customer needs special attention.",
    },
    {
      q: "Can I import my existing products and stock?",
      a: "Yes, you can easily add your current catalog, prices, variants, and stock counts so everything sits right beside your inbox.",
    },
    {
      q: "Do I need technical skills to set it up?",
      a: "Not at all. Open Commerce is designed in clear Bangla and English so you and your team can start taking orders on day one with zero technical background.",
    },
    {
      q: "Can I launch my own website later?",
      a: "Yes. Whenever you're ready for a standalone online store, launch it inside Open Commerce using the exact same product catalog and order pipeline.",
    },
    {
      q: "How do I get support if I get stuck?",
      a: "We provide step-by-step Bangla & English guides plus a responsive support team to help with onboarding, page connection, and daily operations.",
    },
  ],
};

export const RESOURCE_CATEGORIES: Record<Lang, ResourceCategory[]> = {
  bn: [
    {
      icon: "rocket",
      title: "শুরু করার গাইড",
      desc: "অ্যাকাউন্ট তৈরি, প্রথম পেজ যুক্ত ও প্রথম অর্ডার নেওয়ার ধাপ।",
    },
    {
      icon: "messages",
      title: "ইনবক্স সেটআপ",
      desc: "ফেসবুক মেসেজ ও কমেন্ট এক ইনবক্সে গুছিয়ে নেওয়ার নিয়ম।",
    },
    {
      icon: "package",
      title: "পণ্য ও স্টক",
      desc: "পণ্যের দাম, সাইজ, রঙ ও স্টক আপডেট রাখার পদ্ধতি।",
    },
    {
      icon: "bag",
      title: "অর্ডার ম্যানেজমেন্ট",
      desc: "চ্যাট থেকে অর্ডার তৈরি, কনফার্মেশন ও ইনভয়েস প্রিন্ট।",
    },
    {
      icon: "truck",
      title: "কুরিয়ার ও রিটার্ন",
      desc: "কুরিয়ার সংযোগ, ট্র্যাকিং এবং রিটার্ন-অভিযোগ ব্যবস্থাপনা।",
    },
    {
      icon: "bot",
      title: "এআই সেটআপ",
      desc: "আপনার ব্যবসার তথ্য দিয়ে এআই নির্দেশনা ও হ্যান্ডওভার।",
    },
    {
      icon: "store",
      title: "ওয়েবসাইট তৈরি",
      desc: "প্রয়োজন হলে নিজের অনলাইন স্টোর ও টেমপ্লেট সাজানো।",
    },
    {
      icon: "card",
      title: "বিলিং ও সাবস্ক্রিপশন",
      desc: "প্ল্যান পরিবর্তন, বিলিং তথ্য ও অ্যাকাউন্ট পরিচালনা।",
    },
  ],
  en: [
    {
      icon: "rocket",
      title: "Getting Started",
      desc: "Create your workspace, connect your first page, and take your first order.",
    },
    {
      icon: "messages",
      title: "Inbox Setup",
      desc: "Bring Facebook messages and post comments together in one clean inbox.",
    },
    {
      icon: "package",
      title: "Products & Stock",
      desc: "Organize prices, sizes, color variants, and live inventory counts.",
    },
    {
      icon: "bag",
      title: "Order Management",
      desc: "Create orders from chat, confirm with buyers, and print invoices in one click.",
    },
    {
      icon: "truck",
      title: "Courier & Returns",
      desc: "Connect couriers, track parcels, and handle exchanges or complaints smoothly.",
    },
    {
      icon: "bot",
      title: "AI Setup",
      desc: "Configure AI replies with your shop rules and one-click human handover.",
    },
    {
      icon: "store",
      title: "Online Storefront",
      desc: "Launch your own website when you're ready using the same catalog.",
    },
    {
      icon: "card",
      title: "Billing & Plans",
      desc: "Manage subscriptions, plan upgrades, and account settings.",
    },
  ],
};
