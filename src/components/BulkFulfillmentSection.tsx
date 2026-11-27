"use client";

import { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  ClipboardList,
  Printer,
  Send,
  Truck,
} from "lucide-react";
import type { Lang } from "@/data/content";
import { LevelHeader } from "@/components/LevelHeader";
import { LevelCards, type LevelCard } from "@/components/LevelCards";
import {
  CourierBookingIllustration,
  LabelPrintingIllustration,
  OrderConfirmIllustration,
  PackingListIllustration,
  TrackingLinksIllustration,
} from "@/components/FulfillmentMotionVisuals";

interface BulkFulfillmentSectionProps {
  lang: Lang;
}

export function BulkFulfillmentSection({ lang }: BulkFulfillmentSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);
  const bn = lang === "bn";

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const cards: LevelCard[] = [
    {
      num: "01",
      icon: CheckCircle2,
      titleTop: bn ? "১ ক্লিকে" : "Confirm",
      titleBottom: bn ? "সব কনফার্ম" : "All Orders",
      visual: <OrderConfirmIllustration inView={inView} staggerMs={0} />,
    },
    {
      num: "02",
      icon: Truck,
      titleTop: bn ? "কুরিয়ারে" : "Send to",
      titleBottom: bn ? "অর্ডার পাঠানো" : "Courier",
      visual: <CourierBookingIllustration inView={inView} staggerMs={420} />,
    },
    {
      num: "03",
      icon: ClipboardList,
      titleTop: bn ? "রেডি" : "Packing",
      titleBottom: bn ? "প্যাকিং লিস্ট" : "List Ready",
      visual: <PackingListIllustration inView={inView} staggerMs={840} />,
    },
    {
      num: "04",
      icon: Printer,
      titleTop: bn ? "একসাথে" : "Print",
      titleBottom: bn ? "লেবেল প্রিন্ট" : "All Labels",
      visual: <LabelPrintingIllustration inView={inView} staggerMs={1260} />,
    },
    {
      num: "05",
      icon: Send,
      titleTop: bn ? "সবার কাছে" : "Send",
      titleBottom: bn ? "ট্র্যাকিং লিংক" : "To Everyone",
      visual: <TrackingLinksIllustration inView={inView} staggerMs={1680} />,
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="bulk-fulfillment"
      className="flex min-h-[calc(100svh-64px)] w-full items-center bg-[#FAF9F5] py-20 md:py-24"
    >
      <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20">
        <LevelHeader level={2} lang={lang} className="mb-10 lg:mb-12" />

        <LevelCards cards={cards} connectors />
      </div>
    </section>
  );
}
