import type { Metadata } from "next";
import { FaqView } from "@/components/PageViews";
import { FAQ_ITEMS } from "@/data/content";
import { getBreadcrumbJsonLd, getFaqJsonLd } from "@/data/seo";

export const metadata: Metadata = {
  title: "FAQ — Frequently Asked Questions — Open Commerce",
  description:
    "Answers to common questions about Open Commerce: starting without a website, connecting Facebook Pages, Steadfast courier integration, AI replies, and support.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  const faqSchema = getFaqJsonLd(FAQ_ITEMS.en);
  const breadcrumb = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "FAQ", path: "/faq" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <FaqView />
    </>
  );
}

