import type { Metadata } from "next";
import { HowItWorksView } from "@/components/PageViews";
import { getBreadcrumbJsonLd } from "@/data/seo";

export const metadata: Metadata = {
  title: "How Open Commerce Works — 3 Simple Steps to Launch",
  description:
    "Connect your Facebook Page, add your products and stock, and start taking orders straight from chat with one-click courier booking.",
  alternates: { canonical: "/how-it-works" },
};

export default function HowItWorksPage() {
  const breadcrumb = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "How It Works", path: "/how-it-works" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <HowItWorksView />
    </>
  );
}

